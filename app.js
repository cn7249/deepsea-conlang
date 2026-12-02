// ==========================================
// 0. 구글 시트 웹 앱 URL 설정 (여기에 본인 URL을 고정해 두면 팀원 전원 자동 연동)
// ==========================================
const DEFAULT_GAS_URL = "https://script.google.com/macros/s/AKfycbw1EV_RGbwGFe_5RgB8dnSvEO5I5zTal5A_C8mCyCOLMiS3DVzxgSUPoR1MtCrPnxh4/exec";

const INITIAL_WORDS = [
  { word: "fxatii", ipa: "/fxatiː/", pos: "명사 (무생물)", meaning: "빛, 발광", note: "첫음절 fxa → 발광 포자 상형 기호", author: "팀 확정" },
  { word: "sputa", ipa: "/sputa/", pos: "명사 (무생물)", meaning: "석판", note: "첫음절 spu → 사각 석판 상형 기호", author: "팀 확정" },
  { word: "stxapo", ipa: "/stxapo/", pos: "명사 (무생물)", meaning: "심해 도시", note: "3자음군 stx 결합 예시", author: "팀 확정" },
  { word: "khusa", ipa: "/kʰusa/", pos: "명사 (생물)", meaning: "사람, 심해 아종족", note: "첫음절 khu → 아종족 측면 기호", author: "팀 확정" },
  { word: "hiha", ipa: "/hiha/", pos: "명사 (무생물)", meaning: "물, 심해", note: "첫음절 hi → 물결 상형 기호", author: "팀 확정" },
  { word: "caxa", ipa: "/tɕaxa/", pos: "명사 (무생물)", meaning: "신전, 성소", note: "첫음절 ca → 계단식 신전 기호", author: "팀 확정" },
  { word: "ksuksa", ipa: "/ksuksa/", pos: "명사 (무생물)", meaning: "역병, 저주", note: "멸망 서사 핵심 어휘", author: "팀 확정" },
  { word: "ha-", ipa: "/ha/", pos: "동사 어간", meaning: "있다, 존재하다 (~이다)", note: "계사 겸용", author: "팀 확정" },
  { word: "fxa-", ipa: "/fxa/", pos: "동사 어간", meaning: "비추다, 발광하다", note: "빛(fxatii)과 어근 공유", author: "팀 확정" },
  { word: "ca-", ipa: "/tɕa/", pos: "동사 어간", meaning: "가다, 헤엄치다", note: "이동 동사", author: "팀 확정" },
  { word: "spuxa-", ipa: "/spuxa/", pos: "동사 어간", meaning: "읽다, 기록하다", note: "석판(sputa) 파생 어근", author: "팀 확정" },
  { word: "capiksii", ipa: "/tɕapiksiː/", pos: "형용사", meaning: "신성한, 오래된", note: "전형격 -ksii 내장", author: "팀 확정" }
];

const ACROPHONIC_ANCHORS = {
  "fxa": "fxatii (빛)",
  "spu": "sputa (석판)",
  "khu": "khusa (사람)",
  "hi":  "hiha (물/심해)",
  "ca":  "caxa (신전)",
  "ksu": "ksuksa (역병)",
  "stxa":"stxapo (도시)",
  "ha":  "ha- (존재)"
};

const TODO_ITEMS = [
  "1단계: 팀 회의에서 미확정 문법 6대 안건(부가 격, 응답어, 복문 등) 투표 확정",
  "2단계: 스와데시 기초 어휘 50개 선정 후 빈출 음절에 두음 상형 기호 배정",
  "3단계: 150음절 대표 기호 및 16개 격조사 상징 접사 디자인 분담",
  "4단계: 랜덤 생성기 + 구글 시트 연동으로 기초 회화용 어휘 80개 확장",
  "5단계: 기초 회화 1~4과 예문 작성 및 발광 석판 마야식 블록 아트워크 제작"
];

// ==========================================
// 1. 정자법 ↔ IPA 변환기
// ==========================================
const GRAPHEME_TO_IPA = [
  ["th'", "θ"],
  ["aa", "aː"], ["ee", "eː"], ["ii", "iː"], ["oo", "oː"], ["uu", "uː"],
  ["ae", "ae"], ["oa", "oa"], ["oe", "oe"],
  ["pp", "p\u0348"], ["ph", "pʰ"],
  ["tt", "t\u0348"], ["th", "tʰ"],
  ["kk", "k\u0348"], ["kh", "kʰ"],
  ["cc", "tɕ\u0348"], ["ch", "tɕʰ"], ["tc", "tʃ"], ["ts", "ts"],
  ["ss", "s\u0348"], ["sh", "ʃ"],
  ["p", "p"], ["t", "t"], ["k", "k"], ["c", "tɕ"],
  ["f", "f"], ["s", "s"], ["x", "x"], ["h", "h"],
  ["a", "a"], ["e", "e"], ["i", "i"], ["o", "o"], ["u", "u"]
];

