
import React, { useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ShieldCheck, MapPin, Sparkles, ChevronLeft, ChevronRight, Mic } from 'lucide-react';
import { UserProfile } from '../types';

interface DiscoveryCardProps {
  user: UserProfile;
  onSwipe: (direction: 'left' | 'right') => void;
}

const DiscoveryCard: React.FC<DiscoveryCardProps> = ({ user, onSwipe }) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -150, 0, 150, 200], [0, 1, 1, 1, 0]);
  
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-50, -150], [0, 1]);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x > 120) onSwipe('right');
    else if (info.offset.x < -120) onSwipe('left');
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photoIndex < user.photos.length - 1) setPhotoIndex(p => p + 1);
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (photoIndex > 0) setPhotoIndex(p => p - 1);
  };

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center py-10"
    >
      <div className="relative w-full h-[75vh] max-w-sm rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] bg-white dark:bg-zinc-900 border-4 border-white dark:border-zinc-800">
        <img
          src={user.photos[photoIndex]}
          alt={user.name}
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-all duration-500"
        />
        
        {/* Photo Progress Indicators */}
        <div className="absolute top-4 left-6 right-6 flex gap-1 z-30">
           {user.photos.map((_, i) => (
             <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i === photoIndex ? 'bg-white shadow-lg' : 'bg-white/30'}`} />
           ))}
        </div>

        {/* Navigation Overlays */}
        <div className="absolute inset-y-0 left-0 w-1/2 z-20" onClick={prevPhoto} />
        <div className="absolute inset-y-0 right-0 w-1/2 z-20" onClick={nextPhoto} />

        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 select-none pointer-events-none" />

        {/* Swipe Indicators */}
        <motion.div style={{ opacity: likeOpacity }} className="absolute top-20 left-10 border-4 border-emerald-500 rounded-2xl px-6 py-2 rotate-[-20deg] bg-emerald-500/10 backdrop-blur-sm select-none pointer-events-none z-30">
          <span className="text-emerald-500 text-3xl font-black tracking-widest uppercase">Love</span>
        </motion.div>
        <motion.div style={{ opacity: nopeOpacity }} className="absolute top-20 right-10 border-4 border-rose-500 rounded-2xl px-6 py-2 rotate-[20deg] bg-rose-500/10 backdrop-blur-sm select-none pointer-events-none z-30">
          <span className="text-rose-500 text-3xl font-black tracking-widest uppercase">Nope</span>
        </motion.div>

        {/* User Info Card */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white space-y-3 pointer-events-none z-20">
          <div className="flex items-center gap-2">
            <h2 className="text-4xl font-black tracking-tighter">{user.name}, {user.age}</h2>
            {user.verified && <ShieldCheck className="text-blue-400 fill-blue-400/20" size={24} />}
          </div>
          
          <div className="flex items-center gap-4 text-xs font-bold opacity-90">
             <div className="flex items-center gap-1 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full">
                <MapPin size={14} className="text-rose-400" />
                <span>{user.distance} km away</span>
             </div>
             {user.isOnline && (
               <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]" />
                  <span className="uppercase tracking-widest">Active</span>
               </div>
             )}
          </div>

          <p className="text-sm font-medium leading-relaxed opacity-90 line-clamp-3 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
             {user.bio}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {user.interests.slice(0, 3).map((interest) => (
              <span key={interest} className="px-4 py-2 bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                {interest}
              </span>
            ))}
            {user.interests.length > 3 && (
               <span className="px-3 py-2 bg-rose-500/20 backdrop-blur-xl border border-rose-500/30 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                 +{user.interests.length - 3} More
               </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DiscoveryCard;
