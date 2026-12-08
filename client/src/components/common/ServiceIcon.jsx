import {
  Clapperboard,
  Film,
  Image,
  Layers,
  Megaphone,
  Palette,
  Play,
  Scissors,
  Share2,
  Sparkles,
  Target,
  Type,
} from 'lucide-react';

const ICON_MAP = {
  Megaphone,
  Image,
  Layers,
  Share2,
  Target,
  Film,
  Sparkles,
  Clapperboard,
  Scissors,
  Palette,
  Play,
  Type,
};

export function ServiceIcon({ name, size = 22, className = '' }) {
  const IconComponent = ICON_MAP[name] || Sparkles;
  return <IconComponent size={size} className={className} aria-hidden="true" />;
}