function orthoToIpa(str) {
  const clean = str.trim().toLowerCase().replace(/-$/, "");
  if (!clean) return "/ — /";
  let i = 0;
  let out = "";
  while (i < clean.length) {
    let matched = false;
    for (const [g, ipa] of GRAPHEME_TO_IPA) {
      if (clean.startsWith(g, i)) {
        out += ipa;
        i += g.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += clean[i];
      i += 1;
    }
  }
  return `/${out}/`;
}

function sentenceToIpa(sentence) {
  const words = sentence.replace(/[?!.,]/g, "").split(/\s+/).filter(Boolean);
  if (!words.length) return "/ — /";
  const ipaParts = words.map(w => {
    const clean = w.replace(/-/g, "");
    return orthoToIpa(clean).replace(/^\/|\/$/g, "");
  });
  return `/${ipaParts.join(" ")}/`;
}

// ==========================================
// 2. 랜덤 단어 생성 로직
// ==========================================
const CONFIG = {
  syllableWeights: [
    { value: 1, weight: 30 },
    { value: 2, weight: 50 },
    { value: 3, weight: 15 },
    { value: 4, weight: 5 }
  ],
  initialOnsetWeights: [
    { value: "CV", weight: 55 },
    { value: "CCV", weight: 22 },
    { value: "CCCV", weight: 8 },
    { value: "V", weight: 15 }
  ],
  medialOnsetWeights: [
    { value: "CV", weight: 68 },
    { value: "CCV", weight: 24 },
    { value: "CCCV", weight: 8 }
  ],
  longVowelChance: 0.28,
  singleConsonants: ["p","pp","ph","t","tt","th","k","kk","kh","ts","c","cc","ch","tc","f","th'","s","ss","sh","x","h"],
  ccvFirst: ["s","f","th'","sh","x"],
  ccvSecond: ["p","t","k","ts","c"],
  cccvFirst: ["s","sh"],
  cccvSecond: ["p","t","k"],
  cccvThird: ["f","th'","x","h"],
  shortVowels: ["a","e","i","o","u"],
  longVowels: ["aa","ee","ii","oo","uu"]
};

const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
function pickWeighted(items) {
  const total = items.reduce((s, x) => s + x.weight, 0);
  let r = Math.random() * total;
  for (const item of items) {
    if (r < item.weight) return item.value;
    r -= item.weight;
  }
  return items[items.length - 1].value;
}

function buildOnset(isFirst) {
  const type = pickWeighted(isFirst ? CONFIG.initialOnsetWeights : CONFIG.medialOnsetWeights);
  if (type === "V") return "";
  if (type === "CV") return pickRandom(CONFIG.singleConsonants);
  if (type === "CCV") return pickRandom(CONFIG.ccvFirst) + pickRandom(CONFIG.ccvSecond);
  return pickRandom(CONFIG.cccvFirst) + pickRandom(CONFIG.cccvSecond) + pickRandom(CONFIG.cccvThird);
}

function generateWord() {
  const target = pickWeighted(CONFIG.syllableWeights);
  let rem = target;
  const parts = [];
  while (rem > 0) {
    const onset = buildOnset(parts.length === 0);
    if (rem >= 2 && Math.random() < CONFIG.longVowelChance) {
      parts.push(onset + pickRandom(CONFIG.longVowels));
      rem -= 2;
    } else {
      parts.push(onset + pickRandom(CONFIG.shortVowels));
      rem -= 1;
    }
  }
  const word = parts.join("");
  return { word, ipa: orthoToIpa(word), breakdown: parts.join(" · "), count: target };
}

// ==========================================
// 3. 단어장 상태 관리 및 Google Sheets 연동
// ==========================================
let dictionary = [];
let gasUrl = localStorage.getItem("conlang_gas_url") || DEFAULT_GAS_URL;

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.display = "none"; }, 2400);
}

function updateSyncBadge() {
  const badge = document.getElementById("openSyncModalBtn");
  if (gasUrl) {
    badge.textContent = "🟢 시트 연동됨";
    badge.classList.add("connected");
  } else {
    badge.textContent = "⚙ 시트 연동 설정";
    badge.classList.remove("connected");
  }
}

