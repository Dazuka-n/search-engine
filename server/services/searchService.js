// Upgraded Semantic + NLP Search Service for Web App Guy
// Features: BM25 length-normalized scoring, phrase/bigram matching, rich task-intent detection,
// 30+ semantic concept clusters, alternative-to ranking, and guarded fuzzy typo matching.

const STOPWORDS = new Set([
  'i', 'me', 'my', 'myself', 'we', 'our', 'you', 'your', 'he', 'she', 'it', 'they',
  'a', 'an', 'the', 'and', 'or', 'but', 'if', 'in', 'on', 'at', 'to', 'for', 'of',
  'with', 'by', 'from', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'can', 'could', 'will', 'would',
  'should', 'may', 'might', 'must', 'want', 'need', 'looking', 'find', 'search',
  'give', 'show', 'tell', 'best', 'good', 'great', 'top', 'nice', 'cool',
  'something', 'anything', 'that', 'this', 'which', 'what', 'where', 'when', 'why',
  'how', 'make', 'create', 'build', 'get', 'use', 'using', 'tool', 'tools',
  'website', 'websites', 'site', 'sites', 'app', 'apps', 'webapp', 'software',
  'platform', 'online', 'web', 'please', 'help', 'way', 'wayto', 'im', 'ive', 'dont'
]);

// Multi-word phrase intents -> boosted semantic tokens
const PHRASE_INTENTS = [
  { pattern: /\b(remove|erase|delete|cut\s*out)\s+(the\s+)?(photo\s+|image\s+|picture\s+)?background\b/i, boost: ['remove background', 'bg remover', 'cutout', 'transparent png', 'mask'], task: 'Background Removal' },
  { pattern: /\b(background\s+noise|echo|noisy\s+audio|clean\s+audio|fix\s+audio|podcast\s+audio)\b/i, boost: ['noise reduction', 'audio editor', 'podcast', 'recording', 'voiceover'], task: 'Audio Cleanup & Podcasting' },
  { pattern: /\b(auto\s*captions?|subtitles?|transcribe|filler\s+words?)\b/i, boost: ['auto captions', 'subtitles', 'transcription', 'video editing', 'podcast'], task: 'Captions & Transcription' },
  { pattern: /\b(compress|shrink|reduce|smaller|optimize)\s+(my\s+)?(images?|photos?|png|jpg|jpeg|webp|file\s+size)\b/i, boost: ['compress image', 'image compression', 'optimize png', 'webp', 'file size'], task: 'Image Compression' },
  { pattern: /\b(merge|combine|split|compress|convert)\s+(my\s+)?pdf\b/i, boost: ['pdf', 'merge pdf', 'split pdf', 'compress pdf', 'pdf to word'], task: 'PDF Utilities' },
  { pattern: /\b(system\s+architecture|database\s+schema|er\s*diagram|erd|flow\s*chart|uml|sequence\s+diagram)\b/i, boost: ['diagram', 'flowchart', 'architecture', 'uml', 'erd', 'whiteboard'], task: 'Diagramming & Architecture' },
  { pattern: /\b(test|debug|call|send)\s+(rest\s+|graphql\s+)?apis?\b/i, boost: ['api testing', 'rest', 'graphql', 'http client', 'postman alternative'], task: 'API Testing' },
  { pattern: /\b(regular\s+expressions?|regex)\b/i, boost: ['regex', 'regular expressions', 'pattern matching', 'debugging'], task: 'Regex Testing' },
  { pattern: /\b(social\s+media|instagram|tiktok|youtube\s+shorts|reels|thumbnail|poster|presentation)\b/i, boost: ['social media', 'templates', 'reels', 'youtube shorts', 'poster', 'presentation'], task: 'Social & Content Creation' },
  { pattern: /\b(second\s+brain|knowledge\s+base|take\s+notes|markdown\s+notes|project\s+management)\b/i, boost: ['notes', 'markdown', 'knowledge base', 'wiki', 'second brain', 'pkm'], task: 'Notes & Knowledge Base' },
  { pattern: /\b(learn\s+to\s+code|learn\s+programming|coding\s+roadmap|web\s+development|from\s+scratch)\b/i, boost: ['learn coding', 'learn programming', 'career roadmap', 'tutorials', 'frontend', 'backend'], task: 'Learning & Roadmaps' },
  { pattern: /\b(fix\s+grammar|proofread|write\s+better|rewrite|translate\s+(text|document))\b/i, boost: ['grammar check', 'proofreading', 'writing', 'translate', 'copywriting'], task: 'Writing & Translation' }
];

