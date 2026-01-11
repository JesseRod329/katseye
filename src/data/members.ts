export interface Member {
  id: string;
  name: string;
  fullName: string;
  position: string;
  birthday: string;
  nationality: string;
  color: string;
  colorVar: string;
  glowClass: string;
  height: string;
  facts: string[];
  emoji: string;
  image: string;
  youtubeUrl: string;
}

export const members: Member[] = [
  {
    id: 'sophia',
    name: 'Sophia',
    fullName: 'Sophia Elizabeth Guevara Laforteza',
    position: 'Leader',
    birthday: 'December 31, 2002',
    nationality: 'Filipino-American',
    color: '#8B5CF6',
    colorVar: '--sophia-purple',
    glowClass: 'glow-sophia',
    height: "5'6\" (167 cm)",
    facts: [
      'Born in the Philippines, raised in California',
      'Natural leader with incredible stage presence',
      'Known for her powerful vocals and choreography',
      'Fan favorite for her warm personality',
    ],
    emoji: '💜',
    image: '/images/sophia.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=8yC88gCbK8Y',
  },
  {
    id: 'manon',
    name: 'Manon',
    fullName: 'Meret Manon Sarpong Bannerman',
    position: 'Visual',
    birthday: 'June 26, 2002',
    nationality: 'Swiss',
    color: '#FBBF24',
    colorVar: '--manon-yellow',
    glowClass: 'glow-manon',
    height: "5'5\" (166 cm)",
    facts: [
      'From Switzerland with Ghanaian heritage',
      'The groups official Visual',
      'Multilingual - speaks German, French, and English',
      'Known for her striking model-like features',
    ],
    emoji: '💛',
    image: '/images/manon.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=QXjkPCLbWQw',
  },
  {
    id: 'daniela',
    name: 'Daniela',
    fullName: 'Daniela Andrea Avanzini Llorente',
    position: 'Main Dancer',
    birthday: 'July 1, 2004',
    nationality: 'American',
    color: '#38BDF8',
    colorVar: '--daniela-blue',
    glowClass: 'glow-daniela',
    height: "5'5\" (165 cm)",
    facts: [
      'Venezuelan-American from Florida',
      'Main Dancer with incredible technique',
      'Trained in multiple dance styles since childhood',
      'Known for her sharp and powerful moves',
    ],
    emoji: '💙',
    image: '/images/daniela.jpeg',
    youtubeUrl: 'https://www.youtube.com/watch?v=G5u-AxGpMqo',
  },
  {
    id: 'lara',
    name: 'Lara',
    fullName: 'Lara Rajagopalan',
    position: 'Main Vocalist',
    birthday: 'November 3, 2005',
    nationality: 'American',
    color: '#22C55E',
    colorVar: '--lara-green',
    glowClass: 'glow-lara',
    height: "5'6\" (167 cm)",
    facts: [
      'Indian-American from California',
      'Main Vocalist with stunning range',
      'Can hit incredible high notes effortlessly',
      'Also plays piano and writes music',
    ],
    emoji: '💚',
    image: '/images/lara.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=XPQHvJxGKZw',
  },
  {
    id: 'megan',
    name: 'Megan',
    fullName: 'Megan Meiyok Skiendiel',
    position: 'All-Rounder',
    birthday: 'February 10, 2006',
    nationality: 'American (Hawaii)',
    color: '#FB923C',
    colorVar: '--megan-peach',
    glowClass: 'glow-megan',
    height: "5'6.5\" (169 cm)",
    facts: [
      'From Hawaii with Filipino and German heritage',
      'The groups All-Rounder - excels at everything',
      'Known for her bubbly personality',
      'Brings island vibes to every performance',
    ],
    emoji: '🧡',
    image: '/images/megan.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=JymxYWkMXjE',
  },
  {
    id: 'yoonchae',
    name: 'Yoonchae',
    fullName: 'Jeung Yoon-chae (정윤채)',
    position: 'Maknae',
    birthday: 'December 6, 2007',
    nationality: 'Korean',
    color: '#EC4899',
    colorVar: '--yoonchae-pink',
    glowClass: 'glow-yoonchae',
    height: "5'7\" (170 cm)",
    facts: [
      'The youngest member (Maknae) from South Korea',
      'Brings authentic K-pop training and style',
      'Known for her adorable personality',
      'Fan favorite for her expressive performances',
    ],
    emoji: '💗',
    image: '/images/yoonchae.jpg',
    youtubeUrl: 'https://www.youtube.com/watch?v=n-QHQMKvL-0',
  },
];
