
import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Report from './components/Report';
import Connect from './components/Connect';
import { InstagramPost, AnalysisReport } from './types';

const App: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null);
  const [activeReport, setActiveReport] = useState<AnalysisReport | null>(null);

  const handleConnect = () => {
    setIsConnected(true);
  };

  const handleSelectPost = (post: InstagramPost) => {
    setSelectedPost(post);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans selection:bg-indigo-500/30">
      <Routes>
        <Route 
          path="/" 
          element={
            !isConnected ? (
              <Connect onConnect={handleConnect} />
            ) : (
              <Dashboard 
                onSelectPost={handleSelectPost} 
                setActiveReport={setActiveReport}
              />
            )
          } 
        />
        <Route 
          path="/report/:postId" 
          element={
            <Report post={selectedPost} report={activeReport} />
          } 
        />
      </Routes>
      
      {/* Decorative gradients */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
    </div>
  );
};

export default App;
