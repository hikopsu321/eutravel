import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { RouteFinder } from './components/RouteFinder';
import { ItineraryGenerator } from './components/ItineraryGenerator';
import { CityIndex } from './components/CityIndex';
import { TravelHacks } from './components/TravelHacks';
import { Compass, ExternalLink, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'routes' | 'itinerary' | 'cities' | 'hacks'>('routes');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main className="flex-1 pb-16">
        {activeTab === 'routes' && <RouteFinder />}
        {activeTab === 'itinerary' && <ItineraryGenerator />}
        {activeTab === 'cities' && <CityIndex />}
        {activeTab === 'hacks' && <TravelHacks />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-white">
              <Compass className="w-5 h-5 text-blue-500" />
              <span className="font-bold text-base tracking-tight">EuroVoyage</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              专为中国旅行者与自由行爱好者打造的欧洲交通比价与行前实操决策支持引擎。支持全欧瑞安、易捷廉航拼接勘探。
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold text-sm">常用大交通比价入口</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li><a href="https://www.skyscanner.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition flex items-center space-x-1"><span>Skyscanner 天巡比价</span><ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://www.google.com/travel/flights" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition flex items-center space-x-1"><span>Google Flights 机票地图</span><ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://www.omio.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition flex items-center space-x-1"><span>Omio 欧洲火车大巴搜索</span><ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-white font-bold text-sm">关于系统架构</h4>
            <p className="text-slate-400 text-xs leading-relaxed">
              本系统采用 Full-Stack (Express + Vite) 服务端架构，集成 Google Gemini 模型，实时提供出行智能决策建议。
            </p>
            <div className="pt-2 flex items-center space-x-1 text-slate-500 text-[11px]">
              <span>Crafted with</span>
              <Heart className="w-3 h-3 text-red-500 fill-current inline" />
              <span>for European Independent Travelers</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
