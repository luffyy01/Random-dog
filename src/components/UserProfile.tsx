"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Globe, Calendar, Phone } from 'lucide-react';

export default function UserProfile() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://randomuser.me/api/');
      const data = await res.json();
      setUser(data.results[0]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="w-full min-h-[350px] flex justify-center items-center bg-black/20 rounded-2xl border border-white/10 p-6">
        <AnimatePresence mode="wait">
          {!user ? (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-white/50 text-lg flex items-center gap-2"
            >
              <User size={24} /> Discover a random person!
            </motion.div>
          ) : (
            <motion.div
              key={user.login.uuid}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col md:flex-row items-center gap-8 w-full max-w-2xl px-4"
            >
              <motion.div 
                initial={{ rotate: -10, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring' }}
                className="relative"
              >
                <div className="absolute inset-0 bg-pink-500 rounded-full blur-xl opacity-40 animate-pulse" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={user.picture.large} 
                  alt="Avatar" 
                  className="w-32 h-32 rounded-full border-4 border-pink-500 relative z-10 shadow-2xl object-cover"
                />
              </motion.div>
              
              <div className="flex-1 space-y-5 w-full">
                <h3 className="text-3xl font-bold text-white text-center md:text-left">
                  {user.name.first} {user.name.last}
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/5 p-5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-3 text-white/80">
                    <Mail size={18} className="text-pink-400 shrink-0" />
                    <span className="truncate text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Globe size={18} className="text-pink-400 shrink-0" />
                    <span className="text-sm">{user.location.country}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Calendar size={18} className="text-pink-400 shrink-0" />
                    <span className="text-sm">Age: {user.dob.age}</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80">
                    <Phone size={18} className="text-pink-400 shrink-0" />
                    <span className="text-sm truncate">{user.phone}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={fetchUser}
        disabled={loading}
        className="px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl font-semibold text-white shadow-xl shadow-pink-500/20 disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer"
      >
        <User size={20} />
        {loading ? 'Finding...' : 'Get User'}
      </motion.button>
    </div>
  );
}
