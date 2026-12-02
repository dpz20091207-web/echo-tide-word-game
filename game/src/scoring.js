// scoring.js — letter values, word score, echo multiplier and end-of-round grades.
export const LETTER_VALUE = {a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10};
export function letterValue(ch) { return LETTER_VALUE[String(ch).toLowerCase()] || 1; }
export function lengthBonus(len) { return len >= 7 ? 4 : len === 6 ? 3 : len === 5 ? 2.2 : len === 4 ? 1.5 : 1; }
// Score one accepted word. goldenIndex is the tray position of the golden tile, or -1.
// echoHit means the word starts with the previous word's last letter: double, and the chain grows.
export function scoreWord(word, goldenIndex, echoHit, combo) {
  let base = 0;
  for (let i = 0; i < word.length; i++) base += letterValue(word[i]) * (i === goldenIndex ? 3 : 1);
  const mult = lengthBonus(word.length) * (echoHit ? 2 : 1) * (1 + Math.min(combo, 6) * 0.15);
  return Math.round(base * mult * 2);
}
export function gradeFor(score) {
  if (score >= 1400) return { grade: 'S', label: 'Tidecaller!' };
  if (score >= 1050) return { grade: 'A', label: 'Reef Master' };
  if (score >= 750) return { grade: 'B', label: 'Strong Current' };
  if (score >= 450) return { grade: 'C', label: 'Gentle Swell' };
  return { grade: 'D', label: 'Calm Water — ride again' };
}
