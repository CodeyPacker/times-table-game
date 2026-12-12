export function question(tables, previous, random = Math.random) {
  // Each question is one chosen table times a number from 1 to 12.
  // Skip the previous question so the same card never shows twice in a row.
  const pairs = tables.flatMap(a => Array.from({ length: 12 }, (_, i) => ({ a, b: i + 1 })));
  const choices = previous ? pairs.filter(p => p.a !== previous.a || p.b !== previous.b) : pairs;
  return choices[Math.floor(random() * choices.length)];
}
export function swipeDirection(x, y, mode) {
  if (mode === 'duo' && y < -85 && Math.abs(y) > Math.abs(x)) return 'tie';
  if (Math.abs(x) > 85 && Math.abs(x) > Math.abs(y)) return x < 0 ? 'left' : 'right';
  return null;
}
export function remainingSeconds(deadline, now = Date.now()) {
  return deadline === null ? null : Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function knowledgeQuestions(min, max, randomized = false, random = Math.random) {
  const questions = [];
  for (let a = min; a <= max; a++) {
    for (let b = a; b <= max; b++) questions.push({ a, b });
  }
  if (randomized) {
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
  }
  return questions;
}
