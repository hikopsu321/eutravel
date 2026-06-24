import React, { useState } from 'react';
import { Plane, ArrowRight, Sparkles, AlertCircle, CheckCircle2, Clock, DollarSign, ShieldAlert, Loader2, Info, ExternalLink } from 'lucide-react';
import { CheapestRouteData, RouteOption } from '../types';
import { PRESET_ORIGINS, PRESET_DESTINATIONS } from '../data/curatedData';

export const RouteFinder: React.FC = () => {
  const [origin, setOrigin] = useState('上海 (PVG)');
  const [customOrigin, setCustomOrigin] = useState('');
  const [destination, setDestination] = useState('欧洲任意廉航低价中转枢纽 (推荐)');
  const [customDest, setCustomDest] = useState('');
  const [month, setMonth] = useState('最近最便宜的时间窗口');
  const [travelStyle, setTravelStyle] = useState('追求极致省钱（可接受转机与廉航）');
  const [flexDays, setFlexDays] = useState('前后3天灵活');
  
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CheapestRouteData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const effectiveOrigin = customOrigin.trim() || origin;
  const effectiveDest = customDest.trim() || destination;

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/cheapest-routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin: effectiveOrigin,
          destination: effectiveDest,
          month,
          travelStyle,
          flexDays
        })
      });
      const resData = await response.json();
      if (!response.ok || !resData.success) {
        throw new Error(resData.error || '连线大交通比价服务失败，请重试');
      }
      setResult(resData.data);
    } catch (err: any) {
      setError(err.message || '查询请求超时');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-8 animate-fade-in">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded text-blue-600 text-xs font-bold mb-4 uppercase tracking-wider">
          <Plane className="w-3.5 h-3.5" />
          <span>核心提问回答：我应该从哪出发到哪最便宜？</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight leading-tight">
          全欧洲大交通与省钱路线组合勘探
        </h2>
        <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
          输入你的始发地与向往区域，AI 将实时为你拆解【跨洲直飞中转枢纽 + 欧洲境内瑞安/维兹廉航拼接】的终极省钱方案。
        </p>
      </div>

      {/* Main Search Bento Box */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-10">
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 bg-white">
          {/* Left Column: Origin */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-400 uppercase flex items-center justify-between">
              <span>1️⃣ 选择或输入出发地</span>
              <span className="text-[11px] font-normal text-slate-500 normal-case">支持国内多城或海外节点</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_ORIGINS.slice(0, 6).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => { setOrigin(o); setCustomOrigin(''); }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
                    origin === o && !customOrigin
                      ? 'bg-blue-600 text-white shadow-sm font-semibold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="或者输入自定义城市（如成都、南京、柏林）"
              value={customOrigin}
              onChange={(e) => setCustomOrigin(e.target.value)}
              className="w-full px-4 py-2.5 rounded-md border border-slate-200 bg-slate-100 focus:bg-white focus:border-blue-500 text-sm outline-none transition"
            />
          </div>

          {/* Right Column: Destination */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-400 uppercase flex items-center justify-between">
              <span>2️⃣ 选择目的地国家 / 区域</span>
              <span className="text-[11px] font-normal text-slate-500 normal-case">推荐选廉航中转枢纽</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_DESTINATIONS.slice(0, 5).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => { setDestination(d); setCustomDest(''); }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition ${
                    destination === d && !customDest
                      ? 'bg-blue-600 text-white shadow-sm font-semibold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="或者输入具体国家/城市（如冰岛、巴塞罗那、克拉科夫）"
              value={customDest}
              onChange={(e) => setCustomDest(e.target.value)}
              className="w-full px-4 py-2.5 rounded-md border border-slate-200 bg-slate-100 focus:bg-white focus:border-blue-500 text-sm outline-none transition"
            />
          </div>
        </div>

        {/* Bottom Filters & Submit CTA */}
        <div className="p-8 bg-slate-50 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full md:w-auto flex-1">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">出行月份</label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
              >
                <option value="最近最便宜的时间窗口">最近最便宜的时间窗口</option>
                <option value="2026年7月暑期早鸟">2026年7月暑期早鸟</option>
                <option value="2026年8月暑期高峰">2026年8月暑期高峰</option>
                <option value="2026年9月秋高气爽特惠">2026年9月秋高气爽特惠</option>
                <option value="2026年10月国庆假期">2026年10月国庆假期</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">预算与省钱偏好</label>
              <select
                value={travelStyle}
                onChange={(e) => setTravelStyle(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
              >
                <option value="极致穷游（红眼航班、无托运行李、中转搭夜巴）">极致穷游（廉航+无托运）</option>
                <option value="高性价比小资（主流航司转机、含基础行李）">高性价比小资（主流转机）</option>
                <option value="舒适直达（拒绝过长转机与偏远机场）">舒适直达（少折腾）</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-1.5">日期弹性</label>
              <select
                value={flexDays}
                onChange={(e) => setFlexDays(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500"
              >
                <option value="前后3天灵活（易出低价）">前后3天灵活 (易出低价)</option>
                <option value="必须固定周末出发">必须周末固定出发</option>
                <option value="随时说走就走">随时说走就走</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSearch}
            disabled={loading}
            className="w-full md:w-auto h-[42px] px-8 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-md shadow-sm transition flex items-center justify-center space-x-2 flex-shrink-0 cursor-pointer disabled:opacity-50 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>正在连线全欧航司...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>查询最省路线方案</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-white border border-red-200 p-6 rounded-xl flex items-start space-x-4 mb-8 shadow-sm">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold text-red-900">查询提示</h4>
            <p className="text-xs text-red-700 mt-1 leading-relaxed">{error}</p>
          </div>
        </div>
      )}

      {/* Results Display Area */}
      {result ? (
        <div className="space-y-8 animate-fade-in">
          {/* Big Summary Banner */}
          <div className="bg-slate-800 rounded-xl p-8 text-white shadow-sm border border-slate-700 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center space-x-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" />
                <span>AI 省钱比价核心结论</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                {result.summary}
              </h3>
              <div className="mt-4 flex items-center space-x-2 text-xs text-slate-300">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>购票时机建议：{result.recommendedTiming}</span>
              </div>
            </div>
          </div>

          {/* 3 Route Cards Comparison */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center justify-between">
              <span>推荐的 3 种跨洲路线方案对比</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">实时低价比对</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {result.routes.map((route, idx) => (
                <div
                  key={route.id || idx}
                  className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow transition flex flex-col justify-between relative overflow-hidden group"
                >
                  <div>
                    {/* Tag Badge */}
                    <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                        {route.tag}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{route.transportType}</span>
                    </div>

                    {/* Route Flow Indicator */}
                    <div className="flex items-center justify-between py-3 px-4 bg-slate-50 rounded-md mb-4 border border-slate-200">
                      <div className="text-left">
                        <div className="text-[10px] text-slate-400 font-bold uppercase">出发</div>
                        <div className="text-sm font-bold text-slate-800 truncate max-w-[90px]">{route.origin}</div>
                      </div>
                      <div className="flex flex-col items-center px-2">
                        <div className="text-[10px] text-blue-600 font-bold mb-0.5">{route.transferHub !== '无' ? `转 ${route.transferHub}` : '直达'}</div>
                        <div className="flex items-center text-slate-300">
                          <ArrowRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-slate-400 font-bold uppercase">到达</div>
                        <div className="text-sm font-bold text-slate-800 truncate max-w-[90px]">{route.destination}</div>
                      </div>
                    </div>

                    {/* Price Tag */}
                    <div className="mb-4 flex items-baseline justify-between bg-slate-50 p-4 rounded-md border border-slate-100">
                      <span className="text-xs text-slate-500 font-medium">预估大交通开销</span>
                      <div className="text-right">
                        <span className="text-xl font-black text-green-600 font-mono">{route.estCostCNY}</span>
                        <span className="text-[11px] text-slate-500 ml-1 block">({route.estCostEUR})</span>
                      </div>
                    </div>

                    {/* Providers & Duration */}
                    <div className="space-y-2 text-xs text-slate-600 mb-5">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">搭乘航司/铁道:</span>
                        <span className="font-semibold text-slate-800">{route.providers.join(' + ')}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">全程耗时:</span>
                        <span className="font-semibold text-slate-800">{route.duration}</span>
                      </div>
                    </div>

                    {/* Hack Tips Box */}
                    <div className="bg-slate-50 rounded-md p-3 border border-slate-200 mb-4">
                      <div className="flex items-center space-x-1 text-slate-800 font-bold text-xs mb-1">
                        <AlertCircle className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span>实操避坑技巧</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{route.bookingHacks}</p>
                    </div>

                    <p className="text-xs text-slate-500 italic mb-4">{route.prosCons}</p>
                  </div>

                  <a
                    href="https://www.skyscanner.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 rounded-md bg-slate-800 text-white font-semibold text-xs text-center flex items-center justify-center space-x-1 hover:bg-slate-700 transition"
                  >
                    <span>去天巡/Google Flights核实低价</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Action Steps Roadmap */}
          <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-blue-600" />
              <span>具体的买票与行前实操四步路线图</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.actionSteps.map((step, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-4 bg-slate-50 rounded-md border border-slate-200">
                  <div className="w-6 h-6 rounded bg-slate-800 text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Default Placeholder Guide */
        <div className="bg-white rounded-xl p-8 sm:p-12 border border-slate-200 text-center max-w-4xl mx-auto shadow-sm">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-md flex items-center justify-center mx-auto mb-4 border border-blue-100">
            <Info className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">新手欧洲自由行最省钱出发攻略入门</h3>
          <p className="text-slate-600 text-sm max-w-2xl mx-auto mb-8 leading-relaxed">
            欧洲旅行最大的开销往往不是欧洲境内的吃住，而是【跨洲基准大交通】。千万别直接搜直飞小众目的地机票。
            正确做法是：<strong>先搜国内飞欧洲四大廉航门户中转地（米兰、雅典、布达佩斯、马德里），落地后再买十几欧的瑞安/维兹廉航拼接！</strong>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="bg-slate-50 p-5 rounded-md border border-slate-200">
              <span className="text-base font-bold text-slate-800 mb-1 block">🇮🇹 米兰马尔彭萨 (MXP)</span>
              <span className="text-xs font-bold text-blue-600 uppercase block mb-2">全欧航点枢纽</span>
              <p className="text-xs text-slate-600 leading-relaxed">国航东航常年特价。米兰机场专线直连易捷与瑞安航点，前往巴黎、伦敦、布拉格仅需 €15 起。</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-md border border-slate-200">
              <span className="text-base font-bold text-slate-800 mb-1 block">🇬🇷 雅典 (ATH)</span>
              <span className="text-xs font-bold text-blue-600 uppercase block mb-2">中东欧与海岛门户</span>
              <p className="text-xs text-slate-600 leading-relaxed">吉祥航空/国航直飞特惠。适合衔接前往克罗地亚、土耳其、圣托里尼或意大利南部。</p>
            </div>
            <div className="bg-slate-50 p-5 rounded-md border border-slate-200">
              <span className="text-base font-bold text-slate-800 mb-1 block">🇭🇺 布达佩斯 (BUD)</span>
              <span className="text-xs font-bold text-blue-600 uppercase block mb-2">维兹航空大本营</span>
              <p className="text-xs text-slate-600 leading-relaxed">上航直飞高性价比。Wizz Air总部所在地，几百元即可直达全欧70多个热门与秘境目的地。</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
