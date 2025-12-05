'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Gamepad2, 
  Target, 
  Zap, 
  Crosshair, 
  Loader2, 
  ExternalLink, 
  Smartphone, 
  Download, 
  X, 
  Menu, 
  ArrowRight, 
  ChevronRight, 
  User, 
  Calendar, 
  Trophy, 
  Mouse, 
  Keyboard,
  Cpu
} from 'lucide-react';

// --- MOCK DATA GENERATORS (The "Pro Coach" Brain) ---

const generateMockResults = (query: string) => [
  {
    type: 'TRAINING',
    title: `Aim Routine: ${query.split(' ').pop() || 'FPS'} Warmup`,
    description: '30-minute daily playlist. Focuses on micro-adjustments and tracking. Guaranteed to improve HS% by 15%.',
    time: '30 Mins Daily',
    gear: ['Lightweight Mouse', 'Large Pad'],
    score: 94,
  },
  {
    type: 'STRATEGY',
    title: `Map Control Guide: ${query.split(' ').pop() || 'Ranked'} Play`,
    description: 'Stop auto-piloting. Learn the meta rotations and smoke lineups for the current patch.',
    time: '1 Hour Video',
    gear: ['Second Monitor', 'Notepad'],
    score: 98,
  },
  {
    type: 'OPTIMIZATION',
    title: `Hardware Settings Audit`,
    description: 'Your input lag is too high. Optimize your Nvidia settings and mouse DPI for competitive play.',
    time: '15 Mins Setup',
    gear: ['144hz Monitor', 'Mechanical Kb'],
    score: 90,
  },
];

const MOCK_BLOG_POSTS = [
  {
    id: 1,
    title: "Why You Are Hardstuck Gold (It's Not Your Teammates)",
    excerpt: "The harsh truth about ELO hell. Fix these 3 mistakes and you will climb in 2 weeks.",
    image: "https://placehold.co/800x400/a855f7/06b6d4?text=Rank+Up",
    date: "Dec 20, 2025",
    author: "Pro Coach",
    category: "Mindset"
  },
  {
    id: 2,
    title: "Is a $150 Mouse Worth It? The Science of Latency",
    excerpt: "We tested the top 5 mice. The difference between wireless and wired is gone. Here is the winner.",
    image: "https://placehold.co/800x400/06b6d4/ffffff?text=Gear+Review",
    date: "Dec 18, 2025",
    author: "Tech Reviewer",
    category: "Hardware"
  },
  {
    id: 3,
    title: "The 'Tilt' Cure: Mental Reset for Gamers",
    excerpt: "How to stop raging and start winning. Psychology hacks from top esports athletes.",
    image: "https://placehold.co/800x400/1e293b/a855f7?text=Mental+Game",
    date: "Dec 15, 2025",
    author: "Esports Psych",
    category: "Performance"
  },
];

// --- AD COMPONENTS ---