async function loadDictionary() {
  const localSaved = JSON.parse(localStorage.getItem("conlang_local_dict") || "[]");
  dictionary = [...INITIAL_WORDS, ...localSaved];

  if (gasUrl) {
    try {
      const res = await fetch(gasUrl);
      const remoteRows = await res.json();
      if (Array.isArray(remoteRows)) {
        const existingSet = new Set(INITIAL_WORDS.map(w => w.word.replace(/-$/, "")));
        const merged = [...INITIAL_WORDS];
        remoteRows.forEach(row => {
          if (row.word && !existingSet.has(row.word.replace(/-$/, ""))) {
            merged.push(row);
            existingSet.add(row.word.replace(/-$/, ""));
          }
        });
        dictionary = merged;
      }
    } catch (err) {
      showToast("시트 불러오기 실패 (로컬 데이터 표시 중)");
    }
  }
  renderDictionary();
  populateBuilderSelects();
}

function renderDictionary() {
  const query = document.getElementById("searchDict").value.trim().toLowerCase();
  const tbody = document.getElementById("dictTableBody");
  const filtered = dictionary.filter(item =>
    item.word.toLowerCase().includes(query) ||
    item.meaning.toLowerCase().includes(query) ||
    item.pos.toLowerCase().includes(query)
  );

  document.getElementById("dictCount").textContent = dictionary.length;
  tbody.innerHTML = filtered.map(item => `
    <tr>
      <td><code>${item.word}</code></td>
      <td style="color:var(--ipa);">${item.ipa}</td>
      <td>${item.pos}</td>
      <td style="text-align:left; font-weight:600;">${item.meaning}</td>
      <td style="text-align:left; color:var(--muted); font-size:0.76rem;">${item.note || "-"} ${item.author ? `(${item.author})` : ""}</td>
    </tr>
  `).join("");
}

function checkDuplicate(word) {
  const clean = word.trim().toLowerCase().replace(/-$/, "");
  const exists = dictionary.some(d => d.word.toLowerCase().replace(/-$/, "") === clean);
  document.getElementById("dupWarn").style.display = exists ? "block" : "none";
  return exists;
}

// ==========================================
// 4. 문법 엔진 (격변화 헬퍼 · 한국어→심해어 번역기 · 문장 조립기)
// ==========================================
const CASE_TABLE = {
  nom: { animate: { sg: "kaa",  pl: "kae"  }, inanimate: { sg: "fkoa", pl: "fkoe" } },
  gen: { animate: { sg: "ksaa", pl: "ksae" }, inanimate: { sg: "ksoa", pl: "ksoe" } },
  dat: { animate: { sg: "skaa", pl: "skae" }, inanimate: { sg: "skoa", pl: "skoe" } },
  acc: { animate: { sg: "sphaa",pl: "sphae"}, inanimate: { sg: "sphoa",pl: "sphoe"} }
};

const PRONOUN_LEXICON = [
  { ko: ["나", "내", "저", "제"], stem: "pa", anim: "animate", num: "sg", label: "나 (1인칭 단수)" },
  { ko: ["우리", "우리들", "저희"], stem: "pke", anim: "animate", num: "pl", label: "우리 (1인칭 복수)" },
  { ko: ["너", "네", "니", "당신"], stem: "ka", anim: "animate", num: "sg", label: "너 (2인칭 단수)" },
  { ko: ["너희", "너희들", "당신들"], stem: "kpe", anim: "animate", num: "pl", label: "너희 (2인칭 복수)" },
  { ko: ["그", "그남자"], stem: "ta", anim: "animate", num: "sg", label: "그 (3인칭 남성)" },
  { ko: ["그녀", "그여자"], stem: "sa", anim: "animate", num: "sg", label: "그녀 (3인칭 여성)" },
  { ko: ["그것"], stem: "to", anim: "inanimate", num: "sg", label: "그것 (3인칭 사물)" },
  { ko: ["그들", "그것들"], stem: "te", anim: "animate", num: "pl", label: "그들 (3인칭 복수)" },
  { ko: ["이것"], stem: "pho", anim: "inanimate", num: "sg", label: "이것 (근칭)" },
  { ko: ["저것"], stem: "cho", anim: "inanimate", num: "sg", label: "저것 (원칭)" },
  { ko: ["이곳", "여기"], stem: "phokko", anim: "inanimate", num: "sg", label: "이곳 (장소)" },
  { ko: ["저곳", "저기"], stem: "chokko", anim: "inanimate", num: "sg", label: "저곳 (장소)" },
  { ko: ["그곳", "거기"], stem: "thokko", anim: "inanimate", num: "sg", label: "그곳 (장소)" }
];

