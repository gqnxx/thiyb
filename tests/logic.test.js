const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ignoredTokens = new Set(['CRN', 'COURSE', 'SUBJECT', 'SECTION', 'CLASS', 'CODE', 'SEC']);

function extractCourseTokens(value) {
  return normalizeInputDigits(value)
    .toUpperCase()
    .replace(/([A-Z]{2,})\s+(\d{2,4}[A-Z]?)/g, (match, label, number) => (
      ignoredTokens.has(label) ? `${label} ${number}` : `${label}${number}`
    ))
    .replace(/[،؛;|:/]+/g, ' ')
    .match(/[A-Z]{2,}\d{2,4}[A-Z]?|[A-Z]{2,}[A-Z0-9-]{1,12}|\d{3,8}/g)
    ?.filter((token) => !ignoredTokens.has(token)) || [];
}

function normalizeInputDigits(value) {
  return String(value || '')
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06F0));
}

function parseCourses(value) {
  const seen = new Set();
  return extractCourseTokens(value).filter((course) => {
    const key = course.toUpperCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function mergeUnique(...groups) {
  const seen = new Set();
  const merged = [];
  groups.flat().forEach((course) => {
    const key = course.toUpperCase();
    if (seen.has(key)) return;
    seen.add(key);
    merged.push(course);
  });
  return merged;
}

function buildCoursePlan({ priorityCourses = '', courses = '', backupCourses = '' }) {
  const priority = parseCourses(priorityCourses);
  const regular = parseCourses(courses);
  const backups = parseCourses(backupCourses);
  return {
    priority,
    regular,
    backups,
    primary: mergeUnique(priority, regular)
  };
}

function readinessScore({ selectorOk, inputsFound, submitFound, loggedInLikely, urlOk }) {
  let score = 0;
  if (selectorOk) score += 20;
  if (inputsFound) score += 35;
  if (submitFound) score += 25;
  if (loggedInLikely) score += 10;
  if (urlOk) score += 10;
  return score;
}

function shouldTryBackup(result) {
  return ['full', 'conflict', 'prerequisite'].includes(result.type);
}

function classifyRegistrationResult(text) {
  const checks = [
    { type: 'success', words: ['registered', 'success', 'added', 'تم التسجيل', 'تمت الإضافة', 'تم الحفظ'] },
    { type: 'full', words: ['full', 'closed', 'no seats', 'ممتلئ', 'مغلقة', 'لا توجد مقاعد'] },
    { type: 'conflict', words: ['conflict', 'time conflict', 'تعارض', 'تداخل'] },
    { type: 'prerequisite', words: ['prerequisite', 'متطلب', 'pre-req'] }
  ];
  const lower = String(text).toLowerCase();
  return checks.find((check) => check.words.some((word) => lower.includes(word.toLowerCase())))?.type || 'unknown';
}

function toArabicNumber(value) {
  return String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
}

const waitingLines = [
  'ذيب ماسك الطابور.',
  'القهوة خلصت، الخطة ما خلصت.',
  'لا تحدث الصفحة، ذيب صاحي.',
  'نرتب الأعصاب قبل الشعب.',
  'العد التنازلي أهدى من التسجيل.',
  'إذا فتحت البوابة، ذيب أول واحد.',
  'ثواني وتبدأ المعركة الهادية.',
  'خلك قريب، الزر تحت المراقبة.'
];

const universityAliases = {
  'king-saud': ['ksu', 'king saud'],
  'king-abdulaziz': ['kau', 'king abdulaziz', 'abdelaziz'],
  'princess-nourah': ['pnu', 'princess nourah', 'princess nora', 'nora', 'noura'],
  seu: ['seu', 'saudi electronic']
};

const universities = [
  { id: 'king-saud', name: 'جامعة الملك سعود', type: 'حكومية' },
  { id: 'king-abdulaziz', name: 'جامعة الملك عبدالعزيز', type: 'حكومية' },
  { id: 'princess-nourah', name: 'جامعة الأميرة نورة بنت عبدالرحمن', type: 'حكومية' },
  { id: 'seu', name: 'الجامعة السعودية الإلكترونية', type: 'حكومية' }
];

function getWaitingLine(diffMs, now = 0) {
  const bucket = Math.max(0, Math.floor((now + diffMs) / 15000) - Math.floor(diffMs / 15000));
  return waitingLines[bucket % waitingLines.length];
}

function normalizeUniversitySearch(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ء/g, '')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\w\u0600-\u06FF]+/g, ' ')
    .trim();
}

function getUniversitySearchText(university) {
  const aliases = universityAliases[university.id] || [];
  return normalizeUniversitySearch([
    university.name,
    university.type,
    university.id,
    university.id.replace(/-/g, ' '),
    ...aliases
  ].join(' '));
}

function matchesUniversitySearch(university, query) {
  const normalizedQuery = normalizeUniversitySearch(query);
  return getUniversitySearchScore(university, normalizedQuery) < Infinity;
}

