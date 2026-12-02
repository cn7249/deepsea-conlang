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
// 1. 정자법 ↔ IPA 변환기 & 토크나이저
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

function tokenizePhonemes(str) {
  const clean = str.trim().toLowerCase().replace(/-/g, "");
  const tokens = [];
  let i = 0;
  while (i < clean.length) {
    let matched = false;
    for (const [g] of GRAPHEME_TO_IPA) {
      if (clean.startsWith(g, i)) {
        tokens.push(g);
        i += g.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      tokens.push(clean[i]);
      i += 1;
    }
  }
  return tokens;
}

function orthoToIpa(str) {
  const clean = str.trim().toLowerCase().replace(/-$/, "");
  if (!clean || clean === "—") return "/ — /";
  const tokens = tokenizePhonemes(clean);
  const map = Object.fromEntries(GRAPHEME_TO_IPA);
  const out = tokens.map(t => map[t] || t).join("");
  return `/${out}/`;
}

function sentenceToIpa(sentence) {
  const words = sentence.replace(/[?!.,]/g, "").split(/\s+/).filter(Boolean);
  if (!words.length) return "/ — /";
  const ipaParts = words.map(w => orthoToIpa(w).replace(/^\/|\/$/g, ""));
  return `/${ipaParts.join(" ")}/`;
}

// ==========================================
// 2. Web Audio API 기반 IPA 음소 합성 엔진 (무성 자음 + 5모음 포먼트)
// ==========================================
class DeepSeaPhonemeSynth {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      // 2초 분량의 화이트 노이즈 버퍼 생성
      const length = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playNoise(startTime, duration, freq, q, gainVal, attack = 0.008, release = 0.012) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(freq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const amp = this.ctx.createGain();
    const safeAtk = Math.min(attack, duration * 0.4);
    const safeRel = Math.min(release, duration * 0.4);
    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gainVal, startTime + safeAtk);
    amp.gain.setValueAtTime(gainVal, startTime + duration - safeRel);
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(amp);
    amp.connect(this.ctx.destination);

    src.start(startTime);
    src.stop(startTime + duration + 0.01);
  }

  playVowel(startTime, duration, fStart, fEnd, pitchStart, pitchEnd, crispAttack) {
    const osc = this.ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(pitchStart, startTime);
    osc.frequency.linearRampToValueAtTime(pitchEnd, startTime + duration);

    // 성대 원천음 스펙트럼 감쇠 필터
    const tilt = this.ctx.createBiquadFilter();
    tilt.type = "lowpass";
    tilt.frequency.setValueAtTime(1900, startTime);
    tilt.Q.setValueAtTime(0.7, startTime);

    // 3중 포먼트 필터 (F1, F2, F3)
    const f1 = this.ctx.createBiquadFilter();
    const f2 = this.ctx.createBiquadFilter();
    const f3 = this.ctx.createBiquadFilter();
    [f1, f2, f3].forEach((f, i) => {
      f.type = "bandpass";
      f.Q.setValueAtTime([6.5, 8.5, 11][i], startTime);
    });

    f1.frequency.setValueAtTime(fStart[0], startTime);
    f2.frequency.setValueAtTime(fStart[1], startTime);
    f3.frequency.setValueAtTime(fStart[2], startTime);

    if (fEnd) {
      f1.frequency.linearRampToValueAtTime(fEnd[0], startTime + duration * 0.85);
      f2.frequency.linearRampToValueAtTime(fEnd[1], startTime + duration * 0.85);
      f3.frequency.linearRampToValueAtTime(fEnd[2], startTime + duration * 0.85);
    }

    const g1 = this.ctx.createGain(); g1.gain.value = 1.0;
    const g2 = this.ctx.createGain(); g2.gain.value = 0.52;
    const g3 = this.ctx.createGain(); g3.gain.value = 0.24;

    const master = this.ctx.createGain();
    const atk = crispAttack ? 0.005 : 0.016;
    const rel = 0.024;
    master.gain.setValueAtTime(0.0001, startTime);
    master.gain.linearRampToValueAtTime(0.42, startTime + atk);
    master.gain.setValueAtTime(0.42, startTime + duration - rel);
    master.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(tilt);
    tilt.connect(f1); tilt.connect(f2); tilt.connect(f3);
    f1.connect(g1); f2.connect(g2); f3.connect(g3);
    g1.connect(master); g2.connect(master); g3.connect(master);
    master.connect(this.ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  speak(rawText) {
    const text = (rawText || "").trim();
    if (!text || text === "—") return;

    this.ensureContext();
    const basePitch = Number(document.getElementById("voicePitchSelect")?.value || 135);
    const isQuestion = text.endsWith("?");
    const words = text.replace(/[?!.,]/g, "").split(/\s+/).filter(Boolean);

    const FORMANTS = {
      a: [760, 1260, 2500],
      e: [500, 1860, 2550],
      i: [300, 2320, 3000],
      o: [450, 840, 2400],
      u: [320, 740, 2300]
    };

    const DIPHTHONGS = {
      ae: [FORMANTS.a, FORMANTS.e],
      oa: [FORMANTS.o, FORMANTS.a],
      oe: [FORMANTS.o, FORMANTS.e]
    };

    let t = this.ctx.currentTime + 0.04;
    let prevTense = false;

    words.forEach((word, wIdx) => {
      const tokens = tokenizePhonemes(word);
      const isLastWord = wIdx === words.length - 1;

      tokens.forEach((tok, idx) => {
        const isFinalToken = isLastWord && idx >= tokens.length - 2;

        // 1) 단모음 / 장모음
        const baseVowel = tok[0];
        if (FORMANTS[baseVowel] && (tok.length === 1 || tok === baseVowel + baseVowel)) {
          const isLong = tok.length === 2;
          const dur = isLong ? 0.25 : 0.135;
          const pStart = basePitch * (1 - wIdx * 0.02);
          const pEnd = isFinalToken
            ? (isQuestion ? basePitch * 1.32 : basePitch * 0.80)
            : pStart * 0.96;

          this.playVowel(t, dur, FORMANTS[baseVowel], null, pStart, pEnd, prevTense);
          t += dur + 0.008;
          prevTense = false;
          return;
        }

        // 2) 이중모음 (ae, oa, oe)
        if (DIPHTHONGS[tok]) {
          const dur = 0.22;
          const pStart = basePitch * (1 - wIdx * 0.02);
          const pEnd = isFinalToken
            ? (isQuestion ? basePitch * 1.32 : basePitch * 0.80)
            : pStart * 0.96;

          this.playVowel(t, dur, DIPHTHONGS[tok][0], DIPHTHONGS[tok][1], pStart, pEnd, prevTense);
          t += dur + 0.008;
          prevTense = false;
          return;
        }

        // 3) 파열음 (평음 / 경음 / 격음)
        const plosiveSpec = {
          p:  { closure: 0.042, burstFreq: 780,  q: 1.5, vot: 0.020, votGain: 0.14, tense: false },
          pp: { closure: 0.072, burstFreq: 920,  q: 1.8, vot: 0.004, votGain: 0.05, tense: true  },
          ph: { closure: 0.042, burstFreq: 780,  q: 1.5, vot: 0.062, votGain: 0.28, tense: false },
          t:  { closure: 0.042, burstFreq: 3300, q: 2.0, vot: 0.020, votGain: 0.14, tense: false },
          tt: { closure: 0.072, burstFreq: 3600, q: 2.4, vot: 0.004, votGain: 0.05, tense: true  },
          th: { closure: 0.042, burstFreq: 3300, q: 2.0, vot: 0.062, votGain: 0.28, tense: false },
          k:  { closure: 0.045, burstFreq: 1650, q: 2.4, vot: 0.024, votGain: 0.15, tense: false },
          kk: { closure: 0.075, burstFreq: 1850, q: 2.8, vot: 0.004, votGain: 0.05, tense: true  },
          kh: { closure: 0.045, burstFreq: 1650, q: 2.4, vot: 0.065, votGain: 0.30, tense: false }
        };

        if (plosiveSpec[tok]) {
          const s = plosiveSpec[tok];
          t += s.closure;
          this.playNoise(t, 0.015, s.burstFreq, s.q, 0.32, 0.002, 0.004);
          t += 0.014;
          if (s.vot > 0.008) {
            this.playNoise(t, s.vot, 1150, 0.9, s.votGain, 0.004, 0.010);
          }
          t += s.vot;
          prevTense = s.tense;
          return;
        }

        // 4) 파찰음 (ts, c, cc, ch, tc)
        const affricateSpec = {
          ts: { closure: 0.038, fricDur: 0.065, freq: 6500, q: 3.0, gain: 0.28, asp: 0.010, tense: false },
          c:  { closure: 0.038, fricDur: 0.055, freq: 3600, q: 2.8, gain: 0.26, asp: 0.015, tense: false },
          cc: { closure: 0.068, fricDur: 0.065, freq: 3900, q: 3.5, gain: 0.34, asp: 0.000, tense: true  },
          ch: { closure: 0.038, fricDur: 0.050, freq: 3600, q: 2.8, gain: 0.26, asp: 0.052, tense: false },
          tc: { closure: 0.038, fricDur: 0.065, freq: 2650, q: 2.3, gain: 0.27, asp: 0.012, tense: false }
        };

        if (affricateSpec[tok]) {
          const a = affricateSpec[tok];
          t += a.closure;
          this.playNoise(t, a.fricDur, a.freq, a.q, a.gain, 0.004, 0.010);
          t += a.fricDur;
          if (a.asp > 0) {
            this.playNoise(t, a.asp, 1150, 0.9, 0.24, 0.004, 0.008);
            t += a.asp;
          }
          prevTense = a.tense;
          return;
        }

        // 5) 마찰음 (f, th', s, ss, sh, x, h)
        const fricativeSpec = {
          "f":   { dur: 0.075, freq: 1650, q: 0.7, gain: 0.17, tense: false },
          "th'": { dur: 0.080, freq: 5200, q: 1.1, gain: 0.18, tense: false },
          "s":   { dur: 0.085, freq: 6600, q: 3.2, gain: 0.29, tense: false },
          "ss":  { dur: 0.115, freq: 7000, q: 4.2, gain: 0.37, tense: true  },
          "sh":  { dur: 0.085, freq: 2750, q: 2.4, gain: 0.28, tense: false },
          "x":   { dur: 0.085, freq: 1250, q: 2.2, gain: 0.26, tense: false },
          "h":   { dur: 0.075, freq: 1100, q: 0.9, gain: 0.21, tense: false }
        };

        if (fricativeSpec[tok]) {
          const f = fricativeSpec[tok];
          this.playNoise(t, f.dur, f.freq, f.q, f.gain, 0.010, 0.012);
          t += f.dur;
          prevTense = f.tense;
        }
      });

      // 단어 간 휴지기
      t += 0.085;
    });
  }
}

const synth = new DeepSeaPhonemeSynth();

// ==========================================
// 3. 랜덤 단어 생성 로직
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
// 4. 단어장 상태 관리 및 Google Sheets 연동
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
      <td><button type="button" class="speak-mini-btn" data-speak="${item.word}" title="발음 듣기">🔊</button></td>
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
// 5. 문법 엔진 (한국어→심해어 번역기 · 문장 조립기)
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
  if (caseType === "typ") return `${stem}${joiner}ksii`;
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

    const modMatch = modList.find(m => m.ko === tok);
    if (modMatch && !isLast) {
      outWords.push(modMatch.word);
      glossList.push(`${modMatch.word} [${modMatch.gloss}]`);
      return;
    }

    if (isLast) {
      let tense = "ppi";
      let tenseLabel = "현재";
      let mood = "";
      let moodLabel = "";

      const isNeg = /(지\s*않|않았|않는|않을|못했|못한|없다|없었|없느냐|없니)/.test(tok) ||
                    (idx > 0 && /(안|못|가지|읽지|비추지|있지)$/.test(tokens[idx - 1]));

      if (/(았|었|였|했)/.test(tok)) {
        tense = "kki";
        tenseLabel = "과거";
      } else if (/(겠|을\s*것|ㄹ\s*것|리라)/.test(tok)) {
        tense = "tti";
        tenseLabel = "미래";
      }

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

      let matchedVerb = verbList.find(v => tok.startsWith(v.koRoot));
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
// 6. 문장 블록 조립기 (Builder) 연동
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

  const adjOptions = ['<option value="">(수식어 없음)</option>', '<option value="pho">pho (이~)</option>', '<option value="cho">cho (저~)</option>', '<option value="tho">tho (그~)</option>'];
  dictionary.forEach(item => {
    if (item.pos.includes("형용사")) {
      const clean = item.word.replace(/-$/, "");
      adjOptions.push(`<option value="${clean}">${clean} (${item.meaning})</option>`);
    }
  });
  document.getElementById("bObjAdj").innerHTML = adjOptions.join("");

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
// 7. 150음절 문자 설계 시트 렌더링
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
          <div class="syl-card ${anchor ? "anchored" : ""}" data-speak="${syl}" title="터치하여 ${syl} 발음 듣기">
            <div class="syl-num"><span>#${numStr}</span><span>🔊</span></div>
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
// 8. TO-DO 체크리스트 렌더링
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
// 9. 이벤트 바인딩 및 초기화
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

// 전역 발음 재생 위임 (예문, 단어장 테이블, 150음절 카드)
document.addEventListener("click", (e) => {
  const speakTarget = e.target.closest("[data-speak]");
  if (speakTarget) {
    synth.speak(speakTarget.dataset.speak);
  }
});

// 단어 생성기
document.getElementById("generateBtn").addEventListener("click", () => {
  const res = generateWord();
  document.getElementById("wordDisplay").textContent = res.word;
  document.getElementById("ipaDisplay").textContent = res.ipa;
  document.getElementById("metaDisplay").innerHTML = `음절 분해: <span>${res.breakdown}</span> &nbsp;|&nbsp; <span>${res.count}음절</span>`;

  document.getElementById("inputWord").value = res.word;
  document.getElementById("inputIpa").value = res.ipa;
  checkDuplicate(res.word);
});

document.getElementById("speakGenBtn").addEventListener("click", () => {
  const word = document.getElementById("wordDisplay").textContent;
  if (!word || word === "—") {
    showToast("먼저 단어를 생성해 주세요.");
    return;
  }
  synth.speak(word);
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

document.getElementById("speakTransBtn").addEventListener("click", () => {
  const txt = document.getElementById("transResultText").textContent;
  if (txt && txt !== "—") synth.speak(txt);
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

document.getElementById("speakBuilderBtn").addEventListener("click", () => {
  const txt = document.getElementById("builderResultText").textContent;
  if (txt && txt !== "—") synth.speak(txt);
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