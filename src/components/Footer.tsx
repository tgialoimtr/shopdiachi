

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bottom-0 bg-gradient-to-b from-yellow-900 via-yellow-600 to-transparent text-yellow-50"></div>
        
        {/* Footer content */}
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="max-w-7xl mx-auto px-6 pb-8">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-t border-blue-300/30 pt-6">
              {/* Brand section */}
              <div className="text-yellow-900">
                <h3 className="text-xl font-bold mb-2">SHOP ĐỊA CHỈ</h3>
                <p className="text-sm max-w-md">
                  Công cụ dịch địa chỉ Việt Nam chính xác nhất, giúp bạn dịch địa chỉ 
                  từ tiếng Việt sang tiếng Anh một cách nhanh chóng và đáng tin cậy.
                </p>
              </div>

              {/* Links section */}
              <div className="flex gap-8 text-yellow-900">
                <div>
                  <h4 className="font-medium mb-3">Liên kết</h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a 
                        href="#about" 
                        className="hover:text-yellow-200 transition-colors duration-200 hover:underline"
                      >
                        Về chúng tôi
                      </a>
                    </li>
                    <li>
                      <a 
                        href="#contact" 
                        className="text-yellow-900 hover:text-white transition-colors duration-200 hover:underline"
                      >
                        Liên hệ
                      </a>
                    </li>
                    <li>
                      <a 
                        href="#privacy" 
                        className="text-yellow-900 hover:text-white transition-colors duration-200 hover:underline"
                      >
                        Chính sách bảo mật
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-3 text-blue-100">Hỗ trợ</h4>
                  <ul className="space-y-2 text-sm">
                    <li>
                      <a 
                        href="#help" 
                        className="text-yellow-900 hover:text-white transition-colors duration-200 hover:underline"
                      >
                        Trợ giúp
                      </a>
                    </li>
                    <li>
                      <a 
                        href="#faq" 
                        className="text-yellow-900 hover:text-white transition-colors duration-200 hover:underline"
                      >
                        Câu hỏi thường gặp
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-6 pt-6 border-blue-300/30 text-center">
              <p className="text-yellow-900 text-sm">
                © 2024 Shop Địa Chỉ. Tất cả quyền được bảo lưu.
              </p>
            </div>
          </div>
        </div>
    </footer>
  );
}