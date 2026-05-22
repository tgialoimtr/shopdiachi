import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

// Import the boy image
import boyImage from 'figma:asset/fcb45b214317dd0ce097d8da98c6a02000f68156.png';
import vietnamesePlacesIcon from 'figma:asset/545a915eecc03b1f9830a8c431cabfe80e8219b3.png';

export function FilesSection() {
  return (
    <div className="bg-gradient-to-br from-yellow-50 via-yellow-25 to-white relative overflow-hidden">
                <div
            className="absolute inset-0 z-0"
            style={{
              // top: "100px",      // shift down by header height
              backgroundImage: `url(${vietnamesePlacesIcon})`,
              backgroundSize: "800px 800px",
              backgroundRepeat: "repeat",
              backgroundPosition: "top center", // align tiles to top
              opacity: 0.15
            }}
          ></div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-yellow-900 mb-2">
            Xử Lý Tệp Địa Chỉ
          </h2>
          <p className="text-yellow-800">
            Tải lên và dịch hàng loạt địa chỉ từ tệp Excel hoặc CSV
          </p>
        </div>

        {/* Message from the boy */}
        <Card className="bg-white border-yellow-200 shadow-lg mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Boy image */}
              <div className="flex-shrink-0">
                <img 
                  src={boyImage} 
                  alt="Support assistant" 
                  className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full"
                />
              </div>
              
              {/* Message content */}
              <div className="flex-1 text-center md:text-left">
                <div className="bg-yellow-50 rounded-lg p-4 mb-4 relative">
                  {/* Speech bubble tail */}
                  <div className="absolute left-4 md:left-0 md:-left-2 top-6 w-0 h-0 border-l-8 md:border-l-0 border-r-8 border-t-8 border-b-8 border-transparent border-r-yellow-50 md:border-l-yellow-50 md:border-r-transparent"></div>
                  
                  <p className="text-gray-700 leading-relaxed">
                    Vì tệp cần được kiểm tra bởi con người và thông báo giá lại cho người dùng nên không cần tải lên ở đây. 
                    Hãy tải lên messenger để chúng tôi có thể hỗ trợ tốt hơn!
                  </p>
                </div>
                
                <Button 
                  asChild 
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                >
                  <a 
                    href="https://m.me/12345678" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Gửi tệp qua Messenger
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Instructions */}
        <Card className="bg-white border-yellow-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-yellow-900">Hướng dẫn sử dụng</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Chuẩn bị tệp Excel hoặc CSV với cột chứa địa chỉ tiếng Việt</li>
              <li>Đảm bảo cột địa chỉ có tiêu đề rõ ràng (VD: "Địa chỉ", "Address")</li>
              <li>Nhấn nút "Gửi tệp qua Messenger" để kết nối với chúng tôi</li>
              <li>Gửi tệp của bạn qua tin nhắn Messenger</li>
              <li>Nhận báo giá và xác nhận dịch vụ</li>
              <li>Nhận tệp kết quả với địa chỉ đã được dịch chính xác</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}