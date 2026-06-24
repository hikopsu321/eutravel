import React, { useState } from 'react';
import { Coins, Search, Bed, Utensils, Plane, Sparkles, Filter, CheckCircle2, DollarSign } from 'lucide-react';
import { CITIES_BUDGET_DATA } from '../data/curatedData';
import { CityBudgetIndex } from '../types';

export const CityIndex: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTier, setFilterTier] = useState<'all' | 'budget' | 'mid' | 'premium'>('all');

  const filtered = CITIES_BUDGET_DATA.filter(c => {
    const matchesSearch = c.city.toLowerCase().includes(searchTerm.toLowerCase()) || c.country.includes(searchTerm);
    if (!matchesSearch) return false;
    if (filterTier === 'budget') return c.avgDailyCostEUR < 55;
    if (filterTier === 'mid') return c.avgDailyCostEUR >= 55 && c.avgDailyCostEUR <= 90;
    if (filterTier === 'premium') return c.avgDailyCostEUR > 90;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-8 py-8 animate-fade-in">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded text-blue-600 text-xs font-bold mb-4 uppercase tracking-wider">
          <Coins className="w-3.5 h-3.5" />
          <span>全欧消费指数透明化</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight leading-tight">
          欧洲热门城市消费排行榜与避坑指南
        </h2>
        <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
          按旅行者实际日均开销（含青旅床位、两顿平价正餐、公共交通）由低到高排列，帮你花小钱办大事。
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="搜索国家或城市（如波兰、罗马）"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-md border border-slate-200 text-sm outline-none focus:border-blue-500 bg-slate-100 focus:bg-white transition"
          />
        </div>

        {/* Filter Tier Buttons */}
        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <Filter className="w-4 h-4 text-slate-400 hidden sm:block mr-1" />
          {[
            { id: 'all', label: '全部国家' },
            { id: 'budget', label: '🟢 极致穷游 (<€55/天)' },
            { id: 'mid', label: '🟡 适中小资 (€55-€90)' },
            { id: 'premium', label: '🔴 顶配物价 (>€90)' },
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilterTier(btn.id as any)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition ${
                filterTier === btn.id
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* City Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow transition duration-200 flex flex-col justify-between group"
          >
            <div>
              {/* Card Image Banner */}
              <div className="h-40 w-full relative overflow-hidden bg-slate-800">
                <img
                  src={item.imageUrl}
                  alt={item.city}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                
                {/* Ranking Badge */}
                <div className="absolute top-3 left-3 bg-white px-2.5 py-0.5 rounded text-xs font-bold text-slate-800 shadow-sm">
                  <span>No.{idx + 1}</span>
                </div>

                {/* City Title */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider block mb-0.5">{item.country}</span>
                  <h3 className="text-lg font-bold truncate">{item.city}</h3>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="p-5">
                <div className="flex items-baseline justify-between border-b border-slate-100 pb-3 mb-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">预估旅行日均花费</span>
                  <div className="text-right">
                    <span className="text-xl font-black text-green-600 font-mono">€{item.avgDailyCostEUR}</span>
                    <span className="text-xs text-slate-500 ml-1">(/约¥{item.avgDailyCostCNY})</span>
                  </div>
                </div>

                {/* Mini Stats Bar */}
                <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                  <div className="bg-slate-50 p-2.5 rounded-md border border-slate-200">
                    <div className="flex items-center text-slate-400 mb-1">
                      <Bed className="w-3.5 h-3.5 mr-1 text-blue-600" />
                      <span>青旅床位均价</span>
                    </div>
                    <span className="font-bold text-slate-800">€{item.hostelBedPriceEUR} /晚</span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-md border border-slate-200">
                    <div className="flex items-center text-slate-400 mb-1">
                      <Utensils className="w-3.5 h-3.5 mr-1 text-blue-600" />
                      <span>平价一餐均价</span>
                    </div>
                    <span className="font-bold text-slate-800">€{item.mealPriceEUR}</span>
                  </div>
                </div>

                {/* Free Attraction Tip */}
                <div className="text-xs space-y-2 text-slate-600 mb-4">
                  <div className="flex items-start space-x-2">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span><strong>白嫖绝景：</strong>{item.topFreeAttraction}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Plane className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span><strong>廉航通道：</strong>{item.cheapestFlightHub}</span>
                  </div>
                </div>

                {/* Insider Hack Quote */}
                <div className="bg-slate-50 rounded-md p-3 border border-slate-200 text-xs">
                  <div className="font-bold text-slate-800 mb-1 flex items-center">
                    <span>💡 当地老鸟省钱秘籍</span>
                  </div>
                  <p className="leading-relaxed text-slate-600">{item.budgetHack}</p>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 pt-0">
              <div className="w-full py-2 bg-slate-100 rounded-md text-center text-xs font-bold text-slate-600 group-hover:bg-slate-800 group-hover:text-white transition">
                {item.vibe}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
