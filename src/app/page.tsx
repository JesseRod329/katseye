'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SparklesCursor from '@/components/SparklesCursor';
import FloatingDecorations from '@/components/FloatingDecorations';
import Marquee from '@/components/Marquee';
import GroupPhoto from '@/components/GroupPhoto';
import MemberModal from '@/components/MemberModal';
import { Member } from '@/data/members';

export default function Home() {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Sparkles cursor trail */}
      <SparklesCursor />

      {/* Floating decorations */}
      <FloatingDecorations />

      {/* Header */}
      <header className="relative z-20 pt-8 pb-4">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="text-center"
        >
          {/* Main title */}
          <h1
            className="text-6xl md:text-8xl lg:text-9xl mb-2 relative inline-block"
            style={{ fontFamily: "'Bungee Shade', cursive" }}
          >
            <span className="iridescent-text">KATSEYE</span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl tracking-[0.3em] uppercase"
            style={{
              fontFamily: "'Passion One', sans-serif",
              background: 'linear-gradient(90deg, #FF69B4, #00BFFF, #FFD700)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            The Global Girl Group
          </motion.p>

          {/* Decorative cat eyes */}
          <motion.div
            className="flex justify-center gap-8 mt-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
          >
            <span className="text-4xl" style={{ filter: 'drop-shadow(0 0 10px #FF69B4)' }}>🐱</span>
            <span className="text-4xl sparkle" style={{ filter: 'drop-shadow(0 0 10px #FFD700)' }}>👁️</span>
            <span className="text-4xl" style={{ filter: 'drop-shadow(0 0 10px #00BFFF)' }}>🐱</span>
          </motion.div>
        </motion.div>
      </header>

      {/* Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Marquee />
      </motion.div>

      {/* Main content */}
      <section className="relative z-20 py-12 px-4">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-center mb-8"
        >
          <h2
            className="text-3xl md:text-4xl inline-block px-8 py-3 rainbow-border bg-black/50"
            style={{
              fontFamily: "'Bungee', cursive",
              color: 'white',
              textShadow: '0 0 20px #FF69B4, 0 0 40px #00BFFF',
            }}
          >
            MEET THE MEMBERS
          </h2>
        </motion.div>

        {/* Group Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <GroupPhoto onMemberClick={setSelectedMember} />
        </motion.div>
      </section>

      {/* About section */}
      <section className="relative z-20 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative p-8 holographic"
            style={{
              background: 'rgba(0,0,0,0.5)',
              border: '3px solid',
              borderImage: 'linear-gradient(45deg, #FF69B4, #00BFFF, #FFD700, #9B30FF) 1',
            }}
          >
            <h3
              className="text-3xl mb-4 text-center chrome-text"
              style={{ fontFamily: "'Bungee', cursive" }}
            >
              ABOUT KATSEYE
            </h3>
            <p className="text-white/90 text-lg leading-relaxed text-center mb-4">
              Formed through the 2023 reality competition Dream Academy, KATSEYE is a global girl group
              featuring members from the Philippines, South Korea, Switzerland, and the United States.
            </p>
            <p className="text-white/90 text-lg leading-relaxed text-center mb-4">
              Their 2025 EP <span className="text-pink-400 font-bold">Beautiful Chaos</span> debuted at
              #4 on the Billboard 200 and earned Grammy nominations for Best New Artist and Best Pop
              Duo/Group Performance!
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center p-3" style={{ background: 'rgba(255,105,180,0.2)' }}>
                <p className="text-3xl font-bold text-pink-400" style={{ fontFamily: "'Bungee', cursive" }}>6</p>
                <p className="text-white/60 text-sm uppercase">Members</p>
              </div>
              <div className="text-center p-3" style={{ background: 'rgba(0,191,255,0.2)' }}>
                <p className="text-3xl font-bold text-cyan-400" style={{ fontFamily: "'Bungee', cursive" }}>#4</p>
                <p className="text-white/60 text-sm uppercase">Billboard</p>
              </div>
              <div className="text-center p-3" style={{ background: 'rgba(255,215,0,0.2)' }}>
                <p className="text-3xl font-bold text-yellow-400" style={{ fontFamily: "'Bungee', cursive" }}>2</p>
                <p className="text-white/60 text-sm uppercase">Grammy Noms</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 py-8 border-t-4" style={{ borderColor: '#FF69B4' }}>
        <div className="text-center">
          <p
            className="text-2xl mb-2"
            style={{
              fontFamily: "'Bungee', cursive",
              background: 'linear-gradient(90deg, #FF69B4, #00BFFF, #FFD700)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            EYEKONS FOREVER
          </p>
          <p className="text-white/40 text-sm">
            Fan Site • Not affiliated with KATSEYE, HYBE, or Geffen Records
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <span className="text-2xl pulse-glow">💜</span>
            <span className="text-2xl pulse-glow" style={{ animationDelay: '0.2s' }}>💛</span>
            <span className="text-2xl pulse-glow" style={{ animationDelay: '0.4s' }}>💙</span>
            <span className="text-2xl pulse-glow" style={{ animationDelay: '0.6s' }}>💚</span>
            <span className="text-2xl pulse-glow" style={{ animationDelay: '0.8s' }}>🧡</span>
            <span className="text-2xl pulse-glow" style={{ animationDelay: '1s' }}>💗</span>
          </div>
        </div>
      </footer>

      {/* Member Modal */}
      <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
    </main>
  );
}
