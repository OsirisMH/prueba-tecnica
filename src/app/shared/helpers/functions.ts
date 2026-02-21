export function getAbbreviation(str: string = '') {
  const text = str.trim();
  if (!text) return '';

  const words = text.split(/\s+/);

  if (words.length === 1) {
    return words[0][0].toUpperCase();
  }

  const first = words[0][0];
  const last = words[words.length - 1][0];

  return (first + last).toUpperCase();
}
