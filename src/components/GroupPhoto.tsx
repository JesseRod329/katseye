'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { members, Member } from '@/data/members';

interface GroupPhotoProps {
  onMemberClick: (member: Member) => void;
}

export default function GroupPhoto({ onMemberClick }: GroupPhotoProps) {
  const [hoveredMember, setHoveredMember] = useState<string | null>(null);

  // Layout positions for each member in the group photo grid
  // Arranged like a typical group photo with different positions
  const memberPositions = [
    { id: 'sophia', gridArea: '1 / 1 / 2 / 2', zIndex: 3 },     // Top left
    { id: 'manon', gridArea: '1 / 2 / 2 / 3', zIndex: 4 },      // Top center
    { id: 'daniela', gridArea: '1 / 3 / 2 / 4', zIndex: 3 },    // Top right
    { id: 'lara', gridArea: '2 / 1 / 3 / 2', zIndex: 2 },       // Bottom left
    { id: 'megan', gridArea: '2 / 2 / 3 / 3', zIndex: 1 },      // Bottom center
    { id: 'yoonchae', gridArea: '2 / 3 / 3 / 4', zIndex: 2 },   // Bottom right
  ];

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Group photo container */}
      <div
        className="relative grid gap-2 p-4"
        style={{
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridTemplateRows: 'repeat(2, 1fr)',
        }}
      >
        {memberPositions.map((pos) => {
          const member = members.find((m) => m.id === pos.id)!;
          const isHovered = hoveredMember === member.id;

          return (
            <motion.div
              key={member.id}
              className="relative cursor-pointer group"
              style={{
                gridArea: pos.gridArea,
                zIndex: isHovered ? 10 : pos.zIndex,
              }}
              onMouseEnter={() => setHoveredMember(member.id)}
              onMouseLeave={() => setHoveredMember(null)}
              onClick={() => onMemberClick(member)}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {/* Member card */}
              <div
                className={`relative aspect-[3/4] overflow-hidden transition-all duration-300 ${isHovered ? member.glowClass : ''
                  }`}
                style={{
                  border: isHovered ? `4px solid ${member.color}` : '4px solid transparent',
                  background: `linear-gradient(135deg, ${member.color}40, ${member.color}10)`,
                }}
              >
                {/* Member photo */}
                <div className="absolute inset-0">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    style={{
                      filter: isHovered ? 'brightness(1.1)' : 'brightness(0.9)',
                      transition: 'filter 0.3s ease',
                    }}
                  />
                  {/* Gradient overlay for better text readability */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: isHovered
                        ? `linear-gradient(to top, ${member.color}80 0%, transparent 50%)`
                        : 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)',
                    }}
                  />
                </div>

                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 flex items-end justify-center pb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="px-4 py-2 text-center"
                    style={{
                      background: `linear-gradient(to top, ${member.color}CC, ${member.color}80)`,
                    }}
                  >
                    <p
                      className="text-white text-lg font-bold tracking-wider"
                      style={{ fontFamily: "'Bungee', cursive" }}
                    >
                      {member.name.toUpperCase()}
                    </p>
                    <p className="text-white/80 text-xs uppercase tracking-widest">
                      {member.position}
                    </p>
                  </div>
                </motion.div>

                {/* Corner decorations */}
                {isHovered && (
                  <>
                    <div
                      className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2"
                      style={{ borderColor: member.color }}
                    />
                    <div
                      className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2"
                      style={{ borderColor: member.color }}
                    />
                    <div
                      className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2"
                      style={{ borderColor: member.color }}
                    />
                    <div
                      className="absolute bottom-1 right-1 w-4 h-4 border-b-2 border-r-2"
                      style={{ borderColor: member.color }}
                    />
                  </>
                )}

                {/* Sparkle on hover */}
                {isHovered && (
                  <motion.div
                    className="absolute top-2 right-2"
                    initial={{ scale: 0, rotate: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <svg className="w-6 h-6 sparkle" viewBox="0 0 24 24" fill={member.color}>
                      <path d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.5L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z" />
                    </svg>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Instruction text */}
      <motion.p
        className="text-center mt-4 text-white/60 text-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{ fontFamily: "'Fredoka', sans-serif" }}
      >
        ✨ Click on a member to learn more! ✨
      </motion.p>
    </div>
  );
}