const INVARIABLE_WORDS = [
  { ko: ["무엇", "뭐", "무슨"], word: "shko", gloss: "무엇(WH)" },
  { ko: ["누구", "누가"], word: "fkho", gloss: "누구(WH)" },
  { ko: ["어디", "어디에", "어디로"], word: "kko", gloss: "어디(WH)" },
  { ko: ["언제"], word: "th'o", gloss: "언제(WH)" },
  { ko: ["왜", "어째서"], word: "ppo", gloss: "왜(WH)" },
  { ko: ["어떻게"], word: "kho", gloss: "어떻게(WH)" },
  { ko: ["이"], word: "pho", gloss: "이(지시)" },
  { ko: ["저"], word: "cho", gloss: "저(지시)" },
  { ko: ["그"], word: "tho", gloss: "그(지시)" }
];

function inflectNominal(stem, anim, num, caseType, useHyphen) {
  const joiner = useHyphen ? "-" : "";
  if (caseType === "typ") {
    return `${stem}${joiner}ksii`;
  }
  const suffix = CASE_TABLE[caseType][anim][num];
  return `${stem}${joiner}${suffix}`;
}

function buildNounLookup() {
  const entries = [];
  PRONOUN_LEXICON.forEach(p => {
    p.ko.forEach(k => entries.push({ ko: k, stem: p.stem, anim: p.anim, fixedNum: p.num, isPronoun: true }));
  });

  dictionary.forEach(item => {
    if (!item.pos.includes("명사")) return;
    const anim = item.pos.includes("무생물") ? "inanimate" : "animate";
    const stem = item.word.replace(/-$/, "");
    const meanings = item.meaning.split(/[,/()]/).map(s => s.trim()).filter(s => s && !s.startsWith("~"));
    meanings.forEach(m => {
      entries.push({ ko: m, stem, anim, fixedNum: null, isPronoun: false });
    });
  });

  // 긴 단어 우선 매칭 (예: '심해 도시'가 '심해'보다 먼저 매칭되도록)
  return entries.sort((a, b) => b.ko.length - a.ko.length);
}

function buildModifierLookup() {
  const entries = [];
  INVARIABLE_WORDS.forEach(w => {
    w.ko.forEach(k => entries.push({ ko: k, word: w.word, gloss: w.gloss }));
  });
  dictionary.forEach(item => {
    if (item.pos.includes("형용사") || item.pos.includes("부사")) {
      const meanings = item.meaning.split(/[,/()]/).map(s => s.trim()).filter(s => s && !s.startsWith("~"));
      meanings.forEach(m => {
        entries.push({ ko: m, word: item.word.replace(/-$/, ""), gloss: `${m}(${item.pos})` });
      });
    }
  });
  return entries.sort((a, b) => b.ko.length - a.ko.length);
}

function buildVerbLookup() {
  const entries = [];
  dictionary.forEach(item => {
    if (!item.pos.includes("동사")) return;
    const stem = item.word.replace(/-$/, "");
    const meanings = item.meaning.split(/[,/()]/).map(s => s.trim()).filter(s => s && !s.startsWith("~"));
    meanings.forEach(m => {
      const rootKo = m.replace(/다$/, "");
      entries.push({ koFull: m, koRoot: rootKo, stem });
    });
  });
  return entries.sort((a, b) => b.koRoot.length - a.koRoot.length);
}