const CONCEPT_CLUSTERS = [
  ['photo', 'image', 'picture', 'pic', 'graphic', 'raster', 'photoshop', 'psd', 'retouch', 'edit', 'crop'],
  ['background', 'bg', 'cutout', 'transparent', 'png', 'mask', 'isolate', 'remove', 'erase'],
  ['compress', 'optimize', 'shrink', 'reduce', 'size', 'tiny', 'webp', 'avif', 'jpeg', 'jpg', 'resize', 'asset'],
  ['design', 'ui', 'ux', 'wireframe', 'prototype', 'mockup', 'interface', 'layout', 'figma', 'vector'],
  ['logo', 'poster', 'banner', 'flyer', 'presentation', 'slides', 'template', 'social', 'thumbnail', 'canva'],
  ['diagram', 'flowchart', 'chart', 'uml', 'erd', 'architecture', 'whiteboard', 'sketch', 'sequence', 'gantt', 'schema'],
  ['video', 'clip', 'movie', 'reel', 'shorts', 'tiktok', 'youtube', 'vfx', 'color', 'grading', 'footage'],
  ['caption', 'subtitle', 'subtitles', 'transcribe', 'transcription', 'text', 'filler'],
  ['audio', 'sound', 'podcast', 'voice', 'voiceover', 'mp3', 'noise', 'echo', 'record', 'recording'],
  ['ai', 'llm', 'chatbot', 'assistant', 'gpt', 'claude', 'artificial', 'intelligence', 'smart', 'research', 'citations'],
  ['write', 'writing', 'copywriting', 'grammar', 'spellcheck', 'proofread', 'essay', 'blog', 'email', 'tone'],
  ['translate', 'translation', 'language', 'languages', 'localize', 'multilingual', 'deepl'],
  ['code', 'coding', 'programming', 'developer', 'dev', 'ide', 'editor', 'sandbox', 'javascript', 'python', 'react', 'node', 'html', 'css'],
  ['api', 'rest', 'graphql', 'http', 'endpoint', 'request', 'postman', 'websocket', 'test', 'mock'],
  ['regex', 'regular', 'expression', 'pattern', 'match', 'debug'],
  ['git', 'github', 'version', 'control', 'repository', 'repo', 'ci', 'cd', 'pull'],
  ['note', 'notes', 'wiki', 'markdown', 'knowledge', 'brain', 'pkm', 'notion', 'obsidian', 'docs', 'kanban', 'tasks'],
  ['pdf', 'document', 'merge', 'split', 'convert', 'word', 'unlock', 'rotate', 'combine'],
  ['learn', 'learning', 'tutorial', 'tutorials', 'guide', 'guides', 'course', 'roadmap', 'career', 'beginner', 'certification']
];

const CONCEPT_MAP = new Map();
for (const cluster of CONCEPT_CLUSTERS) {
  for (const term of cluster) {
    if (!CONCEPT_MAP.has(term)) CONCEPT_MAP.set(term, new Set());
    for (const related of cluster) {
      if (related !== term) CONCEPT_MAP.get(term).add(related);
    }
  }
}

