
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_POSTS, MOCK_USER } from '../constants';
import { InstagramPost, AnalysisReport } from '../types';
import { generateReport } from '../services/geminiService';

interface DashboardProps {
  onSelectPost: (post: InstagramPost) => void;
  setActiveReport: (report: AnalysisReport) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectPost, setActiveReport }) => {
  const [filter, setFilter] = useState<'all' | 'sponsored'>('sponsored');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const navigate = useNavigate();

  const posts = filter === 'sponsored' ? MOCK_POSTS.filter(p => p.isSponsored) : MOCK_POSTS;

  const handleAnalyze = async (post: InstagramPost) => {
    setLoadingId(post.id);
    onSelectPost(post);
    try {
      const report = await generateReport(post);
      setActiveReport(report);
      navigate(`/report/${post.id}`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingId(null);
    }
  };

  const getSponsoredTag = (id: string) => {
    const tags = ['#paid', '#ad', '#sponsored'];
    const index = parseInt(id.replace('post_', '')) || 0;
    return tags[index % tags.length];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-slate-500 text-sm mb-12 font-medium">
        <span>#paid Marketplace</span>
        <i className="fa-solid fa-chevron-right text-[10px]"></i>
        <span className="text-slate-300">Tools</span>
        <i className="fa-solid fa-chevron-right text-[10px]"></i>
        <span className="text-white font-bold">Creator Impact</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <img src={MOCK_USER.profilePic} alt="Profile" className="w-16 h-16 rounded-full border-2 border-indigo-500/50 p-0.5" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold">@{MOCK_USER.username}</h2>
              <i className="fa-brands fa-instagram text-pink-500 text-sm"></i>
            </div>
            <p className="text-slate-400 text-sm">Connected via Instagram Business</p>
          </div>
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 self-start">
          <button 
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'all' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            All Content
          </button>
          <button 
            onClick={() => setFilter('sponsored')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'sponsored' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
          >
            Brand Collabs
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="glass-card rounded-2xl overflow-hidden group border border-white/5 transition-all hover:border-indigo-500/30 flex flex-col">
            <div className="relative aspect-square overflow-hidden">
              <img 
                src={post.thumbnail} 
                alt="Post thumbnail" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <div className="flex gap-4 text-white text-xs font-medium">
                  <span><i className="fa-regular fa-heart mr-1"></i> {post.likes.toLocaleString()}</span>
                  <span><i className="fa-regular fa-comment mr-1"></i> {post.comments_count}</span>
                </div>
              </div>
              {post.isSponsored && (
                <div className="absolute top-3 left-3 px-3 py-1 bg-indigo-600/90 text-[10px] font-black tracking-widest uppercase rounded-full backdrop-blur-md shadow-lg border border-white/10">
                  {getSponsoredTag(post.id)}
                </div>
              )}
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <p className="text-slate-300 text-xs line-clamp-2 mb-4 font-light leading-relaxed flex-grow">
                {post.caption}
              </p>
              <button
                onClick={() => handleAnalyze(post)}
                disabled={loadingId !== null}
                className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 py-2.5 rounded-xl transition-all group-hover:border-indigo-500/50 text-sm"
              >
                {loadingId === post.id ? (
                  <i className="fa-solid fa-spinner fa-spin text-indigo-400"></i>
                ) : (
                  <i className="fa-solid fa-sparkles text-indigo-400"></i>
                )}
                {loadingId === post.id ? "Analyzing..." : "Impact Report"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {loadingId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-8"></div>
          <h2 className="text-3xl font-bold mb-4">Calculating Impact...</h2>
          <div className="space-y-2 max-w-sm">
            <p className="text-slate-400 animate-pulse">Running sentiment analysis on audience engagement</p>
            <p className="text-slate-400 animate-pulse delay-75">Fetching category benchmarks for {posts.find(p => p.id === loadingId)?.category}</p>
            <p className="text-slate-400 animate-pulse delay-150">Synthesizing brand lift metrics</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
