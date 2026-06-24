import React from 'react';
import { Compass, Plane, Map, Coins, HelpCircle, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: 'routes' | 'itinerary' | 'cities' | 'hacks';
  setActiveTab: (tab: 'routes' | 'itinerary' | 'cities' | 'hacks') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'routes', label: '智能比价路线', icon: Plane, sub: '从哪到哪最便宜' },
    { id: 'itinerary', label: 'AI 定制攻略', icon: Map, sub: '保姆级行程表' },
    { id: 'cities', label: '欧洲物价榜', icon: Coins, sub: '城市日均开销' },
    { id: 'hacks', label: '实操与避坑', icon: HelpCircle, sub: '我应该怎么做' },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 text-slate-800 shrink-0">
      {/* Top Banner Ticker */}
      <div className="bg-slate-800 text-white text-xs py-1.5 px-8 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 truncate">
            <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase">情报速递</span>
            <span className="truncate text-slate-200">🔥 6-9月欧洲出游窗口期开启！推荐经由米兰/雅典中转，省下40%大交通花费</span>
          </div>
          <div className="hidden sm:flex items-center space-x-1 text-slate-400 flex-shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>AI Studio Server-side Powered</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setActiveTab('routes')}>
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shadow-sm">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold tracking-tight text-slate-800">
                  EuroVoyage
                </h1>
                <span className="text-[10px] bg-slate-100 text-slate-600 border border-slate-200 font-bold px-1.5 py-0.5 rounded sm:inline hidden">省钱攻略引擎</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 transition-colors duration-150 py-1 ${
                    isActive
                      ? 'text-blue-600 border-b-2 border-blue-600 font-bold pb-1'
                      : 'text-slate-600 hover:text-blue-600'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden flex border-t border-slate-200 bg-white px-4 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-1.5 px-1 rounded-md transition ${
                isActive ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-4 h-4 mb-1" />
              <span className="text-[11px] leading-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
