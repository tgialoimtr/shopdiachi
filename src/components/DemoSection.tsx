import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { ArrowRight } from "lucide-react";
import { Footer } from "./Footer";

interface DemoSectionProps {
  shopImage: string;
}

export function DemoSection({ shopImage }: DemoSectionProps) {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsTranslating(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'}/demo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText })
      });
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      // Assuming backend returns { text: string }
      setOutputText(data.text ?? '[No translation returned]');
    } catch (error) {
      console.error('Translation error:', error);
      setOutputText('[Error translating]');
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-yellow-50 via-yellow-25 to-white relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 z-1"
        style={{
          // top: "100px",      // shift down by header height
          backgroundImage: `url(${shopImage})`,
          backgroundSize: "800px 800px",
          backgroundRepeat: "repeat",
          backgroundPosition: "top center", // align tiles to top
          opacity: 0.15
        }}
      ></div>
      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-yellow-900 mb-2">
            Chuyển Địa Chỉ Hành Chính Cũ sang Mới
          </h2>
          <p className="text-yellow-800">
            Nhập địa chỉ hành chính cũ để chuyển sang định dạng hành chính mới
          </p>
        </div>

        {/* Translate button */}
        <div className="flex justify-center mb-6">
          <Button
            onClick={handleTranslate}
            disabled={!inputText.trim() || isTranslating}
            className="bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500 text-white px-8 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isTranslating ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Đang dịch...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Chuyển địa chỉ mới
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </Button>
        </div>

        {/* Text areas */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Input textarea */}
          <div className="space-y-3">
            <label className="block text-yellow-900 font-medium">
              Địa chỉ hành chính cũ
            </label>
            <Textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Nhập địa chỉ hành chính cũ tại đây..."
              className="min-h-32 bg-white border-2 border-yellow-300 focus:border-yellow-500 rounded-xl shadow-lg resize-none transition-all duration-300 hover:shadow-xl focus:shadow-xl font-medium"
              style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}
            />
          </div>

          {/* Output textarea */}
          <div className="space-y-3">
            <label className="block text-yellow-900 font-medium">
              Địa chỉ hành chính mới
            </label>
            <Textarea
              value={outputText}
              readOnly
              placeholder="Địa chỉ hành chính mới trả về ở đây ..."
              className="min-h-32 bg-white border-2 border-yellow-300 rounded-xl shadow-lg resize-none font-medium"
              style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}
            />
          </div>
        </div>

        {/* Example section */}
        <div className="mt-12 bg-white rounded-xl p-6 shadow-lg border border-yellow-200">
          <h3 className="text-lg font-bold text-yellow-900 mb-4">Ví dụ:</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-medium text-yellow-800 mb-1">Tiếng Việt:</p>
              <p className="text-gray-700 bg-yellow-50 p-3 rounded-lg">
                123 Bến Bình Đông, F15, Q8, TP. Hồ Chí Minh
              </p>
            </div>
            <div>
              <p className="font-medium text-yellow-800 mb-1">English:</p>
              <p className="text-gray-700 bg-yellow-50 p-3 rounded-lg">
                123 Bến Bình Đông, Phường Phú Định, TP. Hồ Chí Minh
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}