export function stem(word) {
  const w = word.toLowerCase().trim();
  if (w.length <= 3) return w;
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith('ing') && w.length > 5) return w.slice(0, -3);
  if (w.endsWith('ers') && w.length > 5) return w.slice(0, -3);
  if (w.endsWith('ed') && w.length > 4) return w.slice(0, -2);
  if (w.endsWith('es') && w.length > 4) return w.slice(0, -2);
  if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) return w.slice(0, -1);
  return w;
}

export function tokenize(text, removeStopwords = true) {
  if (!text) return [];
  const rawTokens = text
    .toLowerCase()
    .replace(/[^a-z0-9.+#-]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const tokens = [];
  for (const raw of rawTokens) {
    const clean = raw.replace(/^\.+|\.+$/g, '');
    if (!clean) continue;
    if (removeStopwords && STOPWORDS.has(clean)) continue;
    tokens.push(clean);
  }
  return tokens;
}

function getBigrams(tokens) {
  const bigrams = [];
  for (let i = 0; i < tokens.length - 1; i++) {
    bigrams.push(`${tokens[i]} ${tokens[i + 1]}`);
  }
  return bigrams;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const matrix = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function fuzzySimilarity(a, b) {
  if (a === b) return 1;
  if (a.length < 4 || b.length < 4) return 0;
  if (b.includes(a) || a.includes(b)) return 0.88;
  const maxLen = Math.max(a.length, b.length);
  const sim = 1 - levenshtein(a, b) / maxLen;
  return sim >= 0.74 ? sim : 0;
}

export function parseQueryIntent(query) {
  const lower = (query || '').toLowerCase().trim();
  const intent = {
    raw: query,
    pricingFilter: null,
    wantsTutorial: false,
    alternativeTarget: null,
    detectedTask: null,
    phraseBoosts: [],
    keywords: [],
    expandedConcepts: []
  };

  if (/\b(open[- ]?source|oss|self[- ]?host)\b/.test(lower)) {
    intent.pricingFilter = 'open_source';
  } else if (/\b(free|gratis|no cost|without paying|zero cost)\b/.test(lower)) {
    intent.pricingFilter = 'free';
  }

  if (/\b(tutorial|tutorials|learn|guide|guides|how to|course|getting started|scratch)\b/.test(lower)) {
    intent.wantsTutorial = true;
  }

  const altMatch = lower.match(/(?:alternative(?:s)?\s+to|like|similar\s+to|instead\s+of|replace)\s+([a-z0-9.+#-]+)/i);
  if (altMatch?.[1]) {
    intent.alternativeTarget = altMatch[1].toLowerCase();
  }

  const phraseBoostSet = new Set();
  for (const rule of PHRASE_INTENTS) {
    if (rule.pattern.test(lower)) {
      if (!intent.detectedTask) intent.detectedTask = rule.task;
      for (const b of rule.boost) phraseBoostSet.add(b);
    }
  }
  intent.phraseBoosts = Array.from(phraseBoostSet);

  const tokens = tokenize(lower, true);
  intent.keywords = Array.from(new Set(tokens));

  const expandedSet = new Set();
  for (const tok of tokens) {
    const stemmed = stem(tok);
    for (const key of [tok, stemmed]) {
      const related = CONCEPT_MAP.get(key);
      if (related) {
        for (const r of related) {
          if (!intent.keywords.includes(r)) {
            expandedSet.add(r);
          }
        }
      }
    }
  }
  intent.expandedConcepts = Array.from(expandedSet).slice(0, 16);
  return intent;
}

export function searchTools(tools, query, options = {}) {
  const { category = 'All', pricing = 'All', sort = 'relevance' } = options;

  const filtered = tools.filter((t) => {
    if (category && category !== 'All' && t.category !== category) return false;
    if (pricing && pricing !== 'All' && t.pricing !== pricing) return false;
    return true;
  });

  const trimmedQuery = (query || '').trim();
  if (!trimmedQuery) {
    const sorted = [...filtered].sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name);
      return b.rating - a.rating || a.name.localeCompare(b.name);
    });
    return {
      results: sorted.map((t) => ({ ...t, relevanceScore: null, matchedConcepts: [] })),
      intent: null
    };
  }

  const intent = parseQueryIntent(trimmedQuery);
  const queryTerms = intent.keywords;
  const queryStems = queryTerms.map(stem);
  const queryBigrams = getBigrams(queryTerms);
  const expandedTerms = intent.expandedConcepts;
  const expandedStems = expandedTerms.map(stem);
  const lowerQuery = trimmedQuery.toLowerCase();

  // Build IDF + average description length for BM25
  const docFreq = new Map();
  const docTokenMap = new Map();
  let totalDescLen = 0;

  for (const tool of tools) {
    const nameTokens = tokenize(tool.name, false);
    const tagTokens = tokenize((tool.tags || []).join(' '), false);
    const catTokens = tokenize(tool.category, false);
    const descTokens = tokenize(tool.description, true);
    totalDescLen += descTokens.length;

    const allStems = new Set([
      ...nameTokens.map(stem),
      ...tagTokens.map(stem),
      ...catTokens.map(stem),
      ...descTokens.map(stem)
    ]);
    for (const s of allStems) {
      docFreq.set(s, (docFreq.get(s) || 0) + 1);
    }
    docTokenMap.set(tool.id, {
      nameTokens,
      tagTokens,
      catTokens,
      descTokens,
      fullText: `${tool.name} ${(tool.tags || []).join(' ')} ${tool.description}`.toLowerCase()
    });
  }

  const totalDocs = Math.max(tools.length, 1);
  const avgDescLen = Math.max(totalDescLen / totalDocs, 1);
  const idf = (termStem) => {
    const df = docFreq.get(termStem) || 0;
    return Math.log(1 + (totalDocs - df + 0.5) / (df + 0.5));
  };

  let altTargetTool = null;
  if (intent.alternativeTarget) {
    altTargetTool = tools.find(
      (t) =>
        t.name.toLowerCase().includes(intent.alternativeTarget) ||
        (t.tags || []).some((tag) => tag.toLowerCase().includes(intent.alternativeTarget))
    );
  }

  const scored = [];

  for (const tool of filtered) {
    const doc = docTokenMap.get(tool.id);
    const nameStems = new Set(doc.nameTokens.map(stem));
    const tagStems = new Set(doc.tagTokens.map(stem));
    const catStems = new Set(doc.catTokens.map(stem));
    const descStems = new Set(doc.descTokens.map(stem));

    let score = 0;
    const matchedConcepts = new Set();

    // 1. Exact phrase & bigram matching
    if (lowerQuery.length >= 3) {
      if (tool.name.toLowerCase().includes(lowerQuery)) score += 6.0;
      if (tool.description.toLowerCase().includes(lowerQuery)) score += 3.0;
    }
    for (const bg of queryBigrams) {
      if (doc.fullText.includes(bg)) {
        score += 2.4;
        matchedConcepts.add(bg);
      }
    }

    // 2. Phrase-intent boost (from natural language understanding)
    for (const phrase of intent.phraseBoosts) {
      const hasTag = (tool.tags || []).some((t) => t.toLowerCase().includes(phrase));
      if (hasTag) {
        score += 3.4;
        matchedConcepts.add(phrase);
      } else if (doc.fullText.includes(phrase)) {
        score += 2.2;
        matchedConcepts.add(phrase);
      }
    }

    // 3. BM25-weighted direct & stemmed term matching
    const k1 = 1.2;
    const b = 0.75;
    const dlNorm = 1 - b + b * (doc.descTokens.length / avgDescLen);

    for (let i = 0; i < queryTerms.length; i++) {
      const qRaw = queryTerms[i];
      const qStem = queryStems[i];
      const wIdf = idf(qStem);

      if (nameStems.has(qStem) || doc.nameTokens.includes(qRaw)) {
        score += 4.8 * wIdf;
        matchedConcepts.add(qRaw);
      }
      if (tagStems.has(qStem) || doc.tagTokens.includes(qRaw)) {
        score += 3.4 * wIdf;
        matchedConcepts.add(qRaw);
      }
      if (catStems.has(qStem) || doc.catTokens.includes(qRaw)) {
        score += 2.1 * wIdf;
        matchedConcepts.add(qRaw);
      }
      const descTf = doc.descTokens.filter((t) => stem(t) === qStem || t === qRaw).length;
      if (descTf > 0) {
        const bm25Tf = (descTf * (k1 + 1)) / (descTf + k1 * dlNorm);
        score += 1.9 * wIdf * bm25Tf;
        matchedConcepts.add(qRaw);
      }

      // Fuzzy match for typos
      for (const nt of doc.nameTokens) {
        const fSim = fuzzySimilarity(qRaw, nt);
        if (fSim >= 0.74 && fSim < 1) {
          score += 3.2 * fSim;
          matchedConcepts.add(nt);
        }
      }
      for (const tt of doc.tagTokens) {
        const fSim = fuzzySimilarity(qRaw, tt);
        if (fSim >= 0.78 && fSim < 1) {
          score += 1.9 * fSim;
          matchedConcepts.add(tt);
        }
      }
    }

    // 4. Semantic concept expansion
    for (let i = 0; i < expandedTerms.length; i++) {
      const eRaw = expandedTerms[i];
      const eStem = expandedStems[i];
      const wIdf = Math.min(idf(eStem), 2.4);

      if (nameStems.has(eStem) || tagStems.has(eStem)) {
        score += 1.4 * wIdf;
        matchedConcepts.add(eRaw);
      } else if (catStems.has(eStem) || descStems.has(eStem)) {
        score += 0.8 * wIdf;
        matchedConcepts.add(eRaw);
      }
    }

    // 5. Intent boosts (pricing, tutorials, alternatives)
    if (intent.pricingFilter === 'open_source') {
      if (tool.pricing === 'Open Source') {
        score += 3.0;
        matchedConcepts.add('Open Source');
      } else if (tool.pricing === 'Paid') {
        score *= 0.65;
      }
    } else if (intent.pricingFilter === 'free') {
      if (tool.pricing === 'Free' || tool.pricing === 'Open Source') {
        score += 2.6;
        matchedConcepts.add(tool.pricing);
      } else if (tool.pricing === 'Freemium') {
        score += 0.8;
      } else if (tool.pricing === 'Paid') {
        score *= 0.6;
      }
    }

    if (intent.wantsTutorial && tool.tutorial_url) {
      score += 1.5;
      matchedConcepts.add('Has Tutorial');
    }

    if (altTargetTool) {
      const isListedAlt =
        (altTargetTool.alternatives || []).some((a) => a.toLowerCase() === tool.name.toLowerCase()) ||
        (tool.alternatives || []).some((a) => a.toLowerCase() === altTargetTool.name.toLowerCase());
      if (isListedAlt) {
        score += 6.5;
        matchedConcepts.add(`Alternative to ${altTargetTool.name}`);
      } else if (tool.id !== altTargetTool.id && tool.category === altTargetTool.category) {
        score += 2.4;
      }
    }

    if (score >= 0.75) {
      const finalScore = score + tool.rating * 0.08;
      scored.push({
        ...tool,
        _rawScore: finalScore,
        matchedConcepts: Array.from(matchedConcepts).slice(0, 6)
      });
    }
  }

  const maxScore = scored.reduce((m, item) => Math.max(m, item._rawScore), 0.001);
  const normalized = scored.map(({ _rawScore, ...rest }) => ({
    ...rest,
    relevanceScore: Math.min(99, Math.max(38, Math.round((_rawScore / maxScore) * 98)))
  }));

  normalized.sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating || b.relevanceScore - a.relevanceScore;
    if (sort === 'name') return a.name.localeCompare(b.name);
    return b.relevanceScore - a.relevanceScore || b.rating - a.rating;
  });

  return { results: normalized, intent };
}
