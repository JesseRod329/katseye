'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Member } from '@/data/members';

interface MemberModalProps {
  member: Member | null;
  onClose: () => void;
}

export default function MemberModal({ member, onClose }: MemberModalProps) {
  if (!member) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          style={{
            background: `radial-gradient(circle at center, ${member.color}20 0%, rgba(0,0,0,0.9) 70%)`,
          }}
        />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          exit={{ scale: 0.8, opacity: 0, rotateY: 15 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="relative max-w-lg w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Decorative corners */}
          <div
            className="absolute -top-3 -left-3 w-8 h-8 border-t-4 border-l-4"
            style={{ borderColor: member.color }}
          />
          <div
            className="absolute -top-3 -right-3 w-8 h-8 border-t-4 border-r-4"
            style={{ borderColor: member.color }}
          />
          <div
            className="absolute -bottom-3 -left-3 w-8 h-8 border-b-4 border-l-4"
            style={{ borderColor: member.color }}
          />
          <div
            className="absolute -bottom-3 -right-3 w-8 h-8 border-b-4 border-r-4"
            style={{ borderColor: member.color }}
          />

          {/* Card content */}
          <div
            className={`relative overflow-hidden ${member.glowClass}`}
            style={{
              background: 'linear-gradient(135deg, rgba(15,12,41,0.95), rgba(48,43,99,0.95))',
              borderRadius: '0',
              border: `3px solid ${member.color}`,
            }}
          >
            {/* Holographic overlay */}
            <div className="absolute inset-0 holographic opacity-30" />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center
                         bg-black/50 hover:bg-black/70 transition-colors"
              style={{
                border: `2px solid ${member.color}`,
                color: member.color,
              }}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Content */}
            <div className="relative p-6">
              {/* Name header */}
              <div className="text-center mb-4">
                <motion.h2
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl mb-1"
                  style={{
                    fontFamily: "'Bungee', cursive",
                    color: member.color,
                    textShadow: `0 0 20px ${member.color}, 0 0 40px ${member.color}`,
                    WebkitTextStroke: '1px white',
                  }}
                >
                  {member.name.toUpperCase()}
                </motion.h2>
                <motion.p
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-white/80"
                  style={{ fontFamily: "'Passion One', sans-serif" }}
                >
                  {member.emoji} {member.position} {member.emoji}
                </motion.p>
              </div>

              {/* Stats grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-2 gap-4 mb-6"
              >
                <div className="bg-black/40 p-3 border border-white/20">
                  <p className="text-xs text-white/50 uppercase tracking-wider">Full Name</p>
                  <p className="text-white text-sm">{member.fullName}</p>
                </div>
                <div className="bg-black/40 p-3 border border-white/20">
                  <p className="text-xs text-white/50 uppercase tracking-wider">Birthday</p>
                  <p className="text-white text-sm">{member.birthday}</p>
                </div>
                <div className="bg-black/40 p-3 border border-white/20">
                  <p className="text-xs text-white/50 uppercase tracking-wider">Nationality</p>
                  <p className="text-white text-sm">{member.nationality}</p>
                </div>
                <div className="bg-black/40 p-3 border border-white/20">
                  <p className="text-xs text-white/50 uppercase tracking-wider">Height</p>
                  <p className="text-white text-sm">{member.height}</p>
                </div>
              </motion.div>

              {/* Fun Facts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3
                  className="text-2xl mb-3"
                  style={{
                    fontFamily: "'Passion One', sans-serif",
                    color: member.color,
                  }}
                >
                  FUN FACTS
                </h3>
                <ul className="space-y-2">
                  {member.facts.map((fact, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-start gap-2 text-white/90"
                    >
                      <span style={{ color: member.color }}>★</span>
                      <span>{fact}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Decorative stars */}
              <div className="absolute top-2 left-2 opacity-50">
                <svg className="w-6 h-6 sparkle" viewBox="0 0 24 24" fill={member.color}>
                  <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.5L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z" />
                </svg>
              </div>
              <div className="absolute bottom-2 right-20 opacity-50">
                <svg className="w-4 h-4 sparkle" style={{ animationDelay: '0.5s' }} viewBox="0 0 24 24" fill={member.color}>
                  <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.5L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
