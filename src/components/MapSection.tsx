import { useState, useEffect, useRef } from "react";
import { MapPin, Navigation, Search, Clock, DollarSign, MapIcon, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion, AnimatePresence } from "motion/react";
import { TikTokEmbed } from './TiktokEmbed'

// Import Leaflet
import L from 'leaflet';

// Fix Leaflet default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Mock store data
const mockStores = [
  {
    id: 1,
    name: "Bún Bò Huế Ngon",
    lat: 10.7769,
    lng: 106.7009,
    type: "bún bò",
    price: "25,000 - 35,000 VNĐ",
    address: "123 Nguyễn Huệ, Q1, TP.HCM",
    distance: "0.5 km",
    time: "3 phút",
    note: "Nước dùng đậm đà, thịt bò tươi",
    rating: 4.8
  },
  {
    id: 2,
    name: "Cơm Tấm Sài Gòn",
    lat: 10.7751,
    lng: 106.7028,
    type: "cơm tấm",
    price: "30,000 - 45,000 VNĐ",
    address: "456 Lê Lợi, Q1, TP.HCM",
    distance: "0.8 km",
    time: "5 phút",
    note: "Sườn nướng thơm ngon, cơm dẻo",
    rating: 4.6
  },
  {
    id: 3,
    name: "Phở Hà Nội",
    lat: 10.7759,
    lng: 106.7019,
    type: "phở",
    price: "35,000 - 50,000 VNĐ",
    address: "789 Đồng Khởi, Q1, TP.HCM",
    distance: "0.3 km",
    time: "2 phút",
    note: "Nước dùng trong, thịt bò mềm",
    rating: 4.9
  },
  {
    id: 4,
    name: "Bánh Canh Cua",
    lat: 10.7775,
    lng: 106.7015,
    type: "bánh canh",
    price: "40,000 - 60,000 VNĐ",
    address: "321 Pasteur, Q1, TP.HCM",
    distance: "0.7 km",
    time: "4 phút",
    note: "Cua tươi, bánh canh dai",
    rating: 4.7
  }
];

const dishTypes = [
  { id: "bún bò", label: "Bún Bò Huế" },
  { id: "cơm tấm", label: "Cơm Tấm Sài Gòn" },
  { id: "phở", label: "Phở Hà Nội" },
  { id: "bánh canh", label: "Bánh Canh Cua" },
  { id: "bánh mì", label: "Bánh Mì Thịt Nướng" },
  { id: "hủ tiếu", label: "Hủ Tiếu Nam Vang" },
  { id: "bún riêu", label: "Bún Riêu Cua" },
  { id: "bánh xèo", label: "Bánh Xèo Miền Tây" },
  { id: "bún thịt nướng", label: "Bún Thịt Nướng" },
  { id: "cháo lòng", label: "Cháo Lòng" },
  { id: "bánh cuốn", label: "Bánh Cuốn Tây Hồ" },
  { id: "nem nướng", label: "Nem Nướng Ninh Hòa" },
  { id: "bánh khọt", label: "Bánh Khọt Vũng Tàu" },
  { id: "mì quảng", label: "Mì Quảng" },
  { id: "cao lầu", label: "Cao Lầu Hội An" },
  { id: "bánh tráng nướng", label: "Bánh Tráng Nướng" },
  { id: "chả cá", label: "Chả Cá Lã Vọng" },
  { id: "bún chả", label: "Bún Chả Hà Nội" },
  { id: "bánh bèo", label: "Bánh Bèo Huế" },
  { id: "bánh ít", label: "Bánh Ít Lá Gai" },
  { id: "bánh căn", label: "Bánh Căn Phan Thiết" },
  { id: "gỏi cuốn", label: "Gỏi Cuốn Tôm Thịt" },
  { id: "chả giò", label: "Chả Giò Miền Nam" },
  { id: "bánh tét", label: "Bánh Tét Miền Tây" },
];

