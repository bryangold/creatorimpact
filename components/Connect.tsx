
import React from 'react';

interface ConnectProps {
  onConnect: () => void;
}

const Connect: React.FC<ConnectProps> = ({ onConnect }) => {
  const platforms = [
    {
      id: 'instagram',
      name: 'Instagram',
      icon: 'fa-brands fa-instagram',
      color: 'from-pink-500 to-violet-600',
      active: true,
      description: 'Connect Business or Creator accounts'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: 'fa-brands fa-tiktok',
      color: 'from-zinc-800 to-zinc-950',
      active: false,
      description: 'Performance API integration coming soon'
    },
    {
      id: 'youtube',
      name: 'YouTube',
      icon: 'fa-brands fa-youtube',
      color: 'from-red-600 to-red-800',
      active: false,
      description: 'Shorts & VOD reporting coming soon'
    },
    {
      id: 'snapchat',
      name: 'Snapchat',
      icon: 'fa-brands fa-snapchat',
      color: 'from-yellow-400 to-yellow-600',
      active: false,
      description: 'Public Story metrics coming soon'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
      {/* Marketplace Breadcrumb Navigation Style */}
      <div className="flex items-center gap-2 text-slate-500 text-sm mb-8 font-medium">
        <span>#paid Marketplace</span>
        <i className="fa-solid fa-chevron-right text-[10px]"></i>
        <span className="text-slate-300">Tools</span>
        <i className="fa-solid fa-chevron-right text-[10px]"></i>
        <span className="text-white">Creator Impact Reporting</span>
      </div>

      <div className="mb-16">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
            <i className="fa-solid fa-chart-pie text-indigo-400 text-xl"></i>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Creator Impact</h1>
        </div>
        <p className="text-xl text-slate-400 max-w-2xl font-light">
          Generate premium campaign ROI reports by connecting your social channels. 
          Our AI analyzes sentiment and calculates brand lift to prove your value.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {platforms.map((platform) => (
          <div 
            key={platform.id}
            onClick={platform.active ? onConnect : undefined}
            className={`glass-card p-8 rounded-3xl border border-white/5 transition-all relative overflow-hidden group ${
              platform.active 
              ? 'cursor-pointer hover:border-indigo-500/40 hover:-translate-y-1' 
              : 'opacity-60 grayscale-[0.5]'
            }`}
          >
            {/* Platform Accent Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${platform.color} opacity-5 blur-[40px] transition-opacity group-hover:opacity-10`}></div>

            <div className="flex items-start justify-between mb-8">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${platform.color} flex items-center justify-center shadow-lg`}>
                <i className={`${platform.icon} text-2xl text-white`}></i>
              </div>
              {!platform.active && (
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Coming Soon
                </span>
              )}
            </div>

            <h3 className="text-2xl font-bold mb-2">{platform.name}</h3>
            <p className="text-slate-400 text-sm font-light mb-8">
              {platform.description}
            </p>

            {platform.active ? (
              <div className="flex items-center gap-2 text-indigo-400 text-sm font-semibold">
                Connect Account <i className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"></i>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-slate-600 text-sm font-semibold">
                Feature Locked
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Internal App Style Info Grid */}
      <div className="mt-20 pt-12 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="text-indigo-400 mb-3"><i className="fa-solid fa-microchip"></i></div>
          <h4 className="font-bold text-lg mb-2">Gemini-Powered</h4>
          <p className="text-slate-500 text-sm leading-relaxed">Advanced sentiment analysis detects purchase intent from thousands of comments in seconds.</p>
        </div>
        <div>
          <div className="text-purple-400 mb-3"><i className="fa-solid fa-gauge-high"></i></div>
          <h4 className="font-bold text-lg mb-2">Deep Benchmarks</h4>
          <p className="text-slate-500 text-sm leading-relaxed">Compare your ROI against aggregated industry datasets from the #paid marketplace.</p>
        </div>
        <div>
          <div className="text-rose-400 mb-3"><i className="fa-solid fa-link"></i></div>
          <h4 className="font-bold text-lg mb-2">Shareable Dashboard</h4>
          <p className="text-slate-500 text-sm leading-relaxed">Professional, interactive live links that replace static PDFs and screenshots.</p>
        </div>
      </div>
    </div>
  );
};

export default Connect;
