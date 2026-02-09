
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppRoute, Theme, Language, UserProfile, Translation, GenderPreference } from './types';
import { TRANSLATIONS, MOCK_USERS, MOCK_CHATS, MOCK_MATCHES } from './constants';
import Navigation from './components/Navigation';
import DiscoveryCard from './components/DiscoveryCard';
import { 
  Heart, X, MessageCircle, MapPin, 
  Settings, LogOut, Sun, Moon, 
  Languages, Bell, Shield, Info,
  Search, ArrowLeft, Send, Sparkles,
  ChevronRight, Globe, UserCheck, EyeOff,
  Phone, SlidersHorizontal, Users,
  Mic, Video, Image as ImageIcon, Plus, 
  Wand2, BrainCircuit, HeartHandshake,
  Bot, Award, Music, Volume2, Share2, MoreVertical,
  Flame, Lock, ShieldAlert, Flag
} from 'lucide-react';
import { generateIceBreaker, improveBio, checkCompatibility, getWingmanAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.DISCOVER);
  const [theme, setTheme] = useState<Theme>('light');
  const [lang, setLang] = useState<Language>('en');
  const [users, setUsers] = useState<UserProfile[]>(MOCK_USERS);
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [chatInput, setChatInput] = useState('');
  
  // AI Coach States
  const [aiCoachInput, setAiCoachInput] = useState('');
  const [aiCoachChat, setAiCoachChat] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Hey! I'm your Wingman AI. Need help with a bio, a date idea, or just want to know how to break the ice?" }
  ]);

  // Premium / Safety States
  const [isIncognito, setIsIncognito] = useState(false);
  const [maxDistance, setMaxDistance] = useState(50);
  const [genderPref, setGenderPref] = useState<GenderPreference>('everyone');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const t = useMemo(() => TRANSLATIONS[lang], [lang]);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  const handleSwipe = (direction: 'left' | 'right') => {
    setUsers(prev => prev.slice(0, -1));
  };

  const handleWingmanSubmit = async () => {
    if (!aiCoachInput.trim()) return;
    const query = aiCoachInput;
    setAiCoachChat(prev => [...prev, { role: 'user', text: query }]);
    setAiCoachInput('');
    setIsAiLoading(true);
    const advice = await getWingmanAdvice(query);
    setAiCoachChat(prev => [...prev, { role: 'bot', text: advice }]);
    setIsAiLoading(false);
  };

  const renderDiscover = () => (
    <div className="relative h-full w-full bg-white dark:bg-zinc-950">
      {/* Premium Header */}
      <div className="absolute top-0 left-0 right-0 z-20 px-6 pt-10 pb-6 flex justify-between items-center bg-gradient-to-b from-white dark:from-zinc-950 to-transparent">
        <div className="flex items-center gap-1">
          <Flame className="text-rose-500 fill-rose-500" size={24} />
          <h1 className="text-2xl font-black tracking-tighter dark:text-white">INeedU</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setRoute(AppRoute.SETTINGS)} className="p-2.5 bg-zinc-100 dark:bg-zinc-900 rounded-2xl dark:text-white shadow-sm hover:scale-105 transition-transform">
            <SlidersHorizontal size={20} />
          </button>
          <button className="relative p-2.5 bg-rose-500 rounded-2xl text-white shadow-lg shadow-rose-200 dark:shadow-rose-950/20">
            <Bell size={20} />
            <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-white rounded-full border-2 border-rose-500" />
          </button>
        </div>
      </div>
      
      <div className="relative h-full flex items-center justify-center pt-20">
        <AnimatePresence>
          {users.length > 0 ? (
            users.map((user, idx) => (
              idx === users.length - 1 && (
                <div key={user.id} className="w-full h-full max-w-sm px-4">
                  <DiscoveryCard 
                    user={user} 
                    onSwipe={handleSwipe} 
                  />
                  {/* Floating Action Badge - Voice */}
                  {user.voiceUrl || true && (
                    <motion.button 
                      initial={{ scale: 0 }} animate={{ scale: 1 }}
                      className="absolute bottom-32 right-10 z-40 w-12 h-12 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full flex items-center justify-center text-white"
                    >
                      <Volume2 size={20} />
                    </motion.button>
                  )}
                </div>
              )
            ))
          ) : (
            <div className="flex flex-col items-center gap-6 p-10 text-center">
              <div className="relative">
                <div className="w-24 h-24 bg-rose-100 dark:bg-rose-950/30 rounded-full flex items-center justify-center animate-pulse">
                  <Search className="text-rose-500" size={40} />
                </div>
                <div className="absolute -top-2 -right-2 bg-rose-500 text-white p-1 rounded-full"><Plus size={16}/></div>
              </div>
              <div>
                <h3 className="text-xl font-bold dark:text-white">You've reached the end!</h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 px-6">Change your preferences or wait for new souls to join the journey.</p>
              </div>
              <button 
                onClick={() => setUsers(MOCK_USERS)}
                className="w-full py-4 bg-rose-500 text-white rounded-3xl font-black shadow-xl shadow-rose-200 dark:shadow-none transition-transform active:scale-95"
              >
                Refresh Exploration
              </button>
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-20 left-0 right-0 flex justify-center gap-4 z-20 pb-4">
        <button onClick={() => handleSwipe('left')} className="w-16 h-16 bg-white dark:bg-zinc-900 shadow-xl rounded-2xl flex items-center justify-center text-rose-500 border-b-4 border-zinc-100 dark:border-zinc-800 active:translate-y-1 transition-all"><X size={32} /></button>
        <button className="w-14 h-14 bg-white dark:bg-zinc-900 shadow-xl rounded-2xl flex items-center justify-center text-amber-500 border-b-4 border-zinc-100 dark:border-zinc-800 active:translate-y-1 transition-all"><Flame size={28} /></button>
        <button onClick={() => handleSwipe('right')} className="w-16 h-16 bg-rose-500 shadow-xl rounded-2xl flex items-center justify-center text-white border-b-4 border-rose-600 active:translate-y-1 transition-all"><Heart size={32} fill="white" /></button>
      </div>
    </div>
  );

  const renderStories = () => (
    <div className="h-full w-full bg-black relative overflow-hidden">
       {/* Full-screen Vertical Feed Mock */}
       <div className="h-full w-full relative">
          <img src={MOCK_USERS[0].highlights?.[0]} className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
          
          <div className="absolute top-12 left-6 right-6 flex justify-between items-center text-white">
             <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full border-2 border-rose-500 p-0.5">
                   <img src={MOCK_USERS[0].photos[0]} className="w-full h-full rounded-full object-cover" />
                </div>
                <div>
                   <h4 className="font-bold text-sm">{MOCK_USERS[0].name}</h4>
                   <p className="text-[10px] opacity-70">Just now • Paris</p>
                </div>
             </div>
             <button className="p-2"><MoreVertical size={20}/></button>
          </div>

          <div className="absolute right-4 bottom-32 flex flex-col gap-6 items-center text-white">
             <button className="flex flex-col items-center gap-1 group">
                <div className="p-3 bg-white/10 backdrop-blur-lg rounded-full group-active:scale-90 transition-transform">
                   <Heart size={28} className="text-rose-500 fill-rose-500" />
                </div>
                <span className="text-xs font-bold">4.2k</span>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <div className="p-3 bg-white/10 backdrop-blur-lg rounded-full group-active:scale-90 transition-transform">
                   <MessageCircle size={28} />
                </div>
                <span className="text-xs font-bold">128</span>
             </button>
             <button className="flex flex-col items-center gap-1 group">
                <div className="p-3 bg-white/10 backdrop-blur-lg rounded-full group-active:scale-90 transition-transform">
                   <Share2 size={28} />
                </div>
                <span className="text-xs font-bold">Share</span>
             </button>
          </div>

          <div className="absolute bottom-24 left-6 right-20 text-white">
             <h3 className="text-lg font-bold">Morning vibes in the city ☕️✨</h3>
             <p className="text-sm opacity-80 mt-1 line-clamp-2">Exploring the hidden gems of the 7th arrondissement. Who's joined me for a croissant?</p>
             <div className="flex items-center gap-2 mt-4">
                <Music size={14} className="animate-spin-slow" />
                <span className="text-xs font-medium">Lofi Girl • Midnight in Paris</span>
             </div>
          </div>
       </div>
    </div>
  );

  const renderAiCoach = () => (
    <div className="h-full w-full bg-zinc-50 dark:bg-zinc-950 flex flex-col">
       <div className="px-6 pt-12 pb-6 flex items-center gap-3 border-b dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <div className="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 dark:shadow-none">
             <Bot size={28} />
          </div>
          <div>
             <h2 className="text-xl font-black dark:text-white">Dating Wingman</h2>
             <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Powered by Gemini AI</p>
          </div>
       </div>

       <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
          {aiCoachChat.map((msg, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              key={i} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-4 rounded-3xl ${
                msg.role === 'user' 
                  ? 'bg-zinc-900 text-white rounded-tr-none' 
                  : 'bg-white dark:bg-zinc-900 dark:text-zinc-200 rounded-tl-none shadow-sm border dark:border-zinc-800'
              }`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          ))}
          {isAiLoading && (
            <div className="flex justify-start">
               <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl rounded-tl-none shadow-sm flex gap-1">
                  <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce [animation-delay:0.4s]" />
               </div>
            </div>
          )}
       </div>

       <div className="p-6 pb-24">
          <div className="relative">
             <input 
               type="text" 
               value={aiCoachInput}
               onChange={(e) => setAiCoachInput(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && handleWingmanSubmit()}
               placeholder="Ask for dating advice..." 
               className="w-full p-5 bg-white dark:bg-zinc-900 dark:text-white rounded-3xl shadow-xl shadow-zinc-100 dark:shadow-none pr-14 focus:ring-2 focus:ring-indigo-500 outline-none border dark:border-zinc-800"
             />
             <button 
                onClick={handleWingmanSubmit}
                className="absolute right-2 top-2 w-11 h-11 bg-indigo-500 text-white rounded-2xl flex items-center justify-center active:scale-95 transition-transform"
              >
                <Send size={20} />
             </button>
          </div>
       </div>
    </div>
  );

  const renderProfile = () => (
    <div className="h-full overflow-y-auto pb-24 dark:bg-zinc-950 no-scrollbar">
      <div className="relative pt-12 px-6 flex flex-col items-center">
        <div className="relative">
          <div className="w-32 h-32 rounded-[2.5rem] border-4 border-rose-500 p-1.5 shadow-2xl overflow-hidden rotate-3">
            <img 
              src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop" 
              className="w-full h-full rounded-[2rem] object-cover -rotate-3" 
              alt="Me" 
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-blue-500 text-white p-1.5 rounded-full border-4 border-white dark:border-zinc-950">
             <UserCheck size={16} />
          </div>
        </div>
        <h3 className="mt-6 text-3xl font-black dark:text-white tracking-tighter">Alex, 25</h3>
        <p className="text-sm font-bold text-rose-500 uppercase tracking-widest mt-1">Founding Member</p>
      </div>

      <div className="mt-10 px-6 space-y-6">
        {/* Statistics Grid */}
        <div className="grid grid-cols-3 gap-3">
           <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl text-center border dark:border-zinc-800">
              <p className="text-xl font-black dark:text-white">84</p>
              <p className="text-[10px] font-bold text-zinc-400 uppercase">Matches</p>
           </div>
           <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl text-center border dark:border-zinc-800">
              <p className="text-xl font-black text-rose-500">Gold</p>
              <p className="text-[10px] font-bold text-zinc-400 uppercase">Status</p>
           </div>
           <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl text-center border dark:border-zinc-800">
              <p className="text-xl font-black dark:text-white">92%</p>
              <p className="text-[10px] font-bold text-zinc-400 uppercase">Bio Score</p>
           </div>
        </div>

        {/* Safety Section */}
        <section>
          <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest px-2 mb-3">Trust & Safety</h4>
          <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border dark:border-zinc-800 shadow-sm">
             <button className="w-full p-4 flex items-center justify-between border-b dark:border-zinc-800">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-500 rounded-xl"><Shield size={20}/></div>
                   <span className="font-bold dark:text-white">Safety Center</span>
                </div>
                <ChevronRight size={18} className="text-zinc-300"/>
             </button>
             <button onClick={() => setIsIncognito(!isIncognito)} className="w-full p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-purple-50 dark:bg-purple-900/30 text-purple-500 rounded-xl"><EyeOff size={20}/></div>
                   <span className="font-bold dark:text-white">Incognito Browsing</span>
                </div>
                <div className={`w-10 h-6 rounded-full flex items-center px-1 transition-colors ${isIncognito ? 'bg-purple-500' : 'bg-zinc-200 dark:bg-zinc-800'}`}>
                   <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isIncognito ? 'translate-x-4' : ''}`} />
                </div>
             </button>
          </div>
        </section>

        {/* Account Settings */}
        <section>
          <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest px-2 mb-3">Preference</h4>
          <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border dark:border-zinc-800 shadow-sm">
             <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="w-full p-4 flex items-center justify-between border-b dark:border-zinc-800">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-amber-50 dark:bg-amber-900/30 text-amber-500 rounded-xl">{theme === 'light' ? <Sun size={20}/> : <Moon size={20}/>}</div>
                   <span className="font-bold dark:text-white">Theme Mode</span>
                </div>
                <span className="text-xs font-black uppercase text-rose-500">{theme}</span>
             </button>
             <button className="w-full p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 rounded-xl"><Languages size={20}/></div>
                   <span className="font-bold dark:text-white">Language</span>
                </div>
                <span className="text-xs font-black uppercase text-zinc-400">EN</span>
             </button>
          </div>
        </section>
        
        <button className="w-full py-5 bg-zinc-100 dark:bg-zinc-900 text-rose-500 font-black rounded-3xl flex items-center justify-center gap-2 mb-10">
           <LogOut size={20}/> Sign Out
        </button>
      </div>
    </div>
  );

  const renderMessages = () => (
    <div className="h-full bg-white dark:bg-zinc-950 flex flex-col">
       <div className="px-6 pt-12 pb-6 flex justify-between items-center bg-white/80 dark:bg-zinc-950/80 backdrop-blur-lg">
          <h2 className="text-3xl font-black dark:text-white tracking-tighter">Messages</h2>
          <button className="p-3 bg-zinc-100 dark:bg-zinc-900 rounded-2xl"><Search size={20} className="dark:text-white"/></button>
       </div>

       <div className="flex-1 overflow-y-auto px-6 space-y-2 no-scrollbar">
          <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Your Soulmates</h4>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-6">
             {MOCK_MATCHES.map(m => (
               <div key={m.id} className="flex-shrink-0 flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-[1.5rem] border-2 border-rose-500 p-0.5">
                     <img src={m.photos[0]} className="w-full h-full rounded-[1.2rem] object-cover" />
                  </div>
                  <span className="text-[10px] font-bold dark:text-white">{m.name}</span>
               </div>
             ))}
          </div>

          <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-2">Conversations</h4>
          {MOCK_CHATS.map(chat => (
            <motion.div 
              key={chat.id}
              onClick={() => { setSelectedUser(chat.user); setRoute(AppRoute.CHAT_DETAIL); }}
              className="flex items-center gap-4 py-4 active:scale-98 transition-transform cursor-pointer border-b dark:border-zinc-900"
            >
              <div className="relative">
                 <img src={chat.user.photos[0]} className="w-14 h-14 rounded-2xl object-cover shadow-lg" />
                 {chat.user.isOnline && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-zinc-950 rounded-full" />}
              </div>
              <div className="flex-1 min-w-0">
                 <div className="flex justify-between items-baseline">
                    <h4 className="font-black dark:text-white truncate">{chat.user.name}</h4>
                    <span className="text-[10px] text-zinc-400">{chat.timestamp}</span>
                 </div>
                 <p className="text-sm text-zinc-500 truncate mt-0.5">{chat.lastMessage}</p>
              </div>
              {chat.unreadCount > 0 && <div className="w-5 h-5 bg-rose-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">{chat.unreadCount}</div>}
            </motion.div>
          ))}
       </div>
    </div>
  );

  const renderContent = () => {
    switch (route) {
      case AppRoute.DISCOVER: return renderDiscover();
      case AppRoute.STORIES: return renderStories();
      case AppRoute.AI_COACH: return renderAiCoach();
      case AppRoute.MESSAGES: return renderMessages();
      case AppRoute.PROFILE: return renderProfile();
      default: return renderDiscover();
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-gray-50 dark:bg-zinc-950 font-sans selection:bg-rose-200">
      <main className="flex-1 relative overflow-hidden">
        {renderContent()}
        {/* Modal-style routes would go here */}
      </main>
      
      {![AppRoute.CHAT_DETAIL].includes(route) && (
        <Navigation currentRoute={route} setRoute={setRoute} t={t} />
      )}
    </div>
  );
};

export default App;
