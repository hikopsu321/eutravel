import React, { useState } from 'react';
import { Map, Calendar, Users, DollarSign, Sparkles, Loader2, ChevronDown, ChevronUp, Utensils, ShieldAlert, CheckSquare, Coffee, Sun, Sunset, Moon, Train } from 'lucide-react';
import { ItineraryData } from '../types';

export const ItineraryGenerator: React.FC = () => {
  const [destination, setDestination] = useState('意大利+瑞士+法国 经典10天串联');
  const [days, setDays] = useState('10');
  const [budget, setBudget] = useState('中等偏省钱 (人均€65-€90/天)');
  const [travelers, setTravelers] = useState('情侣/闺蜜结伴');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['人文建筑', '地道平价美食', '摄影打卡']);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ItineraryData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const interestOptions = ['人文建筑', '地道平价美食', '摄影打卡', '绝美自然风光', '历史博物馆', '废墟酒吧夜生活', '小众秘境探险'];

  const toggleInterest = (opt: string) => {
    setSelectedInterests(prev => 
      prev.includes(opt) ? prev.filter(x => x !== opt) : [...prev, opt]
    );
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/plan-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          days,
          budget,
          interests: selectedInterests,
          travelers
        })
      });
      const resData = await response.json();
      if (!response.ok || !resData.success) {
        throw new Error(resData.error || '定制行程表生成失败');
      }
      setResult(resData.data);
      setExpandedDay(1);
    } catch (err: any) {
      setError(err.message || '行程定制服务器繁忙，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded text-blue-600 text-xs font-bold mb-4 uppercase tracking-wider">
          <Map className="w-3.5 h-3.5" />
          <span>核心提问回答：我想去欧洲玩，详细行程该怎么做？</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight leading-tight">
          AI 定制欧洲行保姆级行程与攻略
        </h2>
        <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
          拒绝走马观花和被当冤大头。告诉 AI 你想去的国家与预算，为你自动生成精确到早中晚的路线、本地私藏好店及交通省钱细则。
        </p>
      </div>

      {/* Input Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Destination */}
          <div className="lg:col-span-2 space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase mb-1.5 block">想去的国家/城市路线</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="例如：波兰+捷克+匈牙利东欧穷游10天"
              className="w-full px-4 py-2.5 rounded-md border border-slate-200 bg-slate-100 focus:bg-white focus:border-blue-500 text-sm outline-none transition"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['意大利经典线', '法瑞意串联', '西葡阳光行', '东欧性价比线', '北欧冰岛自驾'].map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setDestination(p)}
                  className="text-[11px] px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded text-slate-600 transition font-medium border border-slate-200/60"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Days */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase mb-1.5 block">行程天数</label>
            <div className="grid grid-cols-4 gap-1.5">
              {['5', '7', '10', '14'].map(d => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDays(d)}
                  className={`py-2 rounded-md font-semibold text-xs transition ${
                    days === d ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {d}天
                </button>
              ))}
            </div>
            <input
              type="number"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              placeholder="自定义天数"
              className="w-full px-3 py-1.5 text-xs rounded border border-slate-200 mt-1 bg-slate-50 outline-none focus:border-blue-500"
            />
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase mb-1.5 block">预算开销标准</label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border border-slate-200 bg-slate-100 text-sm text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition"
            >
              <option value="背包客穷游 (人均€40-€55/天，住青旅做饭)">背包客穷游 (€45/天)</option>
              <option value="中等偏省钱 (人均€65-€90/天，小馆+平价旅馆)">中等小资省钱 (€75/天)</option>
              <option value="舒适享受 (人均€130+/天，精选酒店+正餐)">舒适享受 (€130+/天)</option>
            </select>
          </div>
        </div>

        {/* Interests & Travelers Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100">
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase mb-1.5 block">旅行兴趣偏好（多选）</label>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map(opt => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleInterest(opt)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition flex items-center space-x-1.5 ${
                    selectedInterests.includes(opt)
                      ? 'bg-blue-50 text-blue-600 border border-blue-300 font-semibold shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase mb-1.5 block">出行组合</label>
            <select
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="w-full px-3 py-2.5 rounded-md border border-slate-200 bg-slate-100 text-sm text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition"
            >
              <option value="独行背包客">🎒 独行背包客</option>
              <option value="情侣/闺蜜结伴">👩‍❤️‍👨 情侣/闺蜜结伴</option>
              <option value="亲子家庭带娃">👨‍👩‍👧‍👦 亲子家庭带娃</option>
            </select>
          </div>
        </div>

        {/* Generate Button CTA */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="w-full sm:w-auto h-[42px] px-8 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-md shadow-sm transition flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>正在编撰行程表...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>一键定制我的行程</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-white text-red-700 p-4 rounded-xl mb-8 border border-red-200 text-xs font-semibold text-center shadow-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Itinerary Results Output */}
      {result ? (
        <div className="space-y-8 animate-fade-in">
          {/* Top Title Banner */}
          <div className="bg-slate-800 rounded-xl p-8 text-white shadow-sm border border-slate-700 relative overflow-hidden">
            <div className="flex items-center space-x-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>专属定制完成</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold">{result.title}</h3>
            <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">{result.vibeSummary}</p>
            <div className="mt-4 inline-flex items-center space-x-2 bg-slate-900/60 px-4 py-1.5 rounded text-xs font-semibold text-slate-200 border border-slate-700">
              <DollarSign className="w-4 h-4 text-green-400" />
              <span>预估欧洲开销参考：{result.estTotalEUR}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Cols: Daily Schedule Accordion */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-lg font-bold text-slate-800 flex items-center space-x-2 mb-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                <span>每日详细行程表</span>
              </h4>

              {result.dailySchedule.map((dayPlan) => {
                const isOpen = expandedDay === dayPlan.day;
                return (
                  <div
                    key={dayPlan.day}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow transition"
                  >
                    <button
                      onClick={() => setExpandedDay(isOpen ? null : dayPlan.day)}
                      className={`w-full p-5 text-left flex items-center justify-between transition ${
                        isOpen ? 'bg-slate-50 border-b border-slate-200' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-8 h-8 rounded-md bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-xs">
                          D{dayPlan.day}
                        </span>
                        <div>
                          <div className="text-sm font-bold text-slate-800">{dayPlan.cityName}</div>
                          <div className="text-xs text-slate-500 font-medium mt-0.5">{dayPlan.theme}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded">{dayPlan.dailyBudgetEUR}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="p-6 space-y-6 animate-fade-in bg-white">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                            <div className="flex items-center space-x-1 text-slate-800 font-bold text-xs mb-2">
                              <Sun className="w-3.5 h-3.5 text-blue-600" />
                              <span>上午 (Morning)</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">{dayPlan.morning}</p>
                          </div>

                          <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                            <div className="flex items-center space-x-1 text-slate-800 font-bold text-xs mb-2">
                              <Sunset className="w-3.5 h-3.5 text-blue-600" />
                              <span>下午 (Afternoon)</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">{dayPlan.afternoon}</p>
                          </div>

                          <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                            <div className="flex items-center space-x-1 text-slate-800 font-bold text-xs mb-2">
                              <Moon className="w-3.5 h-3.5 text-blue-600" />
                              <span>晚上 (Evening)</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">{dayPlan.evening}</p>
                          </div>
                        </div>

                        {/* Transport Hack of the Day */}
                        <div className="bg-slate-50 border border-slate-200 text-slate-800 p-4 rounded-md flex items-start space-x-3 text-xs">
                          <Train className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-slate-900 block mb-0.5">当日交通指南：</span>
                            <span className="leading-relaxed text-slate-600">{dayPlan.transportTip}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Food, Scams & Packing */}
            <div className="space-y-6">
              {/* Food Recommendations */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h4 className="text-sm font-bold text-slate-800 flex items-center space-x-2 mb-4">
                  <Utensils className="w-4 h-4 text-blue-600" />
                  <span>本地私藏平价餐馆与避坑</span>
                </h4>
                <div className="space-y-3">
                  {result.foodRecommendations.map((food, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-md border border-slate-200 text-xs">
                      <div className="flex items-center justify-between font-bold text-slate-800 mb-1">
                        <span>{food.name}</span>
                        <span className="text-green-600 font-mono">{food.estPrice}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{food.tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scam Warnings */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h4 className="text-sm font-bold text-red-800 flex items-center space-x-2 mb-4">
                  <ShieldAlert className="w-4 h-4 text-red-600" />
                  <span>雷区预警：当地骗局与防范</span>
                </h4>
                <div className="space-y-3">
                  {result.scamWarnings.map((scam, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-md border border-slate-200 text-xs">
                      <span className="font-bold text-red-700 block mb-1">⚠️ {scam.type}</span>
                      <p className="text-slate-600 leading-relaxed">{scam.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Packing Essentials */}
              <div className="bg-slate-800 text-white rounded-xl p-6 shadow-sm border border-slate-700">
                <h4 className="text-sm font-bold flex items-center space-x-2 mb-4">
                  <CheckSquare className="w-4 h-4 text-blue-400" />
                  <span>核心行前检查单</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {result.packingEssentials.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-blue-400 mt-0.5 font-bold">✓</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Default Inspiration State */
        <div className="bg-white rounded-xl p-12 border border-slate-200 text-center max-w-2xl mx-auto shadow-sm">
          <Coffee className="w-10 h-10 text-blue-600 mx-auto mb-4" />
          <h3 className="text-base font-bold text-slate-800">☝️ 在上方选择目的地并点击定制</h3>
          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
            欧洲行程最忌讳“每天换酒店”和“跨国火车没有订座”。AI 将根据欧洲实际班次与各城市核心开放时间，为你排列顺路且省开销的行程单。
          </p>
        </div>
      )}
    </div>
  );
};