const AdUnit = ({ format = "horizontal", label = "Sponsor" }) => {
  const isVertical = format === "vertical";
  const isSticky = format === "sticky";
  
  if (isSticky) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-purple-900 shadow-[0_-4px_6px_-1px_rgba(168,85,247,0.2)] z-50 p-2 flex justify-center animate-in slide-in-from-bottom-full duration-700">
        <div className="w-full max-w-[728px] h-[90px] bg-black border border-dashed border-purple-800 rounded flex flex-col items-center justify-center text-purple-400 text-xs font-mono">
          <span className="font-bold animate-pulse">METAFY: BOOK A PRO COACH (20% OFF)</span>
          <span>Google AdSense 728x90</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-black/50 border border-dashed border-purple-900 rounded-lg flex flex-col items-center justify-center text-purple-500 text-sm font-medium p-2 relative overflow-hidden group ${isVertical ? 'h-[600px] w-full' : 'h-32 w-full my-6'}`}>
      <span className="z-10 font-bold text-purple-400 mb-1 font-mono">:: SPONSORED_NODE ({label}) ::</span>
      <span className="z-10 text-xs opacity-50 font-mono">Secure Ad Slot</span>
    </div>
  );
};

// --- LEAD MAGNET MODAL ---

const DownloadModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState('capture'); 
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setStep('download'), 800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md" 
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-black border border-purple-500 rounded-xl shadow-[0_0_50px_rgba(168,85,247,0.3)] w-full max-w-lg relative z-10 overflow-hidden"
          >
            <button onClick={onClose} className="absolute right-4 top-4 text-purple-500 hover:text-white bg-black p-2 rounded-full z-20 font-mono">
              [X]
            </button>

            <div className="p-0">
              <div className="bg-gradient-to-br from-purple-900 to-blue-900 p-10 text-center text-white relative overflow-hidden border-b border-purple-800">
                <Target className="mx-auto mb-4 drop-shadow-[0_0_15px_rgba(6,182,212,0.8)] relative z-10 text-cyan-400" size={56} />
                <h3 className="text-3xl font-black mb-2 relative z-10 tracking-tighter italic">GET THE META GUIDE</h3>
                <p className="text-purple-200 font-mono text-sm relative z-10">Unlock the PDF guide to current patch strategies.</p>
              </div>

              <div className="p-8 bg-black text-white font-mono">
                {step === 'capture' ? (
                  <>
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        {/* Fixed: Escaped the greater-than signs */}
                        <label className="block text-xs font-bold text-purple-500 uppercase mb-2 tracking-widest">&gt;&gt; ENTER_GAMER_TAG_EMAIL</label>
                        <input 
                          type="email" 
                          required
                          placeholder="player1@game.com" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-5 py-4 rounded-none border border-purple-800 bg-gray-900 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-none transition-all font-mono text-lg text-cyan-400 placeholder:text-purple-900"
                        />
                      </div>
                      <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-black py-4 rounded-none transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2 text-lg group italic uppercase tracking-wider">
                        Unlock Strat <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </form>
                    <div className="mt-6 flex justify-center gap-4 text-purple-700">
                        <span className="text-xs font-mono">:: JOIN 500K PLAYERS ::</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center animate-in fade-in slide-in-from-bottom-8 duration-500">
                    <div className="w-16 h-16 bg-purple-900/30 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-purple-500">
                        <Zap size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-cyan-400 mb-2 font-mono">GG WP.</h3>
                    <p className="text-purple-400 mb-8 text-sm">
                      Guide sent to <strong>{email}</strong>. Get the companion app:
                    </p>
                    <div className="space-y-3">
                      <button className="w-full bg-black border border-purple-700 text-purple-400 py-4 rounded-none flex items-center justify-center gap-3 hover:bg-purple-900/20 transition-colors font-bold font-mono">
                        <span>[ APP_STORE_DL ]</span>
                      </button>
                      <button className="w-full bg-black border border-purple-700 text-purple-400 py-4 rounded-none flex items-center justify-center gap-3 hover:bg-purple-900/20 transition-colors font-bold font-mono">
                        <span>[ PLAY_STORE_DL ]</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// --- BLOG COMPONENTS ---

const BlogCard = ({ post, onClick }: { post: any; onClick: () => void }) => (
  <div 
    onClick={onClick}
    className="bg-black rounded-none overflow-hidden shadow-lg border border-purple-900 hover:border-cyan-500 transition-all cursor-pointer group flex flex-col h-full"
  >
    <div className="h-48 overflow-hidden relative bg-black">
      <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0" />
      <div className="absolute top-4 left-4 bg-black border border-cyan-500 text-cyan-500 px-3 py-1 text-xs font-bold uppercase tracking-widest font-mono skew-x-[-10deg]">
        {post.category}
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col bg-black">
      <h3 className="text-xl font-black italic text-white mb-3 leading-tight group-hover:text-cyan-400 transition-colors uppercase">{post.title}</h3>
      <p className="text-purple-400 text-sm mb-4 line-clamp-3 font-mono">{post.excerpt}</p>
      <div className="mt-auto flex items-center justify-between text-xs text-purple-600 border-t border-purple-900 pt-4 font-mono">
        <span className="flex items-center gap-1"><User size={12}/> {post.author}</span>
        <span className="flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
      </div>
    </div>
  </div>
);

const BlogPostView = ({ post, onBack, onOpenDownload }: { post: any; onBack: () => void; onOpenDownload: () => void }) => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <button onClick={onBack} className="flex items-center gap-2 text-sm font-bold text-cyan-600 hover:text-cyan-400 mb-6 font-mono uppercase tracking-widest">
      <ChevronRight className="rotate-180" size={16} /> Return to Lobby
    </button>

    <div className="flex flex-col lg:flex-row gap-12">
      {/* Main Article Content */}
      <article className="flex-1">
        <h1 className="text-3xl md:text-5xl font-black italic text-white mb-6 leading-tight tracking-tighter uppercase">{post.title}</h1>
        <div className="flex items-center gap-4 text-sm text-purple-500 mb-8 pb-8 border-b border-purple-900 font-mono">
           <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-purple-900/30 flex items-center justify-center font-bold text-cyan-400 border border-cyan-500">AI</div>
              <span>By {post.author}</span>
           </div>
           <span>•</span>
           <span>{post.date}</span>
        </div>

        <img src={post.image} alt={post.title} className="w-full h-[400px] object-cover rounded-none mb-10 shadow-[0_0_30px_rgba(168,85,247,0.2)] border border-purple-500/50" />

        <div className="prose prose-lg prose-invert max-w-none font-mono text-gray-300">
          <p className="lead text-xl text-cyan-400 font-bold mb-6">
            Your aim isn't the problem. Your positioning is. Our analysis of 10,000 ranked matches shows exactly where you are dying.
          </p>
          
          <AdUnit label="In-Article Top" />

          <h2 className="text-2xl font-bold text-purple-400 mt-8 mb-4 uppercase italic">1. The "Crosshair Placement" Issue</h2>
          <p className="mb-6">
            Most Silver players aim at the floor. You need to aim at head height. Our AI tracks your replays to show you exactly where you are looking wrong.
          </p>

          <h2 className="text-2xl font-bold text-purple-400 mt-8 mb-4 uppercase italic">2. Your Training Plan</h2>
          <p className="mb-6">
            Based on your stats, here is your prescription:
          </p>

          {/* Embedded Product Cards */}
          <div className="grid gap-6 my-8 not-prose">
             {generateMockResults("Blog Context").map((item, i) => (
                <div key={i} className="bg-black p-6 border border-purple-900 shadow-sm flex flex-col md:flex-row gap-6 items-center hover:border-cyan-500 transition-colors group">
                   <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs font-bold px-2 py-0.5 font-mono uppercase tracking-widest ${
                            item.type === 'TRAINING' ? 'bg-cyan-900/30 text-cyan-400 border border-cyan-800' :
                            item.type === 'STRATEGY' ? 'bg-purple-900/30 text-purple-400 border border-purple-800' : 
                            'bg-pink-900/30 text-pink-400 border border-pink-800'
                        }`}>{item.type}</span>
                        <span className="font-bold text-purple-400 text-xs font-mono">Score: {item.score}</span>
                      </div>
                      <h4 className="font-bold text-lg mb-1 text-white font-sans italic uppercase">{item.title}</h4>
                      <p className="text-gray-400 text-sm mb-3 font-mono border-l border-purple-900 pl-3">"{item.description}"</p>
                      <button className="text-cyan-500 font-bold text-sm flex items-center gap-1 hover:text-white font-mono uppercase">
                         {/* Fixed: Escaped greater-than signs */}
                        &gt;&gt; Start Module <ExternalLink size={14}/>
                      </button>
                   </div>
                </div>
             ))}
          </div>

          <AdUnit label="In-Article Middle" />
        </div>

        {/* Article CTA */}
        <div className="bg-gradient-to-r from-purple-900 to-blue-900 border-t-4 border-cyan-400 text-white p-8 mt-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
           <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center shrink-0 border-2 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
              <Trophy size={32} className="text-cyan-400" />
           </div>
           <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-black italic uppercase mb-2">Want to hit Diamond?</h3>
              <p className="text-cyan-200 mb-4 font-mono">Download the app to track your stats automatically.</p>
              <button 
                onClick={onOpenDownload}
                className="bg-cyan-500 text-black px-6 py-3 font-black hover:bg-white transition-colors inline-flex items-center gap-2 font-sans italic uppercase skew-x-[-10deg]"
              >
                [ DOWNLOAD_APP ] <ArrowRight size={18} />
              </button>
           </div>
        </div>
      </article>

      {/* Sidebar */}
      <aside className="w-full lg:w-80 space-y-8 shrink-0">
         <div className="bg-black p-6 border border-purple-900 shadow-sm sticky top-24">
            <h4 className="font-black text-white mb-4 font-sans italic uppercase tracking-tighter flex items-center gap-2 text-xl"><Crosshair size={24} className="text-cyan-500"/> Meta Report</h4>
            <div className="space-y-4">
               {[1,2,3].map((_, i) => (
                  <div key={i} className="flex gap-3 group cursor-pointer border-b border-purple-900/30 pb-3 last:border-0">
                     <div className="w-16 h-16 bg-black rounded-none shrink-0 overflow-hidden border border-purple-900 group-hover:border-cyan-500 transition-colors">
                        <img src={`https://placehold.co/100x100/000000/a855f7?text=Hero+${i+1}`} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"/>
                     </div>
                     <div>
                        <h5 className="text-sm font-bold text-purple-300 leading-tight group-hover:text-white transition-colors font-sans uppercase italic">Best Agents for Split</h5>
                        <span className="text-xs text-gray-600 font-mono">3 min read</span>
                     </div>
                  </div>
               ))}
            </div>
            
            <div className="my-6 border-t border-purple-900 pt-6">
               <AdUnit format="vertical" label="Sidebar Ad" />
            </div>

            <button 
              onClick={onOpenDownload}
              className="w-full bg-black border border-cyan-500 text-cyan-500 py-3 font-bold hover:bg-cyan-500 hover:text-black transition-all font-mono shadow-[0_0_15px_rgba(6,182,212,0.2)] uppercase tracking-widest"
            >
              [ INITIALIZE_SIDEKICK ]
            </button>
         </div>
      </aside>
    </div>
  </div>
);

