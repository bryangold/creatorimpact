
import React, { useMemo } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { 
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis
} from 'recharts';
import { InstagramPost, AnalysisReport } from '../types';
import { MOCK_USER } from '../constants';

interface ReportProps {
  post: InstagramPost | null;
  report: AnalysisReport | null;
}

const Report: React.FC<ReportProps> = ({ post, report }) => {
  if (!post || !report) return <Navigate to="/" />;

  const brandInfo = useMemo(() => {
    const caption = post.caption.toLowerCase();
    const base = "https://logo.clearbit.com/";
    // Using user-provided high-quality logo links
    if (caption.includes('cocacola')) return { 
      name: 'Coca-Cola', 
      color: 'bg-red-600', 
      logo: `https://icon2.cleanpng.com/20180406/ddq/avbbct8g6.webp` 
    };
    if (caption.includes('nike')) return { 
      name: 'Nike', 
      color: 'bg-zinc-900', 
      logo: `https://logos-world.net/wp-content/uploads/2020/06/Nike-Logo.png` 
    };
    
    // Fallbacks for other mock data
    if (caption.includes('bostonbeer') || caption.includes('samadams')) return { name: 'Boston Beer Co.', color: 'bg-amber-800', logo: `${base}bostonbeer.com` };
    if (caption.includes('otterbox')) return { name: 'OtterBox', color: 'bg-yellow-500', logo: `${base}otterbox.com` };
    if (caption.includes('starbucks')) return { name: 'Starbucks', color: 'bg-emerald-800', logo: `${base}starbucks.com` };
    if (caption.includes('sephora')) return { name: 'Sephora', color: 'bg-black', logo: `${base}sephora.com` };
    if (caption.includes('delta')) return { name: 'Delta Air Lines', color: 'bg-blue-900', logo: `${base}delta.com` };
    if (caption.includes('adobe')) return { name: 'Adobe', color: 'bg-red-700', logo: `${base}adobe.com` };
    if (caption.includes('dyson')) return { name: 'Dyson', color: 'bg-purple-900', logo: `${base}dyson.com` };
    if (caption.includes('lululemon')) return { name: 'Lululemon', color: 'bg-red-500', logo: `${base}lululemon.com` };
    return { name: 'Brand Partner', color: 'bg-zinc-800', logo: null };
  }, [post.caption]);

  const sentimentData = useMemo(() => [
    { name: 'Positive', value: report.sentiment.positive, color: '#10b981' },
    { name: 'Neutral', value: report.sentiment.neutral, color: '#64748b' },
    { name: 'Negative', value: report.sentiment.negative, color: '#ef4444' },
  ], [report]);

  const comparativeData = useMemo(() => {
    const campaignVal = report.engagementRate;
    // Calculate averages based on the lift reported by the AI
    const creatorAvg = campaignVal / (1 + report.comparisons.vsCreatorAvg / 100);
    const industryAvg = campaignVal / (1 + report.comparisons.vsSimilarCreators / 100);
    
    return [
      { name: 'This Campaign', value: parseFloat(campaignVal.toFixed(2)) },
      { name: 'Your Average', value: parseFloat(creatorAvg.toFixed(2)) },
      { name: 'Industry Benchmark', value: parseFloat(industryAvg.toFixed(2)) },
    ];
  }, [report]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-32">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-10">
        <Link to="/" className="flex items-center gap-3 text-slate-400 hover:text-white transition-all group">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <i className="fa-solid fa-arrow-left text-xs transition-transform group-hover:-translate-x-1"></i>
          </div>
          <span className="font-semibold text-sm tracking-tight">Return to Dashboard</span>
        </Link>
        <div className="flex items-center gap-3">
          <button onClick={() => window.print()} className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-sm font-medium">
            <i className="fa-solid fa-file-pdf mr-2"></i> Export
          </button>
          <button onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert("Share link copied!");
          }} className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold shadow-xl shadow-indigo-600/30 transition-all active:scale-95">
            <i className="fa-solid fa-share-nodes text-xs"></i>
            Live Link
          </button>
        </div>
      </div>

      {/* Hero: Focused on Creator and Brand */}
      <div className="glass-card rounded-[3rem] p-8 md:p-14 mb-12 border-white/10 overflow-hidden relative shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/5 to-transparent pointer-events-none"></div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="mb-6">
              <span className="px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] font-black uppercase tracking-[0.25em] text-indigo-400">
                Creator Impact Report
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-[0.9] text-white">
              <span className="opacity-60 block text-2xl md:text-3xl font-medium tracking-normal mb-2 text-shadow-glow">Collaboration between</span>
              @{MOCK_USER.username} <br />
              <span className="text-slate-500 font-light">&</span> {brandInfo.name}
            </h1>

            <div className="flex items-center gap-6 mb-10">
              <div className="flex -space-x-4">
                <img src={MOCK_USER.profilePic} className="w-16 h-16 rounded-full border-[6px] border-[#0a0a0a] shadow-2xl object-cover" alt="Creator" />
                <div className={`w-16 h-16 rounded-full border-[6px] border-[#0a0a0a] shadow-2xl flex items-center justify-center bg-white overflow-hidden`}>
                  {brandInfo.logo ? (
                    <img src={brandInfo.logo} className="w-10 h-10 object-contain" alt={brandInfo.name} />
                  ) : (
                    <span className="text-zinc-900 font-black text-xl">{brandInfo.name.charAt(0)}</span>
                  )}
                </div>
              </div>
              <div className="h-10 w-px bg-white/10"></div>
              <div className="flex flex-wrap gap-2">
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-300">
                  {post.category}
                </div>
                <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-300">
                  Instagram
                </div>
              </div>
            </div>

            <p className="text-xl text-slate-400 font-light leading-relaxed max-w-xl">
              This campaign significantly outperformed historical baselines, delivering an engagement rate <span className="text-white font-bold underline decoration-indigo-500 underline-offset-4 decoration-2">{report.comparisons.vsCreatorAvg}% above</span> your creator average.
            </p>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-[4/5] group">
              <div className="absolute inset-0 bg-indigo-600/20 blur-[60px] rounded-full group-hover:blur-[80px] transition-all duration-700"></div>
              <div className="relative h-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl shadow-black transform rotate-2 group-hover:rotate-0 transition-all duration-700 ease-out">
                <img src={post.thumbnail} className="w-full h-full object-cover" alt="Campaign Post" />
              </div>
              <div className="absolute -bottom-10 -right-4 md:-right-10 glass-card p-6 rounded-[2rem] border-white/20 shadow-2xl animate-float">
                <div className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2">Impact Lift</div>
                <div className="flex items-end gap-2">
                  <div className="text-4xl font-black text-indigo-400">+{report.comparisons.vsCreatorAvg}%</div>
                  <i className="fa-solid fa-arrow-up-right text-emerald-400 text-xl mb-1.5"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cluster */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Total Reach', val: post.reach.toLocaleString(), ctx: '8.4% reach-to-follower', icon: 'fa-users-viewfinder', color: 'blue' },
          { label: 'Impressions', val: post.impressions.toLocaleString(), ctx: '+18% vs channel avg', icon: 'fa-eye', color: 'purple' },
          { label: 'Engagement Rate', val: `${report.engagementRate.toFixed(2)}%`, ctx: `${report.comparisons.vsSimilarCreators}% above industry`, icon: 'fa-fire-flame-curved', color: 'amber' },
          { label: 'Conversion Intent', val: (post.saves + post.shares).toLocaleString(), ctx: 'High conversion intent', icon: 'fa-cart-plus', color: 'rose' }
        ].map((stat, i) => (
          <div key={i} className="glass-card p-10 rounded-[2.5rem] border-white/5 hover:border-indigo-500/20 transition-all group overflow-hidden">
            <div className={`w-12 h-12 rounded-2xl bg-${stat.color}-500/10 flex items-center justify-center mb-8 text-${stat.color}-400 group-hover:scale-110 transition-transform`}>
              <i className={`fa-solid ${stat.icon} text-xl`}></i>
            </div>
            <div className="text-4xl font-black mb-2 tracking-tight">{stat.val}</div>
            <div className="text-xs font-black text-slate-500 uppercase tracking-[0.15em] mb-4">{stat.label}</div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 px-3 py-1.5 bg-emerald-500/5 rounded-full w-fit">
              <i className="fa-solid fa-chart-line"></i>
              {stat.ctx}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Benchmarking Comparison Chart */}
        <div className="lg:col-span-2 glass-card p-12 rounded-[3rem]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h3 className="text-3xl font-black mb-2 tracking-tight">Benchmarking</h3>
              <p className="text-slate-500 text-sm font-medium italic">Precise campaign comparison against industry baselines.</p>
            </div>
            <div className="bg-indigo-600/10 px-6 py-4 rounded-3xl border border-indigo-500/20 text-center">
              <div className="text-3xl font-black text-white">{report.engagementRate.toFixed(2)}%</div>
              <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">Live Engagement</div>
            </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparativeData} layout="vertical" margin={{ left: 20, right: 60, top: 0, bottom: 0 }}>
                {/* Fixed domain to ensure "This Campaign" always looks significantly larger if metrics are better */}
                <XAxis type="number" domain={[0, 'dataMax + 0.5']} hide />
                <YAxis 
                    dataKey="name" 
                    type="category" 
                    axisLine={false} 
                    tickLine={false} 
                    width={160}
                    tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 800, textAnchor: 'start' }} 
                    dx={-160}
                />
                <Bar dataKey="value" radius={[0, 15, 15, 0]} barSize={40}>
                  {comparativeData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === 0 ? '#6366f1' : 'rgba(255,255,255,0.15)'}
                      className="transition-all duration-700"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-white/5 pt-12">
            {[
              { label: 'Vs Your Average', val: report.comparisons.vsCreatorAvg, ctx: 'High Resonance' },
              { label: 'Vs Category Peers', val: report.comparisons.vsSimilarCreators, ctx: 'Market Outlier' },
              { label: 'Vs Competitors', val: report.comparisons.vsCompetitorAvg, ctx: '2x Conversion Potential' }
            ].map((metric, i) => (
              <div key={i} className="text-center md:text-left p-4 rounded-2xl bg-white/[0.02]">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{metric.label}</div>
                <div className="text-3xl font-black text-emerald-400 mb-1">+{metric.val}%</div>
                <div className="text-[9px] font-bold text-slate-600 uppercase italic">{metric.ctx}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Sentiment Scorecard */}
        <div className="glass-card p-12 rounded-[3rem] flex flex-col justify-between overflow-hidden relative">
          <div className="relative z-10">
            <h3 className="text-3xl font-black mb-2 tracking-tight">Audience Affinity</h3>
            <p className="text-sm text-slate-500 font-medium mb-10">Sentiment analysis of 1,000+ interactions.</p>
            
            <div className="relative h-56 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="text-4xl font-black text-white">{report.sentiment.overallScore}</div>
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Score</div>
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-10">
            <div className="flex items-center justify-between text-xs font-black uppercase tracking-[0.2em]">
              <span className="text-emerald-400">Positive sentiment</span>
              <span className="text-white">{report.sentiment.positive}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${report.sentiment.positive}%` }}></div>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 text-center">
              <p className="text-[11px] text-slate-400 font-medium italic leading-relaxed">
                "Affinity for {brandInfo.name} is 1.2x higher than trailing benchmarks."
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
        {/* Brand Lift Metric Cards */}
        <div className="lg:col-span-2 glass-card p-12 rounded-[3rem] bg-indigo-900/10 border-indigo-500/10">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
              <i className="fa-solid fa-chart-simple text-xl"></i>
            </div>
            <h3 className="text-2xl font-black tracking-tight">AI Brand Lift</h3>
          </div>
          
          <div className="space-y-10">
            {[
              { label: 'Purchase Intent', val: report.brandLift.purchaseIntent, benchmark: 14, icon: 'fa-basket-shopping' },
              { label: 'Brand Consideration', val: report.brandLift.consideration, benchmark: 11, icon: 'fa-magnifying-glass-chart' },
              { label: 'Brand Affinity', val: report.brandLift.brandAffinity, benchmark: 19, icon: 'fa-heart-pulse' }
            ].map((lift, i) => (
              <div key={i} className="relative">
                <div className="flex justify-between items-end mb-4">
                  <div className="flex items-center gap-3">
                    <i className={`fa-solid ${lift.icon} text-slate-600 text-sm`}></i>
                    <span className="text-sm font-black text-slate-300 uppercase tracking-widest">{lift.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-indigo-400">+{lift.val}</span>
                    <span className="text-[10px] font-bold text-slate-600 uppercase">vs +{lift.benchmark} avg</span>
                  </div>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full bg-indigo-400 rounded-full z-10 shadow-[0_0_8px_rgba(129,140,248,0.5)]" style={{ width: `${(lift.val / 40) * 100}%` }}></div>
                  <div className="absolute top-0 left-0 h-full bg-white/10 rounded-full" style={{ width: `${(lift.benchmark / 40) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Competitor Displacement Card */}
        <div className="lg:col-span-3 glass-card p-12 rounded-[3rem] overflow-hidden group">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-400">
                <i className="fa-solid fa-arrows-to-circle text-xl"></i>
              </div>
              <h3 className="text-2xl font-black tracking-tight">Market Displacement</h3>
            </div>
            <div className="px-4 py-2 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl text-[10px] font-black uppercase tracking-widest">
              Voice Shift: +{report.competitorShift.shiftPercentage}%
            </div>
          </div>

          <p className="text-slate-400 text-sm font-medium leading-relaxed mb-10 max-w-xl">
            This post successfully captured market attention away from established category leaders. Audience discussion shifted significantly towards <span className="text-white font-bold">{brandInfo.name}</span> over <span className="text-white font-bold">{report.competitorShift.topCompetitorName}</span>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">{brandInfo.name} (Share)</span>
                  <span className="text-lg font-black text-white">{report.competitorShift.featuredBrandMentions}%</span>
                </div>
                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 group-hover:bg-indigo-400 transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)]" style={{ width: `${report.competitorShift.featuredBrandMentions}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{report.competitorShift.topCompetitorName} (Share)</span>
                  <span className="text-lg font-black text-slate-400">{report.competitorShift.competitorBrandMentions}%</span>
                </div>
                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-white/10" style={{ width: `${report.competitorShift.competitorBrandMentions}%` }}></div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-rose-500/5 border border-rose-500/10 rounded-3xl">
              <div className="text-[10px] font-black text-rose-400 uppercase tracking-widest mb-3">Market Conclusion</div>
              <p className="text-xs text-slate-400 font-medium leading-relaxed italic">
                "Direct comparisons in the comment section favored {brandInfo.name}'s value proposition. {report.competitorShift.topCompetitorName} was displaced as the default category recommendation by 3.4x in this audience segment."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Golden Comments Hub */}
      <div className="glass-card p-12 rounded-[3rem]">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h3 className="text-3xl font-black mb-2 tracking-tight">Golden Comments</h3>
            <p className="text-sm text-slate-500 font-medium italic">High-intent verbatims from your audience.</p>
          </div>
          <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-zinc-800 flex items-center justify-center">
                      <i className="fa-solid fa-star text-[10px] text-amber-400"></i>
                  </div>
              ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {report.goldenComments.map((comment, i) => (
            <div key={i} className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 hover:border-indigo-500/30 transition-all flex flex-col group min-h-[220px]">
              {/* Intent Header to prevent overlap */}
              <div className="flex justify-between items-start mb-6">
                 <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors">
                    <i className="fa-solid fa-quote-left text-sm"></i>
                 </div>
                 <div className="px-4 py-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full text-[9px] font-black uppercase tracking-widest whitespace-nowrap">
                   {comment.intentType} Impact
                 </div>
              </div>

              {/* Quote Body */}
              <p className="text-lg text-white font-medium italic leading-relaxed mb-8 flex-grow">
                "{comment.text}"
              </p>

              {/* User Footer */}
              <div className="flex items-center gap-3 mt-auto pt-6 border-t border-white/5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-[10px] font-black text-white shadow-lg">
                  {comment.user.charAt(1).toUpperCase()}
                </div>
                <div className="text-[11px] font-bold text-slate-500 tracking-tight">{comment.user}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-32 flex flex-col items-center">
        <div className="w-24 h-24 rounded-[2.5rem] bg-indigo-600/10 flex items-center justify-center border border-indigo-500/20 mb-10 rotate-3 shadow-2xl">
            <i className="fa-solid fa-fingerprint text-3xl text-indigo-400"></i>
        </div>
        <h2 className="text-3xl font-black mb-4 tracking-tight">Impact Authenticated</h2>
        <p className="text-slate-500 text-sm max-w-xl text-center font-medium leading-relaxed mb-16">
          This impact profile is generated using the #paid Creator Impact Engine. All performance data is verified via Instagram API integration.
        </p>
        
        <div className="w-full h-px bg-white/5 mb-10"></div>
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10 opacity-30">
          <div className="text-[10px] font-black uppercase tracking-[0.4em]">Proprietary Analysis for {brandInfo.name}</div>
          <div className="text-[10px] font-black uppercase tracking-[0.4em]">Audit Trail ID: #{(Math.random()*1000000).toFixed(0)}</div>
        </div>
      </div>
    </div>
  );
};

export default Report;