function translateKoreanSentence(rawText, useHyphen) {
  const text = rawText.trim();
  if (!text) return null;

  const isQuestion = text.endsWith("?") || /(느냐|나요|니|까|까요)\??$/.test(text);
  const cleanText = text.replace(/[?.!,]/g, "").trim();
  const tokens = cleanText.split(/\s+/).filter(Boolean);

  const nounList = buildNounLookup();
  const modList = buildModifierLookup();
  const verbList = buildVerbLookup();

  const outWords = [];
  const glossList = [];
  const joiner = useHyphen ? "-" : "";

  tokens.forEach((tok, idx) => {
    const isLast = idx === tokens.length - 1;

    // 1) 불변 지시사·의문사·형용사 우선 확인
    const modMatch = modList.find(m => m.ko === tok);
    if (modMatch && !isLast) {
      outWords.push(modMatch.word);
      glossList.push(`${modMatch.word} [${modMatch.gloss}]`);
      return;
    }

    // 2) 서술어(마지막 어절) 분석
    if (isLast) {
      let tense = "ppi";
      let tenseLabel = "현재";
      let mood = "";
      let moodLabel = "";

      // 부정 판별
      const isNeg = /(지\s*않|않았|않는|않을|못했|못한|없다|없었|없느냐|없니)/.test(tok) ||
                    (idx > 0 && /(안|못|가지|읽지|비추지|있지)$/.test(tokens[idx - 1]));

      // 시제 판별
      if (/(았|었|였|했)/.test(tok)) {
        tense = "kki";
        tenseLabel = "과거";
      } else if (/(겠|을\s*것|ㄹ\s*것|리라)/.test(tok)) {
        tense = "tti";
        tenseLabel = "미래";
      }

      // 서법 판별
      if (/(자)$/.test(tok)) {
        mood = "phe";
        moodLabel = "청유";
        tense = "ppi";
        tenseLabel = "현재";
      } else if (/(어라|아라|여라|해라|거라|렴|시오|세요)$/.test(tok)) {
        mood = "xe";
        moodLabel = "명령";
        tense = "ppi";
        tenseLabel = "현재";
      } else if (isNeg && isQuestion) {
        mood = "xtsu";
        moodLabel = "부정의문";
      } else if (isNeg) {
        mood = "xtu";
        moodLabel = "부정";
      } else if (isQuestion) {
        mood = "tsu";
        moodLabel = "의문";
      }

      // 동사 어간 매칭
      let matchedVerb = verbList.find(v => tok.startsWith(v.koRoot));
      // 앞 어절이 '읽지 / 가지 / 비추지 / 있지' 형태일 경우 앞 어절에서 동사 어간 복원
      if (!matchedVerb && idx > 0) {
        const prevClean = tokens[idx - 1].replace(/지$/, "");
        matchedVerb = verbList.find(v => prevClean.startsWith(v.koRoot));
        if (matchedVerb && outWords.length > 0) {
          outWords.pop();
          glossList.pop();
        }
      }
      if (!matchedVerb && /(있|없|이|였|였느냐|이다|입니까|이냐)/.test(tok)) {
        matchedVerb = { stem: "ha", koFull: "있다/이다" };
      }

      if (matchedVerb) {
        const verbForm = mood
          ? `${matchedVerb.stem}${joiner}${tense}${joiner}${mood}`
          : `${matchedVerb.stem}${joiner}${tense}`;
        outWords.push(verbForm);
        glossList.push(`${verbForm} [${matchedVerb.koFull}-${tenseLabel}${moodLabel ? "-" + moodLabel : ""}]`);
        return;
      }
    }

    // 3) 명사 / 대명사 + 한국어 조사 분리
    const particleRules = [
      { re: /(에게서|에게|한테|께|으로|로)$/, caseType: "dat", label: "여격" },
      { re: /(을|를)$/, caseType: "acc", label: "대격" },
      { re: /(의)$/, caseType: "gen", label: "속격" },
      { re: /(은|는|이|가|께서)$/, caseType: "nom", label: "주격" }
    ];

    let core = tok;
    let detectedCase = "nom";
    let caseLabel = "주격(기본)";

    for (const pr of particleRules) {
      if (pr.re.test(tok) && tok.length > 1) {
        core = tok.replace(pr.re, "");
        detectedCase = pr.caseType;
        caseLabel = pr.label;
        break;
      }
    }

    // 복수형 '~들' 처리
    let isPlural = false;
    if (core.endsWith("들") && core.length > 1) {
      isPlural = true;
      core = core.slice(0, -1);
    }

    const nounMatch = nounList.find(n => n.ko === core);
    if (nounMatch) {
      const num = nounMatch.fixedNum || (isPlural ? "pl" : "sg");
      const finalCase = (nounMatch.isPronoun && detectedCase === "gen") ? "typ" : detectedCase;
      const inflected = inflectNominal(nounMatch.stem, nounMatch.anim, num, finalCase, useHyphen);
      const animLabel = nounMatch.anim === "animate" ? "생물" : "무생물";
      const numLabel = num === "pl" ? "복수" : "단수";
      outWords.push(inflected);
      glossList.push(`${inflected} [${nounMatch.ko}(${animLabel}·${numLabel})-${finalCase === "typ" ? "전형격" : caseLabel}]`);
      return;
    }

    // 4) 미등록 단어 처리
    outWords.push(`[${tok}]`);
    glossList.push(`[미등록: ${tok}]`);
  });

  const sentence = outWords.join(" ") + (isQuestion ? "?" : ".");
  return {
    sentence,
    ipa: sentenceToIpa(sentence),
    gloss: glossList.join(" + ")
  };
}

