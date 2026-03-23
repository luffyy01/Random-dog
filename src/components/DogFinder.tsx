"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Dog } from 'lucide-react';

export default function DogFinder() {
  const [dogUrl, setDogUrl] = useState<string>('');
  const [breed, setBreed] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchDog = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://dog.ceo/api/breeds/image/random');
      const data = await res.json();
      if (data.status === 'success') {
        const url = data.message;
        setDogUrl(url);
        
        // Parse breed
        const urlParts = url.split('/');
        const breedIndex = urlParts.indexOf('breeds');
        if (breedIndex !== -1 && urlParts[breedIndex + 1]) {
           const breedPart = urlParts[breedIndex + 1];
           const formatted = breedPart.split('-').reverse().join(' ');
           setBreed(formatted);
        } else {
           setBreed('Unknown Breed');
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyUrl = async () => {
    if (!dogUrl) return;
    try {
      await navigator.clipboard.writeText(dogUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Clipboard failed");
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="w-full min-h-[300px] flex justify-center items-center bg-black/20 rounded-2xl border border-white/10 p-4 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {!dogUrl ? (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-white/50 text-lg flex items-center gap-2"
            >
              <Dog size={24} /> Click the button to fetch a random dog!
            </motion.div>
          ) : (
            <motion.div
              key={dogUrl}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 20 }}
              className="flex flex-col items-center gap-4 w-full"
            >
              <div className="relative w-full max-w-sm aspect-square overflow-hidden rounded-xl shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={dogUrl} alt={breed} className="object-cover w-full h-full" />
              </div>
              <div className="flex items-center gap-3 bg-white/5 px-6 py-2 rounded-full border border-white/10">
                <span className="text-xl capitalize font-medium text-blue-200">
                  {breed}
                </span>
                <button
                  onClick={copyUrl}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
                  title="Copy Image URL"
                >
                  {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={fetchDog}
        disabled={loading}
        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl font-semibold text-white shadow-xl shadow-blue-500/20 disabled:opacity-50 transition-all flex items-center gap-2 cursor-pointer"
      >
        {loading ? (
          <motion.div
             animate={{ rotate: 360 }}
             transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          >
             <Dog size={20} />
          </motion.div>
        ) : (
          <Dog size={20} />
        )}
        {loading ? 'Fetching...' : 'Get Dog'}
      </motion.button>
    </div>
  );
}
