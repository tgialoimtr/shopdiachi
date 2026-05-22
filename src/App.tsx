import { useState } from "react";
import { Header } from "./components/Header";
import { DemoSection } from "./components/DemoSection";
import { FilesSection } from "./components/FilesSection";
import { MapSection } from "./components/MapSection";
import { AboutSection } from "./components/AboutSection";


// Import provided images
import shopImage from 'figma:asset/7791feb3403e721dbc1e1bb4e9991a011c6c7867.png';
import cityImage from 'figma:asset/51ef75ab9edf190df3f6a0d31b755e0a28e4c132.png';
import vietnamesePlacesIcon from 'figma:asset/545a915eecc03b1f9830a8c431cabfe80e8219b3.png';

export default function App() {
  const [activeTab, setActiveTab] = useState("demo");

  const renderActiveSection = () => {
    switch (activeTab) {
      case "demo":
        return <DemoSection shopImage={vietnamesePlacesIcon}/>;
      case "files":
        return <FilesSection />;
      case "map":
        return <MapSection />;
      case "about":
        return <AboutSection />;
      default:
        return <DemoSection shopImage={vietnamesePlacesIcon} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        shopImage={shopImage}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      <main className="flex-1">
        {renderActiveSection()}
      </main>
      
      
    </div>
  );
}