// ==========================================
// 5. 문장 블록 조립기 (Builder) 연동
// ==========================================
function populateBuilderSelects() {
  const nominalOptions = ['<option value="">(생략)</option>'];
  PRONOUN_LEXICON.forEach(p => {
    nominalOptions.push(`<option value="pro|${p.stem}|${p.anim}|${p.num}">${p.label} — ${p.stem}</option>`);
  });
  dictionary.forEach(item => {
    if (item.pos.includes("명사")) {
      const anim = item.pos.includes("무생물") ? "inanimate" : "animate";
      const stem = item.word.replace(/-$/, "");
      nominalOptions.push(`<option value="noun|${stem}|${anim}|auto">${item.meaning} (${item.pos}) — ${stem}</option>`);
    }
  });

  const optHtml = nominalOptions.join("");
  document.getElementById("bSubjWord").innerHTML = optHtml;
  document.getElementById("bDatWord").innerHTML = optHtml;
  document.getElementById("bObjWord").innerHTML = optHtml;

  // 형용사/지시사 옵션
  const adjOptions = ['<option value="">(수식어 없음)</option>', '<option value="pho">pho (이~)</option>', '<option value="cho">cho (저~)</option>', '<option value="tho">tho (그~)</option>'];
  dictionary.forEach(item => {
    if (item.pos.includes("형용사")) {
      const clean = item.word.replace(/-$/, "");
      adjOptions.push(`<option value="${clean}">${clean} (${item.meaning})</option>`);
    }
  });
  document.getElementById("bObjAdj").innerHTML = adjOptions.join("");

  // 동사 어간 옵션
  const verbOptions = [];
  dictionary.forEach(item => {
    if (item.pos.includes("동사")) {
      const stem = item.word.replace(/-$/, "");
      verbOptions.push(`<option value="${stem}">${stem}- (${item.meaning})</option>`);
    }
  });
  document.getElementById("bVerbStem").innerHTML = verbOptions.join("");

  updateBuilderOutput();
}

function resolveSlot(selectId, numSelectId, caseType, useHyphen) {
  const val = document.getElementById(selectId).value;
  if (!val) return null;
  const [kind, stem, anim, fixedNum] = val.split("|");
  const num = fixedNum === "auto" ? document.getElementById(numSelectId).value : fixedNum;
  return {
    word: inflectNominal(stem, anim, num, caseType, useHyphen),
    gloss: `${stem}-${caseType.toUpperCase()}(${anim === "animate" ? "생" : "무"}·${num === "pl" ? "복" : "단"})`
  };
}

function updateBuilderOutput() {
  const useHyphen = document.getElementById("showHyphenCheck").checked;
  const joiner = useHyphen ? "-" : "";

  const parts = [];
  const glosses = [];

  const subj = resolveSlot("bSubjWord", "bSubjNum", "nom", useHyphen);
  if (subj) { parts.push(subj.word); glosses.push(subj.gloss); }

  const dat = resolveSlot("bDatWord", "bDatNum", "dat", useHyphen);
  if (dat) { parts.push(dat.word); glosses.push(dat.gloss); }

  const adj = document.getElementById("bObjAdj").value;
  const obj = resolveSlot("bObjWord", "bObjNum", "acc", useHyphen);
  if (obj) {
    if (adj) {
      parts.push(adj);
      glosses.push(`${adj}(수식)`);
    }
    parts.push(obj.word);
    glosses.push(obj.gloss);
  }

  const vStem = document.getElementById("bVerbStem").value;
  const vTense = document.getElementById("bVerbTense").value;
  const vMood = document.getElementById("bVerbMood").value;
  if (vStem) {
    const vWord = vMood ? `${vStem}${joiner}${vTense}${joiner}${vMood}` : `${vStem}${joiner}${vTense}`;
    parts.push(vWord);
    glosses.push(`${vStem}-${vTense}${vMood ? "-" + vMood : ""}`);
  }

  const isQuestion = vMood === "tsu" || vMood === "xtsu";
  const sentence = parts.length ? parts.join(" ") + (isQuestion ? "?" : ".") : "—";

  document.getElementById("builderResultText").textContent = sentence;
  document.getElementById("builderIpaText").textContent = parts.length ? sentenceToIpa(sentence) : "/ — /";
  document.getElementById("builderGlossText").textContent = glosses.length ? glosses.join("  +  ") : "슬롯을 선택하면 문장이 즉시 조립됩니다.";
}

