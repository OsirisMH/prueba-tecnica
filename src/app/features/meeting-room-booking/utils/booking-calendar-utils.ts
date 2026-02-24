import { EventColor } from 'calendar-utils';

export const colors: Record<string, EventColor> = {
  electricBlue: { primary: '#2563EB', secondary: '#DBEAFE' },
  neonGreen: { primary: '#22C55E', secondary: '#DCFCE7' },
  sunset: { primary: '#F97316', secondary: '#FFEDD5' },
  magenta: { primary: '#D946EF', secondary: '#FAE8FF' },
  cyan: { primary: '#06B6D4', secondary: '#CFFAFE' },
  rose: { primary: '#F43F5E', secondary: '#FFE4E6' },

  violet: { primary: '#7C3AED', secondary: '#EDE9FE' },
  emerald: { primary: '#10B981', secondary: '#D1FAE5' },
  amber: { primary: '#F59E0B', secondary: '#FEF3C7' },
  sky: { primary: '#0EA5E9', secondary: '#E0F2FE' },
  lime: { primary: '#84CC16', secondary: '#ECFCCB' },
  indigo: { primary: '#4F46E5', secondary: '#E0E7FF' },
  pink: { primary: '#EC4899', secondary: '#FCE7F3' },
  slate: { primary: '#475569', secondary: '#F1F5F9' },
  teal: { primary: '#0D9488', secondary: '#CCFBF1' },
  orange: { primary: '#EA580C', secondary: '#FFEDD5' },
};

export function getRandomEventColor(): EventColor {
  const values = Object.values(colors);
  const index = Math.floor(Math.random() * values.length);
  return values[index];
}
