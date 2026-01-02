import { Theme } from './types';

// Placeholder images for theme UI (using picsum as requested, seeded for consistency)
const THUMB_ASTRONAUT = "https://picsum.photos/seed/astro1/400/300";
const THUMB_MEDIEVAL_WARRIOR = "https://picsum.photos/seed/warrior1/400/300";
const THUMB_MEDIEVAL_GALA = "https://picsum.photos/seed/gala1/400/300";
const THUMB_HUNTER = "https://picsum.photos/seed/hunter1/400/300";

export const THEMES: Theme[] = [
  {
    id: 'astronaut',
    title: 'Space Explorers',
    description: 'Astronauts inside the International Space Station.',
    thumbnail: THUMB_ASTRONAUT,
    color: 'from-blue-600 to-cyan-500',
    prompt: "Transform the people in this image into a group of realistic astronauts floating inside the International Space Station. They should be wearing high-tech white space suits with detailed patches. Capture a full-body wide shot showing everyone completely from head to boots. The background is the interior of a space station with Earth visible through a window. The image must be 8k resolution, super realistic, with highly defined skin textures and cinematic lighting. Keep facial features recognizable."
  },
  {
    id: 'warrior',
    title: 'Medieval Warriors',
    description: 'Fierce warriors on a muddy battlefield.',
    thumbnail: THUMB_MEDIEVAL_WARRIOR,
    color: 'from-red-700 to-orange-600',
    prompt: "Transform the people in this image into fierce medieval warriors. They are wearing battle-worn plate armor and holding swords or shields. Capture a full-body wide shot showing everyone completely from head to toe, standing on a foggy, muddy battlefield. The style is gritty and hyper-realistic. 8k resolution, incredibly detailed metal textures, dirt, and realistic skin pores. Dramatic, moody lighting."
  },
  {
    id: 'gala',
    title: 'Medieval Royal Gala',
    description: 'Nobility in elegant velvet and silk.',
    thumbnail: THUMB_MEDIEVAL_GALA,
    color: 'from-purple-700 to-pink-600',
    prompt: "Transform the people in this image into medieval nobility attending a royal gala. They are wearing luxurious, detailed velvet and silk robes with gold embroidery and jewelry. Capture a full-body wide shot showing everyone's elegant attire completely from head to shoes. The background is a grand stone castle hall lit by warm candlelight. 8k resolution, super realistic, soft but detailed lighting, emphasizing rich fabric textures and realistic skin."
  },
  {
    id: 'hunter',
    title: 'Fantasy Hunters',
    description: 'Rangers with bows in a dense ancient forest.',
    thumbnail: THUMB_HUNTER,
    color: 'from-green-700 to-emerald-600',
    prompt: "Transform the people in this image into medieval fantasy hunters or rangers. They are wearing detailed leather armor, cloaks, and carrying bows and arrows. Capture a full-body wide shot showing everyone completely from head to toe. The background is a dense, ancient forest with dappled sunlight filtering through trees. 8k resolution, hyper-realistic, sharp focus, extremely detailed leather textures and skin."
  }
];