// ==========================================
// 6. 150음절 문자 설계 시트 렌더링
// ==========================================
const REP_ONSETS = [
  "Ø (V)", "p", "t", "k", "ts", "c", "tc", "f", "th'", "s", "sh", "x", "h",
  "sp", "st", "sk", "sts", "sc", "fp", "ft", "fk", "fts", "fc",
  "ks", "pk", "kp", "fkh",
  "spf", "stx", "skh"
];
const SHORT_VOWELS = ["a", "e", "i", "o", "u"];

function renderSyllableGrid() {
  const query = document.getElementById("searchSyllable").value.trim().toLowerCase();
  const grid = document.getElementById("syllableGrid");
  let html = "";
  let idx = 1;

  for (const onset of REP_ONSETS) {
    const cleanOnset = onset === "Ø (V)" ? "" : onset;
    for (const v of SHORT_VOWELS) {
      const syl = cleanOnset + v;
      const numStr = String(idx).padStart(3, "0");
      const anchor = ACROPHONIC_ANCHORS[syl];
      if (!query || syl.includes(query) || numStr.includes(query) || (anchor && anchor.toLowerCase().includes(query))) {
        html += `
          <div class="syl-card ${anchor ? "anchored" : ""}">
            <div class="syl-num">#${numStr}</div>
            <div class="syl-main">${syl}</div>
            <div class="syl-ipa">${orthoToIpa(syl)}</div>
            <div class="syl-glyph-box">${anchor ? anchor : "기호 여백"}</div>
          </div>
        `;
      }
      idx++;
    }
  }
  grid.innerHTML = html;
}

// ==========================================
// 7. TO-DO 체크리스트 렌더링
// ==========================================
function renderTodos() {
  const saved = JSON.parse(localStorage.getItem("conlang_todos") || "{}");
  const container = document.getElementById("todoListContainer");
  container.innerHTML = TODO_ITEMS.map((text, i) => `
    <label class="todo-item">
      <input type="checkbox" data-idx="${i}" ${saved[i] ? "checked" : ""} />
      <span>${text}</span>
    </label>
  `).join("");

  container.querySelectorAll("input[type='checkbox']").forEach(cb => {
    cb.addEventListener("change", () => {
      saved[cb.dataset.idx] = cb.checked;
      localStorage.setItem("conlang_todos", JSON.stringify(saved));
    });
  });
}

// ==========================================
// 8. 이벤트 바인딩 및 초기화
// ==========================================
document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.getElementById("generateBtn").addEventListener("click", () => {
  const res = generateWord();
  document.getElementById("wordDisplay").textContent = res.word;
  document.getElementById("ipaDisplay").textContent = res.ipa;
  document.getElementById("metaDisplay").innerHTML = `음절 분해: <span>${res.breakdown}</span> &nbsp;|&nbsp; <span>${res.count}음절</span>`;

  document.getElementById("inputWord").value = res.word;
  document.getElementById("inputIpa").value = res.ipa;
  checkDuplicate(res.word);
});

document.getElementById("inputWord").addEventListener("input", (e) => {
  const val = e.target.value;
  document.getElementById("inputIpa").value = orthoToIpa(val);
  checkDuplicate(val);
});

document.getElementById("ipaDisplay").addEventListener("click", () => {
  const ipa = document.getElementById("ipaDisplay").textContent;
  if (ipa && ipa !== "/ — /") {
    navigator.clipboard.writeText(ipa);
    showToast(`IPA 복사됨: ${ipa}`);
  }
});

