"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function JokeGenerator() {
  const [joke, setJoke] = useState<{setup: string, punchline: string} | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setJoke(null); // Clear to trigger animation
    try {
      const res = await fetch('https://official-joke-api.appspot.com/random_joke');
      const data = await res.json();
      setJoke({ setup: data.setup, punchline: data.punchline });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="w-full min-h-[250px] flex justify-center items-center bg-black/20 rounded-2xl border border-white/10 p-8 text-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!joke ? (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-white/50 text-lg flex items-center gap-2"
            >
              <Sparkles size={24} /> Ready for a laugh?
            </motion.div>
          ) : (
            <motion.div
              key={joke.setup}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col gap-6"
            >
              <p className="text-2xl font-light text-white/90">{joke.setup}</p>
              <motion.p 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: 'spring', damping: 12 }}
                className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"
              >
                {joke.punchline}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={fetchJoke}
        disabled={loading}
        className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl font-semibold text-white shadow-xl shadow-emerald-500/20 disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer"
      >
        <Sparkles size={20} />
        {loading ? 'Thinking...' : joke ? 'Next Joke' : 'Get Joke'}
        {joke && !loading && <ArrowRight size={18} />}
      </motion.button>
    </div>
  );
}
