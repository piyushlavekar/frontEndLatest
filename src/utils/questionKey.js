export const slug = (s) =>
  String(s || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const buildKey = ({ topic, pattern, difficulty, name }) =>
  [topic, pattern, difficulty, name].map(slug).join('|');

export const flattenCatalog = (catalog) => {
  const out = [];
  const topics = catalog?.topics || [];
  for (const t of topics) {
    const topicName = t.topic?.name || t.name;
    const patterns = t.topic?.patterns || t.patterns || [];
    for (const p of patterns) {
      const patternName = p.pattern?.name || p.name;
      const qs = p.pattern?.questions || p.questions || {};
      for (const diff of ['easy', 'medium', 'hard']) {
        const arr = qs[diff] || [];
        for (const entry of arr) {
          const q = entry.question || entry;
          out.push({
            topic: topicName,
            pattern: patternName,
            difficulty: diff,
            name: q.name,
            link: q.link || '',
            questionKey: buildKey({
              topic: topicName,
              pattern: patternName,
              difficulty: diff,
              name: q.name,
            }),
          });
        }
      }
    }
  }
  return out;
};
