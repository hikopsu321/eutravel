import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertTriangle, Sparkles, Send, Loader2, ShieldAlert, BookOpen, Calculator, Backpack, Train, Check, X } from 'lucide-react';
import { HOW_TO_GUIDES } from '../data/curatedData';

export const TravelHacks: React.FC = () => {
  const [activeGuideId, setActiveGuideId] = useState('cheap_flight_routing');
  
  // Custom AI FAQ
  const [userQuestion, setUserQuestion] = useState('');
  const [faqLoading, setFaqLoading] = useState(false);
  const [faqAnswer, setFaqAnswer] = useState<any | null>(null);

  // Ryanair Bag Checker State
  const [bagL, setBagL] = useState(42);
  const [bagW, setBagW] = useState(20);
  const [bagH, setBagH] = useState(25);

  // Eurail Calculator State
  const [eurailCountries, setEurailCountries] = useState(3);
  const [eurailDays, setEurailDays] = useState(10);
  const [includesFranceItaly, setIncludesFranceItaly] = useState(true);

  const activeGuide = HOW_TO_GUIDES.find(g => g.id === activeGuideId) || HOW_TO_GUIDES[0];

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;
    setFaqLoading(true);
    setFaqAnswer(null);
    try {
      const res = await fetch('/api/ask-how-to', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userQuestion })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFaqAnswer(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFaqLoading(false);
    }
  };

  // Ryanair Bag Check Logic
  const isRyanairPass = bagL <= 40 && bagW <= 20 && bagH <= 25;
  const isSlightOver = !isRyanairPass && bagL <= 43 && bagW <= 22 && bagH <= 27;

  return (
    <div className="max-w-7xl mx-auto px-8 py-8 animate-fade-in">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 px-3 py-1 rounded text-blue-600 text-xs font-bold mb-4 uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>核心提问回答：具体实操环节，我应该怎么做？</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight leading-tight">
          欧洲旅行避坑真经与实操计算器
        </h2>
        <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
          欧洲航司与铁道套路极深。这里为你提炼了背包客踩过无数雷才换来的4大铁律，并提供在线比对工具。
        </p>
      </div>

      {/* 4 Tabs Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {HOW_TO_GUIDES.map(g => (
          <button
            key={g.id}
            onClick={() => setActiveGuideId(g.id)}
            className={`p-5 rounded-xl text-left border transition flex flex-col justify-between ${
              activeGuideId === g.id
                ? 'bg-slate-800 text-white border-slate-800 shadow-sm font-bold'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-500 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-2xl">{g.icon}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                activeGuideId === g.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {g.badge}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-bold leading-snug">{g.title}</h4>
              <p className={`text-xs mt-1 ${activeGuideId === g.id ? 'text-slate-300 font-normal' : 'text-slate-500'}`}>{g.subtitle}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Main Guide Content Box */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 mb-12">
        <div className="flex items-center space-x-3 mb-6 border-b border-slate-100 pb-6">
          <span className="text-3xl">{activeGuide.icon}</span>
          <div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{activeGuide.badge}</span>
            <h3 className="text-xl font-bold text-slate-800">{activeGuide.title}</h3>
          </div>
        </div>

        {/* Quick Answers Bullet Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {activeGuide.quickAnswer.map((point, idx) => (
            <div key={idx} className="bg-slate-50 p-5 rounded-md border border-slate-200 flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-slate-700 leading-relaxed font-medium">{point}</p>
            </div>
          ))}
        </div>

        {/* Interactive Calculators inserted dynamically per active guide */}
        {activeGuide.calculatorType === 'ryanair_bag' && (
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6">
            <h4 className="font-bold text-slate-800 flex items-center space-x-2 text-sm mb-3">
              <Backpack className="w-4 h-4 text-blue-600" />
              <span>在线验包器：瑞安航空(Ryanair)随身包尺寸核对</span>
            </h4>
            <p className="text-xs text-slate-600 mb-5">输入你打算带上飞机的双肩包或手提包实际尺寸（厘米 cm）：</p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">长 (最大40cm)</label>
                <input type="number" value={bagL} onChange={e => setBagL(Number(e.target.value))} className="w-full p-2 bg-white rounded-md border border-slate-200 font-bold text-sm outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">宽 (最大20cm)</label>
                <input type="number" value={bagW} onChange={e => setBagW(Number(e.target.value))} className="w-full p-2 bg-white rounded-md border border-slate-200 font-bold text-sm outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">高 (最大25cm)</label>
                <input type="number" value={bagH} onChange={e => setBagH(Number(e.target.value))} className="w-full p-2 bg-white rounded-md border border-slate-200 font-bold text-sm outline-none focus:border-blue-500" />
              </div>
            </div>

            <div className={`p-4 rounded-md flex items-center space-x-3 font-semibold text-xs ${
              isRyanairPass ? 'bg-green-50 text-green-800 border border-green-200' :
              isSlightOver ? 'bg-amber-50 text-amber-900 border border-amber-200' :
              'bg-red-50 text-red-900 border border-red-200'
            }`}>
              {isRyanairPass ? <Check className="w-5 h-5 text-green-600 flex-shrink-0" /> : <X className="w-5 h-5 text-red-600 flex-shrink-0" />}
              <div>
                <div>
                  {isRyanairPass ? '恭喜！完全符合免费规格 (≤40x20x25cm)' :
                   isSlightOver ? '⚠️ 略微超标（建议背软包，登机口被抽查时往前用力压平能过）' :
                   '🚨 严重超标！登机口必被抓，当场罚款 €70！请立即更换小包或花20欧买Priority登机权'}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeGuide.calculatorType === 'eurail_pass' && (
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-6">
            <h4 className="font-bold text-slate-800 flex items-center space-x-2 text-sm mb-3">
              <Train className="w-4 h-4 text-blue-600" />
              <span>欧铁通票算账助手：我应该买通票吗？</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">预计前往几个国家？</label>
                <input type="number" value={eurailCountries} onChange={e => setEurailCountries(Number(e.target.value))} className="w-full p-2 bg-white rounded-md border border-slate-200 text-sm font-bold outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">总行程天数</label>
                <input type="number" value={eurailDays} onChange={e => setEurailDays(Number(e.target.value))} className="w-full p-2 bg-white rounded-md border border-slate-200 text-sm font-bold outline-none focus:border-blue-500" />
              </div>
              <div className="flex items-center space-x-2 pt-6">
                <input type="checkbox" id="fc" checked={includesFranceItaly} onChange={e => setIncludesFranceItaly(e.target.checked)} className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                <label htmlFor="fc" className="text-xs font-bold text-slate-700">包含法国/意大利/西班牙高铁？</label>
              </div>
            </div>

            <div className="p-4 bg-white rounded-md border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <strong>AI 算账结论：</strong>
              {eurailCountries >= 3 && !includesFranceItaly
                ? ' 【强烈推荐购买 Eurail 连续或弹性通票】！你在德奥瑞荷坐火车无需订座费，凭通票直接上车，省心且比单买早鸟票省30%。'
                : includesFranceItaly
                ? ' 【建议谨慎购买】！你在法意西坐高速高铁即使用通票也需额外交€10-€35/次的订座费。建议单独买 Trenitalia 或 SNCF 早鸟特惠票！'
                : ' 【建议单买车票或坐 Flixbus】！只玩一两个国家单买早鸟票远比几百欧的通票便宜。'}
            </div>
          </div>
        )}
      </div>

      {/* AI Ask Any FAQ section */}
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-slate-800 shadow-sm">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-1.5 bg-blue-50 text-blue-600 font-bold text-xs px-3 py-1 rounded mb-3 uppercase tracking-wider border border-blue-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI 自由行百事通实时解惑</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800">还有别的出行疑虑？直接问我</h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            例如：“意大利过夜火车安全吗？”、“去冰岛不自驾怎么玩最省钱？”、“申根签流水余额要存多少？”
          </p>

          <form onSubmit={handleAskAI} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="输入你的任何出行或省钱实操提问..."
              value={userQuestion}
              onChange={e => setUserQuestion(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-md bg-slate-100 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm outline-none focus:bg-white focus:border-blue-500 transition"
            />
            <button
              type="submit"
              disabled={faqLoading || !userQuestion.trim()}
              className="px-6 py-2.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm flex items-center justify-center space-x-2 shadow-sm transition cursor-pointer disabled:opacity-50"
            >
              {faqLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              <span>行家解答</span>
            </button>
          </form>

          {/* AI FAQ Answer Modal/Box */}
          {faqAnswer && (
            <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-6 text-left animate-fade-in text-slate-700 shadow-sm">
              <div className="font-bold text-slate-900 text-base mb-2">Q: {faqAnswer.question}</div>
              <div className="text-sm text-slate-800 font-semibold mb-4 bg-white p-4 rounded-md border border-slate-200 shadow-xs">
                🎯 {faqAnswer.coreAnswer}
              </div>

              <div className="space-y-4 mb-5">
                {faqAnswer.steps?.map((st: any, idx: number) => (
                  <div key={idx} className="border-l-2 border-blue-600 pl-4 py-1">
                    <div className="font-bold text-sm text-slate-800">{st.title}</div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{st.detail}</p>
                    {st.caution && <div className="text-[11px] text-red-600 mt-1 font-semibold">⚠️ 雷区：{st.caution}</div>}
                  </div>
                ))}
              </div>

              {faqAnswer.proTip && (
                <div className="bg-blue-50 border border-blue-200 p-3 rounded-md text-xs text-blue-900">
                  💡 <strong>行家私藏秘籍：</strong>{faqAnswer.proTip}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
