// board.js — the letter rack: weighted draws, 2-3 vowels guaranteed, refill after each word.
const BAG = 'aaaaaaeeeeeeeeiiiiiooooouuunnnnnrrrrrtttttllllssssddddgggbbccmmppffhhvvwwyykjxqz';
const CONSONANTS = 'nnnnnrrrrrtttttllllssssddddgggbbccmmppffhhvvwwyykjxqz';
export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function drawLetter(rng) { return BAG[Math.floor(rng() * BAG.length)]; }
export function freshRack(rng, size = 7) {
  const rack = [];
  for (let i = 0; i < size; i++) rack.push(drawLetter(rng));
  return balanceVowels(rack, rng);
}
// Keep 2-3 vowels in the rack so a word is almost always buildable, never all vowels.
export function balanceVowels(rack, rng) {
  const vowels = 'aeiou';
  let count = rack.filter(c => vowels.includes(c)).length;
  for (let i = 0; count < 2 && i < rack.length; i++) {
    if (!vowels.includes(rack[i])) { rack[i] = vowels[Math.floor(rng() * vowels.length)]; count++; }
  }
  for (let i = rack.length - 1; count > 3 && i >= 0; i--) {
    if (vowels.includes(rack[i])) { rack[i] = CONSONANTS[Math.floor(rng() * CONSONANTS.length)]; count--; }
  }
  return rack;
}
// Replace the used rack slots with fresh letters so the rack keeps evolving.
export function refillRack(rack, usedSlots, rng) {
  const next = rack.slice();
  for (const slot of usedSlots) next[slot] = drawLetter(rng);
  return balanceVowels(next, rng);
}
export function shuffleRack(rack, rng) {
  const next = rack.slice();
  for (let i = next.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}
