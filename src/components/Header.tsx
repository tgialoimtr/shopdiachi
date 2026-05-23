import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

interface HeaderProps {
  shopImage: string;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Header({ shopImage, activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-yellow-400 to-yellow-300 border-b-2 border-yellow-300 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side - Logo and title */}
        <div className="flex items-center gap-4">
          <img
            src={shopImage}
            alt="Shop"
            className="w-16 h-16 object-cover rounded-lg shadow-md"
          />
          <div>
            <h1 className="text-2xl font-bold text-yellow-900">SHOP ĐỊA CHỈ</h1>
            <p className="text-yellow-800 text-sm">Chuyển địa chỉ chính xác đến từng phường và tự động nhận diện nhiều format khác nhau</p>
          </div>
        </div>

        {/* Right side - Navigation tabs */}
        <Tabs value={activeTab} onValueChange={onTabChange} className="w-auto">
          <TabsList className="bg-white/90 border border-yellow-300 shadow-lg">
            <TabsTrigger
              value="demo"
              className="data-[state=active]:bg-yellow-500 data-[state=active]:text-white text-yellow-800 hover:bg-yellow-100"
            >
              Demo
            </TabsTrigger>
            <TabsTrigger
              value="files"
              className="data-[state=active]:bg-yellow-500 data-[state=active]:text-white text-yellow-800 hover:bg-yellow-100"
            >
              Files
            </TabsTrigger>
            <TabsTrigger
              value="map"
              className="data-[state=active]:bg-yellow-500 data-[state=active]:text-white text-yellow-800 hover:bg-yellow-100"
            >
              Map
            </TabsTrigger>
            <TabsTrigger
              value="about"
              className="data-[state=active]:bg-yellow-500 data-[state=active]:text-white text-yellow-800 hover:bg-yellow-100"
            >
              About
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </header>
  );
}