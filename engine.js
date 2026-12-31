(function (g) {
  const TOPICS = [
    ['pages', 'Pages', /\b(pages?|screens?|sections?)\b/i, 'Which pages do you need?', 1],
    ['features', 'Features', /\b(form|login|payments?|cart|booking|search|gallery|chat|dashboard|order\w*)\b/i, 'What must visitors be able to do on the site?', 1],
    ['content', 'Content', /\b(content|text|photos?|images?|logo|copy)\b/i, 'Who will provide the text, photos and logo, and by when?', 1],
    ['deadline', 'Deadline', /\b(deadline|by \d|before \w+|days?|weeks?|months?|january|february|march|april|june|july|august|september|october|november|december)\b/i, 'What exact date must this be live?', 1],
    ['budget', 'Budget', /(₹|\$|\brs\.?\s?\d|\b(budget|price|cost)\b)/i, 'What is your budget?', 1],
    ['design', 'Design', /\b(design|colou?rs?|theme|style|brand)\b/i, 'Can you share two websites whose style you like?', 2],
    ['hosting', 'Domain and hosting', /\b(domain|hosting|server)\b/i, 'Who provides the domain and hosting?', 3],
    ['done', 'Definition of done', /\b(done|approval|approve|accept\w*|sign.?off)\b/i, 'What must work for you to approve the project?', 2]
  ];
  const VAGUE = { modern: 'design', simple: 'features', nice: 'design', beautiful: 'design', attractive: 'design', professional: 'design', quickly: 'deadline', asap: 'deadline', soon: 'deadline', urgent: 'deadline', cheap: 'budget', affordable: 'budget', some: 'features', etc: 'features', basic: 'features' };
  const UNSURE = /\b(not sure|don'?t know|not decided|maybe|might|tbd|later|yet to)\b/i;
  const CUE = /\b(need|needs|want|wants|must|should|include|add|send|provide|deliver|build|create|no|not)\b/i;
  const sentences = t => (t.match(/[^.!?\n]+(?:\.(?=\d)[^.!?\n]*)*[.!?]?/g) || []).map(s => s.trim()).filter(s => s.length > 3);
  const topicOf = s => TOPICS.find(t => t[2].test(s));
  const question = (id) => TOPICS.find(t => t[0] === id);
  function review(text) {
    const out = [], seen = new Set();
    for (const s of sentences(text)) {
      const vague = Object.keys(VAGUE).filter(w => new RegExp('\\b' + w + '\\b', 'i').test(s));
      const t = topicOf(s);
      vague.forEach(w => {
        const q = question(VAGUE[w]);
        seen.add(q[0]);
        out.push({ label: 'Unclear', text: '"' + w + '" needs a definition', quote: s, topic: q[0], question: 'What do you mean by "' + w + '"? ' + q[3], priority: q[4] });
      });
      if (!t && !CUE.test(s)) continue;
      TOPICS.filter(x => x[2].test(s)).forEach(x => seen.add(x[0]));
      const unsure = UNSURE.test(s);
      const specific = t || !vague.length;
      if (specific) out.push({ label: unsure ? 'Unclear' : 'Confirmed', text: s, quote: s, topic: t ? t[0] : 'features', question: unsure ? 'Can you confirm this: "' + s + '"' : '', priority: 2 });
    }
    TOPICS.filter(t => !seen.has(t[0])).forEach(t => out.push({ label: 'Missing', text: t[1], quote: '', topic: t[0], question: t[3], priority: t[4] }));
    return out;
  }
  function verify(points, text) {
    return points.map(p => (p.quote && text.includes(p.quote)) || p.label === 'Missing' ? p : { ...p, label: 'Unclear', quote: '', question: p.question || 'Can you confirm: ' + p.text + '?' });
  }
  function replyUpdates(points, reply) {
    const s = sentences(reply);
    return points.map((p, i) => {
      if (p.label === 'Confirmed') return null;
      const t = question(p.topic);
      const hit = t && s.find(x => t[2].test(x) && !UNSURE.test(x));
      return hit ? { i, quote: hit } : null;
    }).filter(Boolean);
  }
  // Fixed rules overrule the AI: vague wording is never Confirmed, and Confirmed text is the client's own words.
  function guard(ai, text) {
    const rules = review(text);
    const isVague = s => Object.keys(VAGUE).some(w => new RegExp('\\b' + w + '\\b', 'i').test(s));
    const kept = verify(ai, text).filter(p => !p.quote || !isVague(p.quote) || topicOf(p.quote))
      .map(p => p.label === 'Confirmed' ? { ...p, text: p.quote, question: '' } : p);
    const vague = rules.filter(p => p.label === 'Unclear' && /^What do you mean by/.test(p.question));
    const covered = new Set(kept.map(p => p.topic));
    return [...vague, ...kept, ...rules.filter(p => p.label === 'Missing' && !covered.has(p.topic))];
  }
  const api = { review, verify, guard, replyUpdates, TOPICS };
  if (typeof module !== 'undefined') module.exports = api; else g.Engine = api;
})(this);