function getUniversitySearchMatches(query) {
  const normalizedQuery = normalizeUniversitySearch(query);
  if (!normalizedQuery) return universities;

  return universities
    .map((university) => ({ university, score: getUniversitySearchScore(university, normalizedQuery) }))
    .filter((result) => result.score < Infinity)
    .sort((a, b) => a.score - b.score || a.university.name.length - b.university.name.length || a.university.name.localeCompare(b.university.name, 'ar'))
    .map((result) => result.university);
}

function getUniversitySearchScore(university, normalizedQuery) {
  if (!normalizedQuery) return 0;
  const corpus = getUniversitySearchText(university);
  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const compactCorpus = corpus.replace(/\s+/g, '');
  const compactQuery = normalizedQuery.replace(/\s+/g, '');
  const isShortArabicQuery = queryTokens.length === 1 && queryTokens[0].length <= 3 && isArabicToken(queryTokens[0]);

  if (corpus.includes(normalizedQuery) && !isShortArabicQuery) return 0;
  const compactScore = compactQuery.length > 2 && compactCorpus.includes(compactQuery) ? 35 : Infinity;

  const corpusTokens = corpus.split(/\s+/).filter(Boolean);
  const tokenScores = queryTokens.map((token) => getBestSearchTokenScore(token, corpusTokens));
  const compactTokenScore = compactQuery !== normalizedQuery ? getBestSearchTokenScore(compactQuery, corpusTokens, false) : Infinity;
  const compactTypoScore = compactTokenScore < Infinity ? 18 + compactTokenScore : Infinity;
  if (tokenScores.some((score) => score === Infinity)) return Math.min(compactScore, compactTypoScore);
  return Math.min(compactScore, compactTypoScore, 20 + tokenScores.reduce((sum, score) => sum + score, 0));
}

function getBestSearchTokenScore(token, corpusTokens, allowReverseContains = true) {
  if (token.length <= 3) {
    if (!isArabicToken(token)) {
      return corpusTokens.some((word) => word === token) ? 0 : Infinity;
    }

    let shortArabicBest = Infinity;
    corpusTokens.forEach((word) => {
      if (!isArabicToken(word)) return;
      if (word === token) shortArabicBest = Math.min(shortArabicBest, 0);
      if (word.includes(token)) shortArabicBest = Math.min(shortArabicBest, 1 + getLengthPenalty(token, word));
      if (isOrderedSubsequence(token, word)) shortArabicBest = Math.min(shortArabicBest, 4 + getLengthPenalty(token, word));

      const distance = levenshteinDistance(token, word, 1);
      if (distance <= 1) {
        shortArabicBest = Math.min(shortArabicBest, 7 + distance + getLengthPenalty(token, word));
      }
    });
    return shortArabicBest;
  }

  let best = Infinity;
  corpusTokens.forEach((word) => {
    if (word === token) best = Math.min(best, 0);
    if (word.includes(token)) best = Math.min(best, 1 + getLengthPenalty(token, word));
    if (allowReverseContains && token.includes(word) && word.length >= 4) best = Math.min(best, 2 + getLengthPenalty(word, token));
    if (token.length >= 4 && isOrderedSubsequence(token, word)) best = Math.min(best, 5 + getLengthPenalty(token, word));

    const distance = levenshteinDistance(token, word, getSearchTypoLimit(token));
    if (distance <= getSearchTypoLimit(token)) {
      best = Math.min(best, 8 + distance + getLengthPenalty(token, word));
    }
  });

  return best;
}

function getSearchTypoLimit(token) {
  if (token.length <= 4) return 1;
  if (token.length <= 7) return 2;
  return 3;
}

function getLengthPenalty(token, word) {
  return Math.min(1.5, Math.abs(word.length - token.length) / 10);
}

function isArabicToken(token) {
  return /[\u0600-\u06FF]/.test(token);
}

function isOrderedSubsequence(needle, haystack) {
  let index = 0;
  for (const char of haystack) {
    if (char === needle[index]) index += 1;
    if (index === needle.length) return true;
  }
  return false;
}

function levenshteinDistance(left, right, maxDistance) {
  if (Math.abs(left.length - right.length) > maxDistance) return Infinity;

  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let i = 1; i <= left.length; i += 1) {
    const current = [i];
    let rowMin = current[0];
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
      rowMin = Math.min(rowMin, current[j]);
    }
    if (rowMin > maxDistance) return Infinity;
    previous = current;
  }
  return previous[right.length];
}

const portalPresets = {
  banner: {
    inputSelector: "input[name='CRN_IN'], input[name^='CRN'], input[id*='crn' i]",
    submitSelector: "input[type='submit'], button[type='submit'], input[value*='Submit' i]"
  },
  edugate: {
    inputSelector: "input[name*='crn' i], input[id*='course' i], input[id*='section' i]",
    submitSelector: "button[type='submit'], input[type='submit'], button[id*='save' i], button[id*='add' i]"
  }
};

test('accepts numeric CRNs and English course codes', () => {
  assert.deepEqual(parseCourses('CRN 10452\nMATH 101\nCS101, BIO110\n10452'), [
    '10452',
    'MATH101',
    'CS101',
    'BIO110'
  ]);
});