document.getElementById("submitWordBtn").addEventListener("click", async () => {
  const word = document.getElementById("inputWord").value.trim();
  const ipa = document.getElementById("inputIpa").value.trim() || orthoToIpa(word);
  const pos = document.getElementById("inputPos").value;
  const meaning = document.getElementById("inputMeaning").value.trim();
  const note = document.getElementById("inputNote").value.trim();
  const author = document.getElementById("inputAuthor").value.trim();

  if (!word || !meaning) {
    showToast("단어 표기와 한국어 뜻을 입력해 주세요.");
    return;
  }
  if (checkDuplicate(word)) {
    showToast("이미 등록된 단어입니다. 다른 단어를 선택하세요.");
    return;
  }

  const entry = { word, ipa, pos, meaning, note, author };
  const btn = document.getElementById("submitWordBtn");
  btn.disabled = true;
  btn.textContent = "등록 중...";

  if (gasUrl) {
    try {
      const res = await fetch(gasUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(entry)
      });
      const data = await res.json();
      if (data.status === "duplicate") {
        showToast("시트에 이미 동일한 단어가 존재합니다!");
      } else {
        showToast(`"${word}" 구글 시트 등록 완료!`);
        await loadDictionary();
      }
    } catch (err) {
      showToast("시트 전송 오류 — 로컬에 임시 저장했습니다.");
      const localSaved = JSON.parse(localStorage.getItem("conlang_local_dict") || "[]");
      localSaved.push(entry);
      localStorage.setItem("conlang_local_dict", JSON.stringify(localSaved));
      await loadDictionary();
    }
  } else {
    const localSaved = JSON.parse(localStorage.getItem("conlang_local_dict") || "[]");
    localSaved.push(entry);
    localStorage.setItem("conlang_local_dict", JSON.stringify(localSaved));
    await loadDictionary();
    showToast(`"${word}" 로컬 단어장에 저장됨 (시트 연동 전)`);
  }

  document.getElementById("inputMeaning").value = "";
  document.getElementById("inputNote").value = "";
  btn.disabled = false;
  btn.textContent = "＋ 팀 단어장에 등록하기";
});

// 번역기 이벤트
function runTranslator() {
  const input = document.getElementById("koInput").value;
  const useHyphen = document.getElementById("showHyphenCheck").checked;
  const res = translateKoreanSentence(input, useHyphen);
  if (!res) {
    document.getElementById("transResultText").textContent = "—";
    document.getElementById("transIpaText").textContent = "/ — /";
    document.getElementById("transGlossText").textContent = "예시 버튼을 누르거나 문장을 입력해 보세요.";
    return;
  }
  document.getElementById("transResultText").textContent = res.sentence;
  document.getElementById("transIpaText").textContent = res.ipa;
  document.getElementById("transGlossText").textContent = res.gloss;
}

document.getElementById("translateBtn").addEventListener("click", runTranslator);
document.getElementById("koInput").addEventListener("input", runTranslator);
document.getElementById("showHyphenCheck").addEventListener("change", () => {
  runTranslator();
  updateBuilderOutput();
});

document.querySelectorAll(".chip-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("koInput").value = btn.dataset.sample;
    runTranslator();
  });
});

document.getElementById("copyTransBtn").addEventListener("click", () => {
  const txt = document.getElementById("transResultText").textContent;
  if (txt && txt !== "—") {
    navigator.clipboard.writeText(txt);
    showToast("번역 문장이 복사되었습니다.");
  }
});

// 문장 조립기 이벤트
["bSubjWord", "bSubjNum", "bDatWord", "bDatNum", "bObjAdj", "bObjWord", "bObjNum", "bVerbStem", "bVerbTense", "bVerbMood"].forEach(id => {
  document.getElementById(id).addEventListener("change", updateBuilderOutput);
});

document.getElementById("copyBuilderBtn").addEventListener("click", () => {
  const txt = document.getElementById("builderResultText").textContent;
  if (txt && txt !== "—") {
    navigator.clipboard.writeText(txt);
    showToast("조립된 문장이 복사되었습니다.");
  }
});

// 검색 & 새로고침 & 모달
document.getElementById("searchDict").addEventListener("input", renderDictionary);
document.getElementById("refreshDictBtn").addEventListener("click", () => {
  loadDictionary();
  showToast("단어장 동기화 완료");
});
document.getElementById("searchSyllable").addEventListener("input", renderSyllableGrid);

const modal = document.getElementById("syncModal");
document.getElementById("openSyncModalBtn").addEventListener("click", () => {
  document.getElementById("gasUrlInput").value = gasUrl;
  modal.classList.add("open");
});
document.getElementById("closeSyncModalBtn").addEventListener("click", () => modal.classList.remove("open"));
document.getElementById("saveGasUrlBtn").addEventListener("click", () => {
  gasUrl = document.getElementById("gasUrlInput").value.trim();
  localStorage.setItem("conlang_gas_url", gasUrl);
  updateSyncBadge();
  modal.classList.remove("open");
  loadDictionary();
  showToast(gasUrl ? "구글 시트 연동이 저장되었습니다." : "연동 URL이 해제되었습니다.");
});

// 초기화
updateSyncBadge();
renderSyllableGrid();
renderTodos();
loadDictionary();