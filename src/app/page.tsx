"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DogFinder from '@/components/DogFinder';
import JokeGenerator from '@/components/JokeGenerator';
import UserProfile from '@/components/UserProfile';
import { Activity, Dog, Sparkles, User } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dog' | 'joke' | 'user'>('dog');

  return (
    <main className="min-h-screen relative flex flex-col items-center py-16 px-4 md:px-8">
      {/* Background blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600 rounded-full blur-[100px] opacity-40 mix-blend-screen pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-pink-600 rounded-full blur-[100px] opacity-30 mix-blend-screen pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 relative z-10"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <Activity className="text-blue-400 w-10 h-10" />
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
            API Explorer
          </h1>
        </div>
        <p className="text-lg text-white/60">Discover Random Dogs, Jokes, and User Profiles</p>
      </motion.div>

      <div className="w-full max-w-4xl relative z-10 flex flex-col gap-8">
        {/* Tabs */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center gap-2 md:gap-4 p-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl mx-auto flex-wrap"
        >
          <TabButton 
            active={activeTab === 'dog'} 
            onClick={() => setActiveTab('dog')}
            icon={<Dog size={18} />}
            label="Dog Finder" 
          />
          <TabButton 
            active={activeTab === 'joke'} 
            onClick={() => setActiveTab('joke')}
            icon={<Sparkles size={18} />}
            label="Joke Generator" 
          />
          <TabButton 
            active={activeTab === 'user'} 
            onClick={() => setActiveTab('user')}
            icon={<User size={18} />}
            label="User Profile" 
          />
        </motion.div>

        {/* Content Area */}
        <div className="w-full bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-3xl p-6 md:p-10 relative overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'dog' && (
              <motion.div
                key="dog"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-semibold text-white">Dog Finder</h2>
                </div>
                <DogFinder />
              </motion.div>
            )}
            {activeTab === 'joke' && (
              <motion.div
                key="joke"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-semibold text-white">Joke Generator</h2>
                </div>
                <JokeGenerator />
              </motion.div>
            )}
            {activeTab === 'user' && (
              <motion.div
                key="user"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full"
              >
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-semibold text-white">Random User</h2>
                </div>
                <UserProfile />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`relative px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 cursor-pointer ${
        active ? 'text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
      }`}
    >
      {active && (
        <motion.div
          layoutId="active-tab"
          className="absolute inset-0 bg-blue-600/50 border border-blue-400/50 rounded-xl"
          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
        />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {label}
      </span>
    </button>
  );
}