test('normalizes Arabic and Persian CRN digits before parsing', () => {
  assert.deepEqual(parseCourses('١٠٤٥٢، ۲۰۳۲۰, CS 101'), ['10452', '20320', 'CS101']);
});

test('orders required courses before regular courses', () => {
  const plan = buildCoursePlan({
    priorityCourses: 'CS101, 30001',
    courses: '10452, CS101, MATH 101',
    backupCourses: '20202, MATH102'
  });
  assert.deepEqual(plan.primary, ['CS101', '30001', '10452', 'MATH101']);
  assert.deepEqual(plan.backups, ['20202', 'MATH102']);
});

test('scores portal readiness from fields, submit button, login, and URL signals', () => {
  assert.equal(readinessScore({
    selectorOk: true,
    inputsFound: true,
    submitFound: true,
    loggedInLikely: true,
    urlOk: true
  }), 100);
});

test('tries backups on recoverable registration failures only', () => {
  assert.equal(shouldTryBackup({ type: 'full' }), true);
  assert.equal(shouldTryBackup({ type: 'conflict' }), true);
  assert.equal(shouldTryBackup({ type: 'success' }), false);
});

test('classifies common post-submit portal messages', () => {
  assert.equal(classifyRegistrationResult('تم التسجيل بنجاح'), 'success');
  assert.equal(classifyRegistrationResult('Section is full'), 'full');
  assert.equal(classifyRegistrationResult('يوجد تعارض في الوقت'), 'conflict');
  assert.equal(classifyRegistrationResult('Missing prerequisite'), 'prerequisite');
});

test('portal presets include usable selector defaults', () => {
  assert.match(portalPresets.banner.inputSelector, /CRN/i);
  assert.match(portalPresets.edugate.submitSelector, /submit|save|add/i);
});

test('formats dashboard numbers in Arabic digits', () => {
  assert.equal(toArabicNumber('100% in 5 min'), '١٠٠% in ٥ min');
});

test('rotates waiting lines while preserving short readable copy', () => {
  assert.equal(getWaitingLine(60000, 0), waitingLines[0]);
  assert.equal(getWaitingLine(45000, 15000), waitingLines[1]);
  assert.ok(waitingLines.every((line) => line.length <= 36));
});

test('filters universities by Arabic spelling variants and common abbreviations', () => {
  assert.deepEqual(
    universities.filter((university) => matchesUniversitySearch(university, 'ksu')).map((university) => university.id),
    ['king-saud']
  );
  assert.deepEqual(
    universities.filter((university) => matchesUniversitySearch(university, 'الاميره نوره')).map((university) => university.id),
    ['princess-nourah']
  );
  assert.deepEqual(
    universities.filter((university) => matchesUniversitySearch(university, 'saudi electronic')).map((university) => university.id),
    ['seu']
  );
});

test('ranks university search results even with rough spelling', () => {
  assert.deepEqual(getUniversitySearchMatches('nurah').map((university) => university.id), ['princess-nourah']);
  assert.deepEqual(getUniversitySearchMatches('nora').map((university) => university.id), ['princess-nourah']);
  assert.equal(getUniversitySearchMatches('abdelaziz')[0].id, 'king-abdulaziz');
  assert.equal(getUniversitySearchMatches('سعرد')[0].id, 'king-saud');
});

test('accepts rough short Arabic university spelling without loosening English abbreviations', () => {
  assert.equal(getUniversitySearchMatches('سعو')[0].id, 'king-saud');
  assert.equal(getUniversitySearchMatches('سود')[0].id, 'king-saud');
  assert.equal(getUniversitySearchMatches('نورا')[0].id, 'princess-nourah');
  assert.equal(getUniversitySearchMatches('عبد العزير')[0].id, 'king-abdulaziz');
  assert.deepEqual(getUniversitySearchMatches('ksu').map((university) => university.id), ['king-saud']);
});

test('popup keeps every critical control wired by id', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'popup.html'), 'utf8');
  [
    'universitySearch',
    'universityPreset',
    'courses',
    'priorityCourses',
    'backupCourses',
    'targetTime',
    'portalPreset',
    'checkPortal',
    'dryRun',
    'actionSummary',
    'startSniper',
    'stopSniper',
    'countdown',
    'waitJoke'
  ].forEach((id) => {
    assert.match(html, new RegExp(`id="${id}"`));
  });
});

test('portal profiles cover common Saudi registration systems', () => {
  const popupJs = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8');
  const popupHtml = fs.readFileSync(path.join(__dirname, '..', 'popup.html'), 'utf8');
  const contentJs = fs.readFileSync(path.join(__dirname, '..', 'content.js'), 'utf8');

  assert.match(popupHtml, /value="banner9"/);
  assert.match(popupJs, /ODUS Plus/);
  assert.match(popupJs, /Student Registration SSB/);
  assert.match(contentJs, /FALLBACK_INPUT_SELECTORS/);
  assert.match(contentJs, /CRN_IN/);
  assert.match(contentJs, /إضافة|اضافة/);
  assert.match(contentJs, /تسجيل/);
});