// --- MAIN APP COMPONENT ---

export default function Home() {
  const [view, setView] = useState('HOME'); // HOME, SEARCH_RESULTS, BLOG_LIST, BLOG_POST
  const [activePost, setActivePost] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if(!query) return;
    setIsLoading(true);
    setView('SEARCH_RESULTS');
    
    setTimeout(() => {
       setResults(generateMockResults(query));
       setIsLoading(false);
    }, 2500);
  };

  const openBlog = () => setView('BLOG_LIST');
  
  const openPost = (post: any) => {
    setActivePost(post);
    setView('BLOG_POST');
    window.scrollTo(0,0);
  };

  const goHome = () => {
    setView('HOME');
    setQuery('');
    setResults([]);
  };

  return (
    <div className="min-h-screen bg-[#09090b] font-sans text-gray-200 overflow-x-hidden pb-24 selection:bg-cyan-500 selection:text-black font-sans">
      
      {/* TOP AD BANNER */}
      <div className="bg-purple-900/20 text-purple-400 py-2 text-center text-xs font-bold tracking-widest uppercase border-b border-purple-900">
         {/* Fixed: Escaped greater-than signs */}
         &gt;&gt; LIVE PATCH NOTES: v6.02 DEPLOYED // NEW META ACTIVE
      </div>

      {/* NAVIGATION */}
      <nav className="bg-black/90 backdrop-blur-md border-b border-purple-900 sticky top-0 z-40 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={goHome}>
              <div className="w-10 h-10 rounded-md overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0.6)] border-2 border-purple-500 group-hover:border-cyan-400 transition-colors">
                 {/* Ensure logo.png is in your public folder */}
                 <img src="/logo.png" alt="Sidekick" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl tracking-tighter leading-none text-white font-sans italic uppercase">Side<span className="text-cyan-400">kick</span></span>
                <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest group-hover:text-purple-400 transition-colors font-mono">AI Gaming Coach</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <button onClick={openBlog} className={`text-sm font-bold transition-colors uppercase tracking-widest font-mono ${view.includes('BLOG') ? 'text-cyan-400' : 'text-purple-800 hover:text-cyan-400'}`}>
                Meta Guides
              </button>
              <button className="text-sm font-bold text-purple-800 hover:text-cyan-400 transition-colors uppercase tracking-widest font-mono">Gear Audit</button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-purple-600 text-white px-6 py-2.5 rounded-none text-sm font-bold hover:bg-cyan-500 hover:text-black transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] flex items-center gap-2 skew-x-[-10deg]"
              >
                <Smartphone size={16} /> [ GET_APP ]
              </button>
            </div>

            <div className="flex items-center md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-cyan-500">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
           <div className="md:hidden bg-black border-b border-purple-900 p-4 space-y-4">
              <button onClick={() => {openBlog(); setIsMenuOpen(false)}} className="block w-full text-left font-bold text-purple-500 hover:text-cyan-400 uppercase font-mono">Guides</button>
              <button onClick={() => setIsModalOpen(true)} className="block w-full bg-cyan-500 text-black py-3 font-black uppercase italic">[ GET_APP ]</button>
           </div>
        )}
      </nav>

      {/* MAIN CONTENT SWITCHER */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* VIEW: HOME */}
        {view === 'HOME' && (
           <div className="flex flex-col items-center animate-in fade-in duration-700">
              <div className="max-w-5xl w-full text-center py-16 md:py-24 relative">
                 
                 <div className="inline-flex items-center gap-2 bg-black border border-purple-900 shadow-sm rounded-none px-4 py-1.5 mb-8 skew-x-[-10deg]">
                    <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_10px_#06b6d4]"></span>
                    <span className="text-xs font-bold text-purple-400 tracking-wide uppercase font-mono">Ranked Mode • Win Rate +15%</span>
                 </div>
                 
                 <h1 className="text-5xl md:text-9xl font-black text-white tracking-tighter mb-8 leading-[0.9] italic uppercase drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                   Stop <span className="text-purple-600">Losing.</span> <br/>
                   Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Climbing.</span>
                 </h1>
                 
                 <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 font-medium leading-relaxed font-mono">
                    Don't blame your teammates. Fix your mechanics. Tell us your Rank and Main Issue. We build a <span className="text-cyan-400 font-bold">Custom Training Regimen.</span>
                 </p>
                 
                 {/* Search Box */}
                 <form onSubmit={handleSearch} className="relative max-w-3xl mx-auto group z-10">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-none blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                    <div className="relative flex flex-col md:flex-row items-center bg-black rounded-none p-2 shadow-2xl border border-purple-900">
                       <div className="w-full relative">
                           <div className="absolute top-4 left-4 text-purple-500">
                              <Gamepad2 />
                           </div>
                           <input 
                             type="text" 
                             value={query}
                             onChange={(e) => setQuery(e.target.value)}
                             placeholder="e.g. Valorant, Gold 2, Bad Aim..." 
                             className="w-full pl-12 pr-4 py-4 text-lg font-medium outline-none bg-transparent text-cyan-400 placeholder:text-purple-900 font-mono uppercase"
                           />
                       </div>
                       <button type="submit" className="w-full md:w-auto bg-cyan-600 hover:bg-cyan-400 text-black px-10 py-3 font-black transition-colors shadow-[0_0_20px_rgba(6,182,212,0.3)] mt-2 md:mt-0 uppercase italic tracking-wider skew-x-[-10deg]">
                          Analyze
                       </button>
                    </div>
                 </form>

                 {/* Hero Image */}
                 <div className="mt-20 w-full rounded-none overflow-hidden shadow-[0_0_60px_rgba(168,85,247,0.15)] border border-purple-900 relative group">
                    <div className="absolute inset-0 bg-purple-900/10 mix-blend-overlay pointer-events-none"></div>
                    {/* Ensure hero.png is in your public folder */}
                    <img src="/hero.png" alt="Battle Station" className="w-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-1000" />
                    
                    {/* Floating HUD Elements */}
                    <div className="absolute bottom-8 right-8 hidden md:block animate-in slide-in-from-right duration-1000">
                        <div className="bg-black/90 backdrop-blur p-4 border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.2)] flex items-center gap-4">
                            <div className="text-cyan-400"><Crosshair size={32}/></div>
                            <div>
                                <div className="text-[10px] text-purple-500 uppercase tracking-widest font-bold font-mono">Accuracy</div>
                                <div className="text-xl font-black text-white font-sans italic">HEADSHOT % UP</div>
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
              
              <AdUnit label="Home Hero Banner" />

              {/* Latest Blog Posts Section */}
              <div className="w-full mt-24">
                 <div className="flex items-center justify-between mb-8 border-b border-purple-900 pb-4">
                    <h2 className="text-3xl font-black text-white flex items-center gap-2 font-sans italic uppercase"><Zap className="text-cyan-500"/> Pro Strats</h2>
                    <button onClick={openBlog} className="text-purple-500 font-bold hover:text-cyan-400 hover:underline flex items-center gap-1 font-mono uppercase tracking-widest text-xs">
                       [ VIEW_ALL ] <ArrowRight size={14} />
                    </button>
                 </div>
                 <div className="grid md:grid-cols-3 gap-8">
                    {MOCK_BLOG_POSTS.map(post => (
                       <BlogCard key={post.id} post={post} onClick={() => openPost(post)} />
                    ))}
                 </div>
              </div>
           </div>
        )}

        {/* VIEW: SEARCH RESULTS */}
        {view === 'SEARCH_RESULTS' && (
           <div className="min-h-[60vh]">
              {isLoading ? (
                 <div className="flex flex-col items-center justify-center py-20">
                    <div className="relative">
                        <div className="w-24 h-24 rounded-full border-2 border-purple-900 border-t-cyan-500 animate-spin shadow-[0_0_30px_rgba(6,182,212,0.3)]"></div>
                        <div className="absolute inset-0 flex items-center justify-center font-mono text-xs text-cyan-500 animate-pulse">LOADING</div>
                    </div>
                    <h3 className="text-2xl font-black mt-8 text-white animate-pulse font-sans italic uppercase">Calibrating Aim...</h3>
                    <p className="text-purple-600 font-mono mt-2 text-sm uppercase tracking-widest">Analyzing Replay Data</p>
                 </div>
              ) : (
                 <div className="animate-in fade-in slide-in-from-bottom-8">
                    <div className="flex items-center justify-between mb-8">
                       <h2 className="text-3xl font-black text-white font-sans italic uppercase">Loadout: "{query}"</h2>
                       <button onClick={goHome} className="text-purple-500 font-bold hover:text-white font-mono uppercase border border-purple-900 px-4 py-2 hover:border-cyan-500 transition-colors">Reset</button>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                       {results.map((item, i) => (
                          <div key={i} className="bg-black p-1 border border-purple-900 hover:border-cyan-500 transition-colors group h-full flex flex-col hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]">
                             <div className="bg-black p-6 h-full flex flex-col relative overflow-hidden">
                                 <div className="flex items-center justify-between mb-6">
                                     <div className={`text-xs font-black px-3 py-1 font-mono uppercase tracking-widest flex items-center gap-2 skew-x-[-10deg] ${
                                         item.type === 'TRAINING' ? 'bg-cyan-900/20 text-cyan-400 border border-cyan-800' : 
                                         item.type === 'STRATEGY' ? 'bg-purple-900/20 text-purple-400 border border-purple-800' : 
                                         'bg-pink-900/20 text-pink-500 border border-pink-900'
                                     }`}>
                                         {item.type}
                                     </div>
                                     <div className="text-gray-500 font-bold text-[10px] uppercase tracking-widest font-sans">Score: {item.score}</div>
                                 </div>

                                 <h3 className="font-bold text-2xl text-white mb-2 leading-tight font-sans italic uppercase">{item.title}</h3>
                                 <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-1 font-mono border-l-2 border-purple-900 pl-4">{item.description}</p>
                                 
                                 <div className="bg-purple-900/10 p-4 mb-6 border border-purple-900/30">
                                     <div className="text-[10px] font-bold text-purple-500 uppercase mb-1 font-mono">Requirements</div>
                                     <div className="text-lg font-bold text-white font-sans">{item.time}</div>
                                 </div>

                                 <div className="flex flex-wrap gap-2 mb-6">
                                     {item.gear.map((t:string) => (
                                         <span key={t} className="text-[10px] bg-black text-cyan-600 px-2 py-1 border border-purple-900 font-mono">{t}</span>
                                     ))}
                                 </div>

                                 <button className="w-full bg-purple-700 text-white py-3 font-black hover:bg-cyan-500 hover:text-black transition-colors font-sans uppercase italic tracking-wider shadow-[0_0_10px_rgba(168,85,247,0.3)] skew-x-[-5deg]">
                                     Start Training
                                 </button>
                             </div>
                          </div>
                       ))}
                    </div>
                    <AdUnit label="Search Results Bottom" />
                 </div>
              )}
           </div>
        )}

        {/* VIEW: BLOG LIST */}
        {view === 'BLOG_LIST' && (
           <div className="animate-in fade-in">
              <div className="text-center py-16">
                 <h1 className="text-4xl font-sans font-black text-white mb-4 tracking-tighter italic uppercase">The Meta Report</h1>
                 <p className="text-xl text-purple-400 max-w-2xl mx-auto font-mono">Patch notes, gear reviews, and pro strats.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                 {[...MOCK_BLOG_POSTS, ...MOCK_BLOG_POSTS].map((post, i) => (
                    <BlogCard key={i} post={post} onClick={() => openPost(post)} />
                 ))}
              </div>
              <div className="mt-16 text-center">
                 <button className="bg-black border border-cyan-700 text-cyan-500 px-8 py-3 font-bold hover:bg-cyan-500 hover:text-black transition-colors font-mono uppercase tracking-widest">
                    [ LOAD_MORE_DATA ]
                 </button>
              </div>
           </div>
        )}

        {/* VIEW: BLOG POST */}
        {view === 'BLOG_POST' && activePost && (
           <BlogPostView 
             post={activePost} 
             onBack={openBlog} 
             onOpenDownload={() => setIsModalOpen(true)} 
           />
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-black border-t border-purple-900 pt-16 pb-32 mt-20">
         <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-6 opacity-50 hover:opacity-100 transition-opacity">
               <div className="w-6 h-6 border border-cyan-500 bg-cyan-500/20 rounded-full"></div>
               <span className="font-sans font-black text-xl text-white italic uppercase">Sidekick AI</span>
            </div>
            <div className="flex gap-8 mb-8 text-xs font-bold text-purple-800 font-mono uppercase tracking-widest">
               <button onClick={openBlog} className="hover:text-cyan-400">Teams</button>
               <button className="hover:text-cyan-400">Tournaments</button>
               <button onClick={() => setIsModalOpen(true)} className="hover:text-cyan-400">Mobile App</button>
            </div>
            <p className="text-gray-600 text-xs font-mono">
                © 2025 Sidekick AI. Esports Performance Systems. <br/>
                GL HF.
            </p>
         </div>
      </footer>

      {/* STICKY FOOTER AD */}
      <AdUnit format="sticky" />

      {/* LEAD MAGNET MODAL */}
      <DownloadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </div>
  );
}