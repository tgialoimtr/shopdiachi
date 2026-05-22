import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MapPin, Globe, Users, Award } from "lucide-react";

export function AboutSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-yellow-25 to-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-yellow-900 mb-4">
            Về Shop Địa Chỉ
          </h2>
          <p className="text-lg text-yellow-800 max-w-3xl mx-auto">
            Chúng tôi là công cụ dịch địa chỉ Việt Nam chính xác và đáng tin cậy nhất, 
            giúp bạn dễ dàng chuyển đổi địa chỉ từ tiếng Việt sang tiếng Anh.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-white border-yellow-200 shadow-lg text-center">
            <CardHeader>
              <MapPin className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
              <CardTitle className="text-yellow-900">Chính Xác</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">
                Độ chính xác cao với cơ sở dữ liệu địa chỉ Việt Nam được cập nhật liên tục
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-yellow-200 shadow-lg text-center">
            <CardHeader>
              <Globe className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
              <CardTitle className="text-yellow-900">Tiêu Chuẩn Quốc Tế</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">
                Dịch theo chuẩn quốc tế, phù hợp cho thương mại điện tử và vận chuyển
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-yellow-200 shadow-lg text-center">
            <CardHeader>
              <Users className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
              <CardTitle className="text-yellow-900">Dễ Sử Dụng</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">
                Giao diện thân thiện, dễ sử dụng cho mọi đối tượng người dùng
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white border-yellow-200 shadow-lg text-center">
            <CardHeader>
              <Award className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
              <CardTitle className="text-yellow-900">Nhanh Chóng</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm">
                Xử lý và dịch địa chỉ trong vài giây, hỗ trợ xử lý hàng loạt
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Mission section */}
        <Card className="bg-white border-yellow-200 shadow-lg mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-yellow-900 text-center">Sứ Mệnh</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto">
              Chúng tôi cam kết cung cấp giải pháp dịch địa chỉ Việt Nam chính xác và tiện lợi nhất, 
              hỗ trợ các doanh nghiệp và cá nhân trong việc giao tiếp quốc tế, thương mại điện tử, 
              và các hoạt động cần sử dụng địa chỉ tiếng Anh chuẩn.
            </p>
          </CardContent>
        </Card>

        {/* Stats section */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center bg-gradient-to-b from-yellow-100 to-yellow-50 rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-2">1M+</div>
            <div className="text-yellow-800 font-medium">Địa chỉ đã dịch</div>
          </div>
          <div className="text-center bg-gradient-to-b from-yellow-100 to-yellow-50 rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-2">99.5%</div>
            <div className="text-yellow-800 font-medium">Độ chính xác</div>
          </div>
          <div className="text-center bg-gradient-to-b from-yellow-100 to-yellow-50 rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-yellow-600 mb-2">24/7</div>
            <div className="text-yellow-800 font-medium">Hoạt động liên tục</div>
          </div>
        </div>
      </div>
    </div>
  );
}