export function MapSection() {
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);
  const [selectedStore, setSelectedStore] = useState<any>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [filteredStores, setFilteredStores] = useState(mockStores);
  const [mapCenter, setMapCenter] = useState({ lat: 10.7769, lng: 106.7009 });
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  // Initialize Leaflet map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Small delay to ensure the DOM is ready
    const timeout = setTimeout(() => {
      try {
        // Create map instance
        const map = L.map(mapRef.current!, {
          center: [mapCenter.lat, mapCenter.lng],
          zoom: 15,
          scrollWheelZoom: true,
          touchZoom: true,
          doubleClickZoom: true,
          boxZoom: true
        });

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19
        }).addTo(map);

        mapInstanceRef.current = map;

        // Force resize after initialization
        setTimeout(() => {
          map.invalidateSize();
        }, 100);
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    }, 100);

    return () => {
      clearTimeout(timeout);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [mapCenter]);

  // Update markers when stores change
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      mapInstanceRef.current?.removeLayer(marker);
    });
    markersRef.current = [];

    // Add new markers with custom red icons
    filteredStores.forEach(store => {
      // Create custom red marker icon
      const redIcon = L.divIcon({
        html: `<div style="background-color: #ef4444; width: 25px; height: 25px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"><div style="width: 8px; height: 8px; background-color: white; border-radius: 50%; position: absolute; top: 6px; left: 6px; transform: rotate(45deg);"></div></div>`,
        className: 'custom-div-icon',
        iconSize: [25, 25],
        iconAnchor: [12, 25]
      });

      const marker = L.marker([store.lat, store.lng], { icon: redIcon })
        .addTo(mapInstanceRef.current!)
        .on('click', () => setSelectedStore(store));
      
      // Custom popup
      marker.bindPopup(`
        <div style="font-weight: 600; margin-bottom: 4px;">${store.name}</div>
        <div style="font-size: 12px; color: #666;">${store.type}</div>
        <div style="font-size: 12px; color: #666;">${store.price}</div>
      `);

      markersRef.current.push(marker);
    });

    // Fit map to show all markers if there are any
    if (filteredStores.length > 0 && mapInstanceRef.current) {
      const group = new L.featureGroup(markersRef.current);
      mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1));
    }
  }, [filteredStores]);

  // Add user location marker
  useEffect(() => {
    if (!mapInstanceRef.current || !userLocation) return;

    // Create custom blue user location icon
    const userIcon = L.divIcon({
      html: `<div style="background-color: #3b82f6; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
      className: 'custom-user-icon',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    const userMarker = L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
      .addTo(mapInstanceRef.current)
      .bindPopup('<div style="font-weight: 600;">Vị trí của bạn</div>');

    // Center map on user location
    mapInstanceRef.current.setView([userLocation.lat, userLocation.lng], 16);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.removeLayer(userMarker);
      }
    };
  }, [userLocation]);

  const handleDishToggle = (dishId: string) => {
    setSelectedDishes(prev => 
      prev.includes(dishId) 
        ? prev.filter(id => id !== dishId)
        : [...prev, dishId]
    );
  };

  const handleSearch = () => {
    if (selectedDishes.length === 0) {
      setFilteredStores(mockStores);
      return;
    }
    
    const filtered = mockStores.filter(store => 
      selectedDishes.includes(store.type)
    );
    setFilteredStores(filtered);
  };

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLocation = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(newLocation);
          setMapCenter(newLocation);
        },
        (error) => {
          console.error("Error getting location:", error);
          // Fallback to default location
          setUserLocation({ lat: 10.7769, lng: 106.7009 });
        }
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-yellow-25 to-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-yellow-900 mb-2">
            Tìm Quán Ăn Gần Bạn
          </h2>
          <p className="text-yellow-800">
            Khám phá các món ăn ngon xung quanh vị trí của bạn
          </p>
        </div> */}

        <div className="grid lg:grid-cols-4 gap-6" style={{ height: 'calc(100vh - 200px)' }}>
          {/* Left sidebar - Search controls */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="bg-white border-yellow-200 shadow-lg h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-900 text-lg font-bold">
                  Quán Ngon, Re Gần Bạn
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 h-full flex flex-col">
                {/* Search button at top */}
                <Button 
                  onClick={handleSearch}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-white"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Tìm kiếm
                </Button>

                {/* Location search */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Tìm gần</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Nhập địa chỉ..."
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGetLocation}
                      className="p-2"
                    >
                      <Navigation className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Dish types - scrollable list that takes remaining height */}
                <div className="space-y-2 flex-1 flex flex-col">
                  <label className="text-sm font-medium text-gray-700">Loại món</label>
                  <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                    {dishTypes.map((dish) => (
                      <motion.div
                        key={dish.id}
                        whileHover={{ x: 4 }}
                        className="flex items-center space-x-2 p-2 hover:bg-yellow-50 rounded transition-colors"
                      >
                        <Checkbox
                          id={dish.id}
                          checked={selectedDishes.includes(dish.id)}
                          onCheckedChange={() => handleDishToggle(dish.id)}
                        />
                        <label 
                          htmlFor={dish.id} 
                          className="text-sm cursor-pointer flex-1"
                        >
                          {dish.label}
                        </label>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center - Map */}
          <div className="lg:col-span-2">
            <Card className="bg-white border-yellow-200 shadow-lg h-full">
              <CardContent className="p-4 h-full">
                <div 
                  ref={mapRef} 
                  className="w-full h-full rounded-lg"
                  style={{ 
                    minHeight: '500px',
                    height: '100%',
                    width: '100%',
                    position: 'relative',
                    zIndex: 1
                  }}
                />
              </CardContent>
            </Card>
          </div>

          {/* Right sidebar - Store details */}
          <div className="lg:col-span-1">
            <AnimatePresence mode="wait">
              {selectedStore ? (
                <motion.div
                  key={selectedStore.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="h-full"
                >
                  <Card className="bg-white border-yellow-200 shadow-lg h-full">
                    <CardHeader>
                      <CardTitle className="text-yellow-900 text-lg">
                        {selectedStore.name}
                      </CardTitle>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-600">{selectedStore.rating}</span>
                        <Badge variant="secondary" className="ml-2 text-xs">
                          {selectedStore.type}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4 h-full flex flex-col">
                      {/* Store info */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          <span>{selectedStore.price}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-red-600" />
                          <span>{selectedStore.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Navigation className="w-4 h-4 text-blue-600" />
                          <span>{selectedStore.distance}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-orange-600" />
                          <span>{selectedStore.time}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-yellow-50 rounded-lg">
                        <p className="text-sm text-gray-700">{selectedStore.note}</p>
                      </div>

                      {/* TikTok video frame - aligned horizontally with info */}
                      <div className="flex-1 space-y-2">
                        <h4 className="font-medium text-gray-900">Review Video</h4>
<Button 
  asChild 
  className="bg-pink-500 hover:bg-pink-600 text-white"
>
  <a
    href="#"
    onClick={(e) => {
      e.preventDefault();
      window.open(
        "https://www.tiktok.com/@scout2015/video/6718335390845095173",
        "tiktokPopup",
        "width=600,height=800,resizable,scrollbars"
      );
    }}
    className="inline-flex items-center gap-2"
  >
    {/* TikTok icon replacement (using lucide-react PlayCircle as example) */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      className="w-5 h-5 fill-current"
    >
      <path d="M42 12.12a10.11 10.11 0 01-6.19-2.13 10.09 10.09 0 01-3.87-6.6h-4.95v28.77a6.49 6.49 0 01-2.88.64 6.54 6.54 0 01-6.54-6.54 6.53 6.53 0 016.54-6.54c.24 0 .48.02.72.05v-5.06c-.24-.02-.48-.04-.72-.04a11.6 11.6 0 00-11.6 11.6 11.6 11.6 0 0011.6 11.6 11.6 11.6 0 0011.6-11.6V14.2a15.05 15.05 0 006.19 1.3V12.12z"/>
    </svg>
    Xem trên TikTok
  </a>
</Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full flex items-center justify-center"
                >
                  <Card className="bg-white border-yellow-200 shadow-lg w-full">
                    <CardContent className="p-8 text-center">
                      <MapIcon className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Chọn quán ăn
                      </h3>
                      <p className="text-gray-600">
                        Nhấn vào các điểm đánh dấu trên bản đồ để xem thông tin chi tiết
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}