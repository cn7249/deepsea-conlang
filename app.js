// ==========================================
// 0. 구글 시트 웹 앱 URL 설정 (여기에 본인 URL을 고정해 두면 팀원 전원 자동 연동)
// ==========================================
const DEFAULT_GAS_URL = "https://script.google.com/macros/s/AKfycbw1EV_RGbwGFe_5RgB8dnSvEO5I5zTal5A_C8mCyCOLMiS3DVzxgSUPoR1MtCrPnxh4/exec";

// v4.1 최종 확정 전체 어휘집 (초기 확정 + 문법 기능어 + 20진법 수사 + 기초 어휘 209단어)
const INITIAL_WORDS = [
  { word: "fxatii", ipa: "/fxatiː/", pos: "명사 (무생물)", meaning: "빛, 발광", note: "첫음절 fxa → 발광 포자 상형 기호", author: "팀 확정" },
  { word: "sputa", ipa: "/sputa/", pos: "명사 (무생물)", meaning: "석판", note: "첫음절 spu → 사각 석판 상형 기호", author: "팀 확정" },
  { word: "stxapo", ipa: "/stxapo/", pos: "명사 (무생물)", meaning: "심해 도시", note: "3자음군 stx 결합 예시", author: "팀 확정" },
  { word: "khusa", ipa: "/kʰusa/", pos: "명사 (생물)", meaning: "심해 아종족, 동족", note: "첫음절 khu → 아종족 측면 기호", author: "팀 확정" },
  { word: "hiha", ipa: "/hiha/", pos: "명사 (무생물)", meaning: "심해, 바닷물", note: "첫음절 hi → 물결 상형 기호", author: "팀 확정" },
  { word: "caxa", ipa: "/tɕaxa/", pos: "명사 (무생물)", meaning: "신전, 성소", note: "첫음절 ca → 계단식 신전 기호", author: "팀 확정" },
  { word: "ksuksa", ipa: "/ksuksa/", pos: "명사 (무생물)", meaning: "역병, 저주", note: "멸망 서사 핵심 어휘", author: "팀 확정" },
  { word: "ha-", ipa: "/ha/", pos: "동사 어간", meaning: "있다, 존재하다 (~이다)", note: "계사 겸용", author: "팀 확정" },
  { word: "fxa-", ipa: "/fxa/", pos: "동사 어간", meaning: "비추다, 발광하다", note: "빛(fxatii)과 어근 공유", author: "팀 확정" },
  { word: "ca-", ipa: "/tɕa/", pos: "동사 어간", meaning: "가다, 헤엄치다", note: "이동 동사", author: "팀 확정" },
  { word: "spuxa-", ipa: "/spuxa/", pos: "동사 어간", meaning: "읽다, 기록하다", note: "석판(sputa) 파생 어근", author: "팀 확정" },
  { word: "capiksii", ipa: "/tɕapiksiː/", pos: "형용사", meaning: "신성한, 오래된", note: "전형격 -ksii 내장", author: "팀 확정" },
  { word: "pa", ipa: "/pa/", pos: "대명사 / 지시사", meaning: "나", note: "1인칭 단수", author: "팀 확정" },
  { word: "pke", ipa: "/pke/", pos: "대명사 / 지시사", meaning: "우리", note: "1인칭 복수", author: "팀 확정" },
  { word: "ka", ipa: "/ka/", pos: "대명사 / 지시사", meaning: "너", note: "2인칭 단수", author: "팀 확정" },
  { word: "kpe", ipa: "/kpe/", pos: "대명사 / 지시사", meaning: "너희", note: "2인칭 복수", author: "팀 확정" },
  { word: "ta", ipa: "/ta/", pos: "대명사 / 지시사", meaning: "그", note: "3인칭 남성 단수", author: "팀 확정" },
  { word: "sa", ipa: "/sa/", pos: "대명사 / 지시사", meaning: "그녀", note: "3인칭 여성 단수", author: "팀 확정" },
  { word: "to", ipa: "/to/", pos: "대명사 / 지시사", meaning: "그것", note: "3인칭 사물 단수", author: "팀 확정" },
  { word: "te", ipa: "/te/", pos: "대명사 / 지시사", meaning: "그들", note: "3인칭 복수", author: "팀 확정" },
  { word: "pho", ipa: "/pʰo/", pos: "대명사 / 지시사", meaning: "이, 이것", note: "근칭 지시사", author: "팀 확정" },
  { word: "cho", ipa: "/tɕʰo/", pos: "대명사 / 지시사", meaning: "저, 저것", note: "원칭 지시사", author: "팀 확정" },
  { word: "tho", ipa: "/tʰo/", pos: "대명사 / 지시사", meaning: "그, 그것", note: "중칭 지시사", author: "팀 확정" },
  { word: "phokko", ipa: "/pʰok͈o/", pos: "대명사 / 지시사", meaning: "이곳, 여기", note: "근칭 장소 지시사", author: "팀 확정" },
  { word: "chokko", ipa: "/tɕʰok͈o/", pos: "대명사 / 지시사", meaning: "저곳, 저기", note: "원칭 장소 지시사", author: "팀 확정" },
  { word: "thokko", ipa: "/tʰok͈o/", pos: "대명사 / 지시사", meaning: "그곳, 거기", note: "중칭 장소 지시사", author: "팀 확정" },
  { word: "shko", ipa: "/ʃko/", pos: "의문사 / 기능어", meaning: "무엇, 무슨", note: "개체 의문사", author: "팀 확정" },
  { word: "fkho", ipa: "/fkʰo/", pos: "의문사 / 기능어", meaning: "누구", note: "인물 의문사", author: "팀 확정" },
  { word: "kko", ipa: "/k͈o/", pos: "의문사 / 기능어", meaning: "어디", note: "장소 의문사", author: "팀 확정" },
  { word: "th'o", ipa: "/θo/", pos: "의문사 / 기능어", meaning: "언제", note: "시간 의문사", author: "팀 확정" },
  { word: "ppo", ipa: "/p͈o/", pos: "의문사 / 기능어", meaning: "왜", note: "이유 의문사", author: "팀 확정" },
  { word: "kho", ipa: "/kʰo/", pos: "의문사 / 기능어", meaning: "어떻게", note: "방식 의문사", author: "팀 확정" },
  { word: "sci", ipa: "/stɕi/", pos: "의문사 / 기능어", meaning: "에, 안에", note: "전치사 (복수형 scihe)", author: "추민규" },
  { word: "sce", ipa: "/stɕe/", pos: "의문사 / 기능어", meaning: "에서", note: "전치사 (복수형 scehe)", author: "추민규" },
  { word: "khi", ipa: "/kʰi/", pos: "의문사 / 기능어", meaning: "로, 으로", note: "전치사 (복수형 khihe)", author: "추민규" },
  { word: "tce", ipa: "/tʃe/", pos: "의문사 / 기능어", meaning: "와, 과, -고", note: "명사 접속사 / 동사 시제 뒤 연결어미", author: "추민규" },
  { word: "shath'u-", ipa: "/ʃaθu/", pos: "의문사 / 기능어", meaning: "만약 ~하면", note: "동사 어간 앞 조건 접두사", author: "추민규" },
  { word: "th'pu-", ipa: "/θpu/", pos: "의문사 / 기능어", meaning: "~하기 때문에", note: "동사 어간 앞 원인 접두사", author: "추민규" },
  { word: "fxo", ipa: "/fxo/", pos: "부사 / 수사", meaning: "0, 영, 공허", note: "20진법 기점 (PIE 공허 어근 변안)", author: "팀 확정" },
  { word: "fo", ipa: "/fo/", pos: "부사 / 수사", meaning: "1, 하나", note: "기수 1", author: "조유찬" },
  { word: "fi", ipa: "/fi/", pos: "부사 / 수사", meaning: "2, 둘", note: "기수 2", author: "조유찬" },
  { word: "the", ipa: "/tʰe/", pos: "부사 / 수사", meaning: "3, 셋", note: "PIE *tréyes 음운 변안", author: "팀 확정" },
  { word: "khotfo", ipa: "/kʰotfo/", pos: "부사 / 수사", meaning: "4, 넷", note: "PIE *kʷetwóres 음운 변안", author: "팀 확정" },
  { word: "sho", ipa: "/ʃo/", pos: "부사 / 수사", meaning: "5, 다섯", note: "기수 5", author: "조유찬" },
  { word: "sxekso", ipa: "/sxekso/", pos: "부사 / 수사", meaning: "6, 여섯", note: "PIE *swék̑s 음운 변안", author: "팀 확정" },
  { word: "spetha", ipa: "/spetʰa/", pos: "부사 / 수사", meaning: "7, 일곱", note: "PIE *septḿ̥ 음운 변안", author: "팀 확정" },
  { word: "oxto", ipa: "/oxto/", pos: "부사 / 수사", meaning: "8, 여덟", note: "PIE *ok̑tṓw 음운 변안", author: "팀 확정" },
  { word: "hefa", ipa: "/hefa/", pos: "부사 / 수사", meaning: "9, 아홉", note: "PIE *h₁néwn̥ 음운 변안", author: "팀 확정" },
  { word: "tekha", ipa: "/tekʰa/", pos: "부사 / 수사", meaning: "10, 열", note: "PIE *dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "fokha", ipa: "/fokʰa/", pos: "부사 / 수사", meaning: "11, 열하나", note: "1+10 불규칙 축약형", author: "팀 확정" },
  { word: "fikha", ipa: "/fikʰa/", pos: "부사 / 수사", meaning: "12, 열둘", note: "2+10 불규칙 축약형 (20 fiikha와 장단 대립)", author: "팀 확정" },
  { word: "thekha", ipa: "/tʰekʰa/", pos: "부사 / 수사", meaning: "13, 열셋", note: "PIE *tréyes-dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "khotkha", ipa: "/kʰotkʰa/", pos: "부사 / 수사", meaning: "14, 열넷", note: "PIE *kʷetwr̥-dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "shokha", ipa: "/ʃokʰa/", pos: "부사 / 수사", meaning: "15, 열다섯", note: "PIE *pénkʷe-dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "sxekha", ipa: "/sxekʰa/", pos: "부사 / 수사", meaning: "16, 열여섯", note: "PIE *swék̑s-dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "spetkha", ipa: "/spetkʰa/", pos: "부사 / 수사", meaning: "17, 열일곱", note: "PIE *septm̥-dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "oxkha", ipa: "/oxkʰa/", pos: "부사 / 수사", meaning: "18, 열여덟", note: "PIE *ok̑tō-dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "hefkha", ipa: "/hefkʰa/", pos: "부사 / 수사", meaning: "19, 열아홉", note: "PIE *h₁newn̥-dék̑m̥t 음운 변안", author: "팀 확정" },
  { word: "fiikha", ipa: "/fiːkʰa/", pos: "부사 / 수사", meaning: "20, 스물", note: "20진법 기본 단위 (PIE *wīk̑m̥tī)", author: "팀 확정" },
  { word: "khuto", ipa: "/kʰuto/", pos: "부사 / 수사", meaning: "100, 온", note: "5×20 관용 고유어 (PIE *k̑m̥tóm)", author: "팀 확정" },
  { word: "stxukho", ipa: "/stxukʰo/", pos: "부사 / 수사", meaning: "400, 스물스물 (20²)", note: "20진법 제곱 상위 단위", author: "팀 확정" },
  { word: "eta-", ipa: "/eta/", pos: "동사 어간", meaning: "기다리다", note: "", author: "추민규" },
  { word: "ccico", ipa: "/tɕ͈itɕo/", pos: "형용사", meaning: "새, 새롭다", note: "", author: "추민규" },
  { word: "phishi", ipa: "/pʰiʃi/", pos: "명사 (무생물)", meaning: "풀", note: "", author: "박서현" },
  { word: "pokhe", ipa: "/pokʰe/", pos: "형용사", meaning: "옛, 오래되다", note: "", author: "추민규" },
  { word: "uustsu", ipa: "/uːstsu/", pos: "명사 (무생물)", meaning: "밧줄", note: "", author: "박서현" },
  { word: "poxa", ipa: "/poxa/", pos: "형용사", meaning: "나쁘다", note: "", author: "추민규" },
  { word: "shtfi-", ipa: "/ʃtfi/", pos: "동사 어간", meaning: "걷다", note: "", author: "김성현" },
  { word: "tsutho", ipa: "/tsutʰo/", pos: "명사 (무생물)", meaning: "살갗, 피부", note: "", author: "박서현" },
  { word: "phesci-", ipa: "/pʰestɕi/", pos: "동사 어간", meaning: "오다", note: "", author: "김성현" },
  { word: "shkache", ipa: "/ʃkatɕʰe/", pos: "명사 (무생물)", meaning: "고기", note: "", author: "박서현" },
  { word: "sishtu-", ipa: "/siʃtu/", pos: "동사 어간", meaning: "눕다", note: "", author: "김성현" },
  { word: "shcikhe-", ipa: "/ʃtɕikʰe/", pos: "동사 어간", meaning: "앉다", note: "", author: "김성현" },
  { word: "ppee", ipa: "/p͈eː/", pos: "명사 (무생물)", meaning: "피", note: "", author: "박서현" },
  { word: "katse", ipa: "/katse/", pos: "형용사", meaning: "좋다", note: "", author: "추민규" },
  { word: "thoci-", ipa: "/tʰotɕi/", pos: "동사 어간", meaning: "서다", note: "", author: "김성현" },
  { word: "stii", ipa: "/stiː/", pos: "명사 (무생물)", meaning: "뼈", note: "일반 뼈 (thee와 의미 분화)", author: "박서현" },
  { word: "th'cu-", ipa: "/θtɕu/", pos: "동사 어간", meaning: "돌다", note: "", author: "김성현" },
  { word: "stxushu", ipa: "/stxuʃu/", pos: "형용사", meaning: "썩다", note: "", author: "추민규" },
  { word: "thee", ipa: "/tʰeː/", pos: "명사 (무생물)", meaning: "가시, 어골", note: "물고기 뼈 (stii와 의미 분화)", author: "박서현" },
  { word: "saa-", ipa: "/saː/", pos: "동사 어간", meaning: "떨어지다", note: "대명사 sa(그녀)와 구분 위해 장음화", author: "김성현" },
  { word: "ssii", ipa: "/s͈iː/", pos: "형용사", meaning: "더럽다", note: "", author: "추민규" },
  { word: "atso-", ipa: "/atso/", pos: "동사 어간", meaning: "주다", note: "", author: "김성현" },
  { word: "khafo", ipa: "/kʰafo/", pos: "명사 (무생물)", meaning: "기름", note: "", author: "박서현" },
  { word: "o", ipa: "/o/", pos: "명사 (무생물)", meaning: "알", note: "", author: "박서현" },
  { word: "phisii-", ipa: "/pʰisiː/", pos: "동사 어간", meaning: "잡다", note: "", author: "김성현" },
  { word: "ssucocha", ipa: "/s͈utɕotɕʰa/", pos: "형용사", meaning: "곧다", note: "", author: "추민규" },
  { word: "po-", ipa: "/po/", pos: "동사 어간", meaning: "짜다", note: "", author: "김성현" },
  { word: "tuhu", ipa: "/tuhu/", pos: "명사 (무생물)", meaning: "뿔", note: "", author: "박서현" },
  { word: "itu", ipa: "/itu/", pos: "형용사", meaning: "둥글다", note: "", author: "추민규" },
  { word: "sheethe-", ipa: "/ʃeːtʰe/", pos: "동사 어간", meaning: "문지르다, 비비다", note: "", author: "김성현" },
  { word: "atci", ipa: "/atʃi/", pos: "명사 (무생물)", meaning: "꼬리", note: "", author: "박서현" },
  { word: "xkexa", ipa: "/xkexa/", pos: "형용사", meaning: "날카롭다, 뾰족하다", note: "", author: "추민규" },
  { word: "fishoo-", ipa: "/fiʃoː/", pos: "동사 어간", meaning: "씻다", note: "", author: "김성현" },
  { word: "tisphi", ipa: "/tispʰi/", pos: "형용사", meaning: "무디다", note: "", author: "추민규" },
  { word: "shtxi", ipa: "/ʃtxi/", pos: "명사 (무생물)", meaning: "깃털", note: "", author: "박서현" },
  { word: "chuu-", ipa: "/tɕʰuː/", pos: "동사 어간", meaning: "닦다", note: "", author: "김성현" },
  { word: "tsipho", ipa: "/tsipʰo/", pos: "형용사", meaning: "부드럽다", note: "", author: "추민규" },
  { word: "piikha-", ipa: "/piːkʰa/", pos: "동사 어간", meaning: "끌다", note: "", author: "김성현" },
  { word: "xoo", ipa: "/xoː/", pos: "명사 (무생물)", meaning: "털", note: "", author: "박서현" },
  { word: "ssosee", ipa: "/s͈oseː/", pos: "형용사", meaning: "젖다", note: "", author: "추민규" },
  { word: "ifpe-", ipa: "/ifpe/", pos: "동사 어간", meaning: "당기다", note: "", author: "김성현" },
  { word: "shtth'i", ipa: "/ʃtθi/", pos: "형용사", meaning: "마르다", note: "", author: "추민규" },
  { word: "th'u", ipa: "/θu/", pos: "명사 (무생물)", meaning: "머리, 대가리", note: "", author: "박서현" },
  { word: "sha", ipa: "/ʃa/", pos: "형용사", meaning: "맞다, 옳다", note: "", author: "추민규" },
  { word: "khishko", ipa: "/kʰiʃko/", pos: "형용사", meaning: "가깝다", note: "", author: "추민규" },
  { word: "se-", ipa: "/se/", pos: "동사 어간", meaning: "밀다", note: "", author: "김성현" },
  { word: "ce", ipa: "/tɕe/", pos: "명사 (무생물)", meaning: "귀", note: "", author: "박서현" },
  { word: "shthuku", ipa: "/ʃtʰuku/", pos: "형용사", meaning: "멀다", note: "", author: "추민규" },
  { word: "ee", ipa: "/eː/", pos: "명사 (무생물)", meaning: "눈", note: "", author: "박서현" },
  { word: "xcashki", ipa: "/xtɕaʃki/", pos: "형용사", meaning: "오른쪽", note: "", author: "추민규" },
  { word: "ttu-", ipa: "/t͈u/", pos: "동사 어간", meaning: "던지다", note: "", author: "김성현" },
  { word: "i", ipa: "/i/", pos: "명사 (무생물)", meaning: "코", note: "", author: "박서현" },
  { word: "xcuth'to-", ipa: "/xtɕuθto/", pos: "동사 어간", meaning: "매다", note: "", author: "김성현" },
  { word: "sechiki-", ipa: "/setɕʰiki/", pos: "동사 어간", meaning: "깁다", note: "", author: "김성현" },
  { word: "xcaski", ipa: "/xtɕaski/", pos: "형용사", meaning: "왼쪽", note: "", author: "추민규" },
  { word: "ika", ipa: "/ika/", pos: "명사 (무생물)", meaning: "입, 주둥이", note: "", author: "박서현" },
  { word: "aso-", ipa: "/aso/", pos: "동사 어간", meaning: "세다", note: "", author: "김성현" },
  { word: "fpathi-", ipa: "/fpatʰi/", pos: "동사 어간", meaning: "말하다", note: "", author: "김성현" },
  { word: "a", ipa: "/a/", pos: "명사 (무생물)", meaning: "이, 이빨", note: "", author: "박서현" },
  { word: "tsotcuxi-", ipa: "/tsotʃuxi/", pos: "동사 어간", meaning: "부르다, 노래하다", note: "", author: "김성현" },
  { word: "shkth'u-", ipa: "/ʃkθu/", pos: "동사 어간", meaning: "놀다", note: "", author: "김성현" },
  { word: "fkacha-", ipa: "/fkatɕʰa/", pos: "동사 어간", meaning: "뜨다", note: "", author: "김성현" },
  { word: "ci", ipa: "/tɕi/", pos: "명사 (무생물)", meaning: "혀", note: "", author: "박서현" },
  { word: "th'taa-", ipa: "/θtaː/", pos: "동사 어간", meaning: "흐르다", note: "", author: "김성현" },
  { word: "phe", ipa: "/pʰe/", pos: "명사 (무생물)", meaning: "손톱", note: "", author: "박서현" },
  { word: "huxtsi-", ipa: "/huxtsi/", pos: "동사 어간", meaning: "얼다", note: "", author: "김성현" },
  { word: "xki", ipa: "/xki/", pos: "명사 (무생물)", meaning: "발", note: "", author: "박서현" },
  { word: "chutho-", ipa: "/tɕʰutʰo/", pos: "동사 어간", meaning: "붓다, 부풀다", note: "", author: "김성현" },
  { word: "xashu", ipa: "/xaʃu/", pos: "명사 (무생물)", meaning: "해, 태양", note: "품사 교정 (명사)", author: "김성현" },
  { word: "takha", ipa: "/takʰa/", pos: "명사 (무생물)", meaning: "다리", note: "", author: "박서현" },
  { word: "ttiko", ipa: "/t͈iko/", pos: "명사 (무생물)", meaning: "달", note: "", author: "김성현" },
  { word: "shtfessashtfe", ipa: "/ʃtfes͈aʃtfe/", pos: "명사 (무생물)", meaning: "별", note: "", author: "김성현" },
  { word: "th'e", ipa: "/θe/", pos: "명사 (무생물)", meaning: "무릎", note: "", author: "박서현" },
  { word: "si", ipa: "/si/", pos: "명사 (무생물)", meaning: "물, 민물", note: "식수·담수 (hiha와 의미 분화)", author: "김성현" },
  { word: "hi", ipa: "/hi/", pos: "명사 (무생물)", meaning: "손", note: "", author: "박서현" },
  { word: "skope", ipa: "/skope/", pos: "명사 (무생물)", meaning: "비", note: "", author: "김성현" },
  { word: "ssa", ipa: "/s͈a/", pos: "명사 (무생물)", meaning: "날개", note: "", author: "박서현" },
  { word: "cca", ipa: "/tɕ͈a/", pos: "명사 (무생물)", meaning: "강", note: "", author: "김성현" },
  { word: "sse", ipa: "/s͈e/", pos: "부사 / 수사", meaning: "안, 내부", note: "", author: "조유찬" },
  { word: "pafteshpifu", ipa: "/pafteʃpifu/", pos: "명사 (무생물)", meaning: "호수", note: "", author: "김성현" },
  { word: "tseth'ekha", ipa: "/tseθekʰa/", pos: "명사 (무생물)", meaning: "바다", note: "", author: "김성현" },
  { word: "ufuu", ipa: "/ufuː/", pos: "명사 (무생물)", meaning: "배, 복부", note: "전치격 -uu 및 동사 fuu-와 구분", author: "박서현" },
  { word: "choxi", ipa: "/tɕʰoxi/", pos: "명사 (무생물)", meaning: "소금", note: "", author: "김성현" },
  { word: "shcaa", ipa: "/ʃtɕaː/", pos: "명사 (무생물)", meaning: "돌, 바위", note: "", author: "김성현" },
  { word: "ste", ipa: "/ste/", pos: "부사 / 수사", meaning: "모든, 모두", note: "", author: "조유찬" },
  { word: "khuucca", ipa: "/kʰuːtɕ͈a/", pos: "명사 (무생물)", meaning: "모래", note: "", author: "김성현" },
  { word: "stesti", ipa: "/stesti/", pos: "명사 (무생물)", meaning: "창자, 배알, 애", note: "", author: "박서현" },
  { word: "ccotsa", ipa: "/tɕ͈otsa/", pos: "명사 (무생물)", meaning: "먼지", note: "", author: "김성현" },
  { word: "ostth'e", ipa: "/ostθe/", pos: "명사 (무생물)", meaning: "목", note: "", author: "박서현" },
  { word: "tcushku", ipa: "/tʃuʃku/", pos: "명사 (무생물)", meaning: "흙", note: "", author: "김성현" },
  { word: "stke", ipa: "/stke/", pos: "형용사", meaning: "많은", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "stki", ipa: "/stki/", pos: "부사 / 수사", meaning: "어떤", note: "", author: "조유찬" },
  { word: "faa", ipa: "/faː/", pos: "명사 (무생물)", meaning: "구름", note: "", author: "김성현" },
  { word: "shtso", ipa: "/ʃtso/", pos: "명사 (무생물)", meaning: "등", note: "", author: "박서현" },
  { word: "stu", ipa: "/stu/", pos: "형용사", meaning: "다른", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "oshpxo", ipa: "/oʃpxo/", pos: "명사 (무생물)", meaning: "안개", note: "", author: "김성현" },
  { word: "sixto", ipa: "/sixto/", pos: "명사 (무생물)", meaning: "가슴", note: "", author: "박서현" },
  { word: "fe", ipa: "/fe/", pos: "명사 (무생물)", meaning: "하늘", note: "", author: "김성현" },
  { word: "shaa", ipa: "/ʃaː/", pos: "명사 (무생물)", meaning: "바람", note: "", author: "김성현" },
  { word: "uxee", ipa: "/uxeː/", pos: "명사 (무생물)", meaning: "염통, 심장", note: "", author: "박서현" },
  { word: "tcitte", ipa: "/tʃit͈e/", pos: "명사 (무생물)", meaning: "눈 (기상)", note: "", author: "김성현" },
  { word: "thushtxaa", ipa: "/tʰuʃtxaː/", pos: "명사 (무생물)", meaning: "얼음", note: "", author: "김성현" },
  { word: "shkhee", ipa: "/ʃkʰeː/", pos: "명사 (무생물)", meaning: "이름", note: "", author: "추민규" },
  { word: "khuko", ipa: "/kʰuko/", pos: "명사 (무생물)", meaning: "간", note: "", author: "박서현" },
  { word: "kkath'tso", ipa: "/k͈aθtso/", pos: "명사 (무생물)", meaning: "연기", note: "", author: "김성현" },
  { word: "eshko", ipa: "/eʃko/", pos: "명사 (무생물)", meaning: "집", note: "", author: "추민규" },
  { word: "tcaa", ipa: "/tʃaː/", pos: "명사 (무생물)", meaning: "불", note: "", author: "김성현" },
  { word: "fpu", ipa: "/fpu/", pos: "명사 (무생물)", meaning: "재", note: "", author: "김성현" },
  { word: "xifku", ipa: "/xifku/", pos: "명사 (무생물)", meaning: "담, 벽", note: "", author: "추민규" },
  { word: "sktte", ipa: "/skt͈e/", pos: "형용사", meaning: "크다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "e-", ipa: "/e/", pos: "동사 어간", meaning: "타다", note: "", author: "김성현" },
  { word: "sktti", ipa: "/skt͈i/", pos: "형용사", meaning: "길다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "fukhu", ipa: "/fukʰu/", pos: "명사 (생물)", meaning: "사슴", note: "", author: "추민규" },
  { word: "cheshtsu-", ipa: "/tɕʰeʃtsu/", pos: "동사 어간", meaning: "마시다", note: "sseho(먹다)와 의미 분화", author: "박서현" },
  { word: "stfo", ipa: "/stfo/", pos: "명사 (무생물)", meaning: "길", note: "", author: "김성현" },
  { word: "stsekki", ipa: "/stsek͈i/", pos: "명사 (무생물)", meaning: "산", note: "", author: "김성현" },
  { word: "th'too", ipa: "/θtoː/", pos: "형용사", meaning: "붉다, 빨갛다", note: "", author: "김성현" },
  { word: "shtxii", ipa: "/ʃtxiː/", pos: "형용사", meaning: "푸르다, 초록", note: "", author: "김성현" },
  { word: "sseho-", ipa: "/s͈eho/", pos: "동사 어간", meaning: "먹다", note: "cheshtsu(마시다)와 의미 분화", author: "박서현" },
  { word: "stsotto", ipa: "/stsot͈o/", pos: "형용사", meaning: "누르다, 노랗다", note: "", author: "김성현" },
  { word: "phushu", ipa: "/pʰuʃu/", pos: "명사 (생물)", meaning: "쥐", note: "", author: "추민규" },
  { word: "kaa", ipa: "/kaː/", pos: "형용사", meaning: "희다, 하얗다", note: "", author: "김성현" },
  { word: "iisca-", ipa: "/iːstɕa/", pos: "동사 어간", meaning: "물다", note: "", author: "박서현" },
  { word: "khetce", ipa: "/kʰetʃe/", pos: "명사 (생물)", meaning: "토끼", note: "", author: "추민규" },
  { word: "thoo", ipa: "/tʰoː/", pos: "형용사", meaning: "검다, 까맣다", note: "", author: "김성현" },
  { word: "khastsa-", ipa: "/kʰastsa/", pos: "동사 어간", meaning: "빨다", note: "", author: "박서현" },
  { word: "th'a", ipa: "/θa/", pos: "명사 (무생물)", meaning: "밤", note: "", author: "김성현" },
  { word: "shthooshe", ipa: "/ʃtʰoːʃe/", pos: "명사 (생물)", meaning: "수리, 독수리", note: "eagle", author: "추민규" },
  { word: "ppicha", ipa: "/p͈itɕʰa/", pos: "명사 (무생물)", meaning: "낮", note: "", author: "김성현" },
  { word: "scu-", ipa: "/stɕu/", pos: "동사 어간", meaning: "뱉다", note: "", author: "박서현" },
  { word: "th'tsaappi", ipa: "/θtsaːp͈i/", pos: "명사 (무생물)", meaning: "해, 년", note: "", author: "김성현" },
  { word: "shco", ipa: "/ʃtɕo/", pos: "형용사", meaning: "덥다, 따듯하다", note: "", author: "김성현" },
  { word: "copu", ipa: "/tɕopu/", pos: "형용사", meaning: "춥다, 차다", note: "", author: "김성현" },
  { word: "tuspha", ipa: "/tuspʰa/", pos: "형용사", meaning: "차다, 가득", note: "", author: "김성현" },
  { word: "xeexca", ipa: "/xeːxtɕa/", pos: "형용사", meaning: "넓다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "hu", ipa: "/hu/", pos: "형용사", meaning: "두껍다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "th'itso", ipa: "/θitso/", pos: "형용사", meaning: "무겁다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "ttahishu", ipa: "/t͈ahiʃu/", pos: "형용사", meaning: "작다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "khashke", ipa: "/kʰaʃke/", pos: "형용사", meaning: "좁다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "shushakepha", ipa: "/ʃuʃakepʰa/", pos: "형용사", meaning: "얇다", note: "품사 교정 (형용사)", author: "조유찬" },
  { word: "shkth'e-", ipa: "/ʃkθe/", pos: "동사 어간", meaning: "믿다", note: "", author: "추민규" },
  { word: "phiphithi", ipa: "/pʰipʰitʰi/", pos: "명사 (무생물)", meaning: "기록물, 두루마리", note: "세계관 어휘 순화", author: "추민규" },
  { word: "spukee", ipa: "/spukeː/", pos: "명사 (생물)", meaning: "계집, 여자", note: "", author: "김성현" },
  { word: "th'i", ipa: "/θi/", pos: "명사 (생물)", meaning: "사나이, 남자", note: "", author: "김성현" },
  { word: "ath'o", ipa: "/aθo/", pos: "명사 (생물)", meaning: "사람, 타종족", note: "일반 사람 (khusa와 의미 분화)", author: "김성현" },
  { word: "aspth'i", ipa: "/aspθi/", pos: "명사 (생물)", meaning: "아이, 애, 어린애", note: "", author: "김성현" },
  { word: "ke", ipa: "/ke/", pos: "명사 (생물)", meaning: "아내, 마누라", note: "", author: "김성현" },
  { word: "kicco", ipa: "/kitɕ͈o/", pos: "명사 (생물)", meaning: "지아비, 남편", note: "", author: "김성현" },
  { word: "skutci", ipa: "/skutʃi/", pos: "명사 (생물)", meaning: "어머니, 엄마", note: "", author: "김성현" },
  { word: "ttappo", ipa: "/t͈ap͈o/", pos: "명사 (생물)", meaning: "아버지, 아빠", note: "", author: "김성현" },
  { word: "shpice", ipa: "/ʃpitɕe/", pos: "명사 (생물)", meaning: "짐승, 동물", note: "", author: "김성현" },
  { word: "tsashci", ipa: "/tsaʃtɕi/", pos: "명사 (생물)", meaning: "물고기", note: "", author: "김성현" },
  { word: "aa", ipa: "/aː/", pos: "명사 (생물)", meaning: "새", note: "", author: "김성현" },
  { word: "so", ipa: "/so/", pos: "명사 (생물)", meaning: "개", note: "", author: "김성현" },
  { word: "xka", ipa: "/xka/", pos: "명사 (생물)", meaning: "이 (곤충)", note: "", author: "김성현" },
  { word: "skaki", ipa: "/skaki/", pos: "명사 (생물)", meaning: "뱀", note: "", author: "김성현" },
  { word: "he", ipa: "/he/", pos: "명사 (생물)", meaning: "벌레", note: "", author: "김성현" },
  { word: "tsoo", ipa: "/tsoː/", pos: "명사 (생물)", meaning: "나무", note: "", author: "김성현" },
  { word: "sefkextsukhe", ipa: "/sefkextsukʰe/", pos: "명사 (생물)", meaning: "숲", note: "", author: "김성현" },
  { word: "tsestxu", ipa: "/tsestxu/", pos: "명사 (무생물)", meaning: "막대기", note: "", author: "김성현" },
  { word: "shtifta", ipa: "/ʃtifta/", pos: "명사 (무생물)", meaning: "열매", note: "", author: "김성현" },
  { word: "tteth'e", ipa: "/t͈eθe/", pos: "명사 (무생물)", meaning: "씨", note: "", author: "김성현" },
  { word: "huth'ti", ipa: "/huθti/", pos: "명사 (무생물)", meaning: "잎", note: "", author: "김성현" },
  { word: "ftsi", ipa: "/ftsi/", pos: "명사 (무생물)", meaning: "뿌리", note: "", author: "김성현" },
  { word: "th'kustsi", ipa: "/θkustsi/", pos: "명사 (무생물)", meaning: "나무껍질", note: "", author: "김성현" },
  { word: "shphetho", ipa: "/ʃpʰetʰo/", pos: "명사 (무생물)", meaning: "꽃", note: "", author: "김성현" },
  { word: "xtuu-", ipa: "/xtuː/", pos: "동사 어간", meaning: "게우다, 토하다", note: "", author: "김성현" },
  { word: "uppo-", ipa: "/up͈o/", pos: "동사 어간", meaning: "불다", note: "", author: "김성현" },
  { word: "ifu-", ipa: "/ifu/", pos: "동사 어간", meaning: "쉬다", note: "", author: "김성현" },
  { word: "th'eepa-", ipa: "/θeːpa/", pos: "동사 어간", meaning: "웃다", note: "", author: "김성현" },
  { word: "xkixi-", ipa: "/xkixi/", pos: "동사 어간", meaning: "보다", note: "", author: "김성현" },
  { word: "aftu-", ipa: "/aftu/", pos: "동사 어간", meaning: "듣다", note: "", author: "김성현" },
  { word: "xu-", ipa: "/xu/", pos: "동사 어간", meaning: "알다", note: "", author: "김성현" },
  { word: "shcuth'pi-", ipa: "/ʃtɕuθpi/", pos: "동사 어간", meaning: "헤아리다, 생각하다", note: "", author: "김성현" },
  { word: "phicci-", ipa: "/pʰitɕ͈i/", pos: "동사 어간", meaning: "맡다", note: "", author: "김성현" },
  { word: "chafce", ipa: "/tɕʰaftɕe/", pos: "형용사", meaning: "두렵다, 무섭다", note: "품사 교정 (형용사)", author: "김성현" },
  { word: "ccohoo-", ipa: "/tɕ͈ohoː/", pos: "동사 어간", meaning: "자다", note: "", author: "김성현" },
  { word: "huu-", ipa: "/huː/", pos: "동사 어간", meaning: "살다", note: "", author: "김성현" },
  { word: "xpeekuu-", ipa: "/xpeːkuː/", pos: "동사 어간", meaning: "죽다", note: "", author: "김성현" },
  { word: "phaspxi-", ipa: "/pʰaspxi/", pos: "동사 어간", meaning: "죽이다", note: "", author: "김성현" },
  { word: "shpee-", ipa: "/ʃpeː/", pos: "동사 어간", meaning: "다투다, 싸우다", note: "", author: "김성현" },
  { word: "ssetsata-", ipa: "/s͈etsata/", pos: "동사 어간", meaning: "사냥하다", note: "", author: "김성현" },
  { word: "chith'o-", ipa: "/tɕʰiθo/", pos: "동사 어간", meaning: "치다, 때리다", note: "", author: "김성현" },
  { word: "tteetsa-", ipa: "/t͈eːtsa/", pos: "동사 어간", meaning: "베다, 자르다", note: "", author: "김성현" },
  { word: "ku-", ipa: "/ku/", pos: "동사 어간", meaning: "가르다, 갈라지다", note: "", author: "김성현" },
  { word: "fkachophee-", ipa: "/fkatɕʰopʰeː/", pos: "동사 어간", meaning: "찌르다", note: "", author: "김성현" },
  { word: "choftsa-", ipa: "/tɕʰoftsa/", pos: "동사 어간", meaning: "긁다", note: "", author: "김성현" },
  { word: "ttextsi-", ipa: "/t͈extsi/", pos: "동사 어간", meaning: "파다", note: "", author: "김성현" },
  { word: "ccitsa-", ipa: "/tɕ͈itsa/", pos: "동사 어간", meaning: "헤엄치다", note: "", author: "김성현" },
  { word: "shpfosse-", ipa: "/ʃpfos͈e/", pos: "동사 어간", meaning: "날다", note: "", author: "김성현" },
  { word: "ucha", ipa: "/utɕʰa/", pos: "명사 (생물)", meaning: "거미", note: "", author: "김성현" },
  { word: "ppaa", ipa: "/p͈aː/", pos: "명사 (무생물)", meaning: "얼굴", note: "", author: "김성현" },
  { word: "fpoo", ipa: "/fpoː/", pos: "명사 (무생물)", meaning: "몸", note: "", author: "김성현" },
  { word: "phoo", ipa: "/pʰoː/", pos: "명사 (무생물)", meaning: "배꼽", note: "", author: "김성현" },
  { word: "khotso", ipa: "/kʰotso/", pos: "명사 (무생물)", meaning: "손가락", note: "", author: "김성현" },
  { word: "xeth'a", ipa: "/xeθa/", pos: "형용사", meaning: "아프다", note: "", author: "김성현" },
  { word: "kicci", ipa: "/kitɕ͈i/", pos: "명사 (무생물)", meaning: "바늘", note: "", author: "김성현" },
  { word: "ftate", ipa: "/ftate/", pos: "명사 (무생물)", meaning: "옷", note: "", author: "김성현" },
  { word: "huxki", ipa: "/huxki/", pos: "명사 (무생물)", meaning: "천둥", note: "", author: "김성현" },
  { word: "xaa", ipa: "/xaː/", pos: "명사 (무생물)", meaning: "번개", note: "", author: "김성현" },
  { word: "th'puu", ipa: "/θpuː/", pos: "명사 (무생물)", meaning: "위", note: "원인 접두사 th'pu-와 장음으로 구분", author: "김성현" },
  { word: "skhakho", ipa: "/skʰakʰo/", pos: "명사 (무생물)", meaning: "아래", note: "", author: "김성현" },
  { word: "ashu-", ipa: "/aʃu/", pos: "동사 어간", meaning: "기침하다, 깇다", note: "품사 교정 (동사 어간)", author: "김성현" },
  { word: "th'uftsu-", ipa: "/θuftsu/", pos: "동사 어간", meaning: "사다", note: "", author: "김성현" },
  { word: "shcuu-", ipa: "/ʃtɕuː/", pos: "동사 어간", meaning: "고르다", note: "", author: "김성현" },
  { word: "kuu-", ipa: "/kuː/", pos: "동사 어간", meaning: "자라다", note: "", author: "김성현" },
  { word: "fuu-", ipa: "/fuː/", pos: "동사 어간", meaning: "열다", note: "", author: "김성현" },
  { word: "thooccoo-", ipa: "/tʰoːtɕ͈oː/", pos: "동사 어간", meaning: "훔치다", note: "", author: "김성현" },
  { word: "fpeth'ti-", ipa: "/fpeθti/", pos: "동사 어간", meaning: "꾸다", note: "", author: "김성현" },
  { word: "xcippe-", ipa: "/xtɕip͈e/", pos: "동사 어간", meaning: "울다", note: "", author: "김성현" },
  { word: "kku-", ipa: "/k͈u/", pos: "동사 어간", meaning: "하품하다", note: "품사 교정 (동사 어간)", author: "김성현" },
  { word: "oo-", ipa: "/oː/", pos: "동사 어간", meaning: "요리하다", note: "", author: "김성현" }
];

// 150음절 문자 탭 두음 상형 기호 기준점 (v4.1 확정 어휘 연동)
const ACROPHONIC_ANCHORS = {
  "a":    "a (이빨)",
  "e":    "e- (타다)",
  "i":    "i (코)",
  "o":    "o (알)",
  "pa":   "pa (나)",
  "pi":   "piikha- (끌다)",
  "po":   "po- (짜다)",
  "ta":   "ta (그)",
  "te":   "te (그들)",
  "to":   "to (그것)",
  "ka":   "ka (너)",
  "ke":   "ke (아내)",
  "ki":   "kicci (바늘)",
  "ku":   "ku- (가르다)",
  "tsa":  "tsashci (물고기)",
  "tso":  "tsoo (나무)",
  "ca":   "caxa (신전)",
  "ce":   "ce (귀)",
  "ci":   "ci (혀)",
  "tca":  "tcaa (불)",
  "tce":  "tce (와/과)",
  "fa":   "faa (구름)",
  "fe":   "fe (하늘)",
  "fi":   "fi (2, 둘)",
  "fo":   "fo (1, 하나)",
  "fu":   "fuu- (열다)",
  "th'a": "th'a (밤)",
  "th'e": "th'e (무릎)",
  "th'i": "th'i (남자)",
  "th'o": "th'o (언제)",
  "th'u": "th'u (머리)",
  "sa":   "sa (그녀)",
  "si":   "si (민물)",
  "so":   "so (개)",
  "sha":  "sha (맞다)",
  "sho":  "sho (5, 다섯)",
  "xa":   "xaa (번개)",
  "xo":   "xoo (털)",
  "xu":   "xu- (알다)",
  "ha":   "ha- (있다/이다)",
  "he":   "he (벌레)",
  "hi":   "hiha (심해)",
  "hu":   "hu (두껍다)",
  "spu":  "sputa (석판)",
  "sti":  "stii (뼈)",
  "ska":  "skaki (뱀)",
  "sku":  "skutci (어머니)",
  "sci":  "sci (에/안에)",
  "sce":  "sce (에서)",
  "fpo":  "fpoo (몸)",
  "fpu":  "fpu (재)",
  "ksa":  "ksa- (완료상)",
  "ksu":  "ksuksa (역병)",
  "pke":  "pke (우리)",
  "kpe":  "kpe (너희)",
  "fkho": "fkho (누구)",
  "stxa": "stxapo (도시)",
  "stxu": "stxukho (400)",
  "skha": "skhakho (아래)"
};

const TODO_ITEMS = [
  "1단계 (완료): v4.1 문법 백서 확정 (양분형 전치격, 완료/불완료 상, 동사 7슬롯, 20진법 수사)",
  "2단계 (완료): 기초 어휘 및 문법 기능어·수사 209단어 검수 및 표준화 완료",
  "3단계: 150음절 대표 상형 기호 및 격조사 상징 접사 디자인 분담",
  "4단계: 일상 회화·신전 기록문 확장 어휘 추가 및 구글 시트 동기화",
  "5단계: 발광 석판 블록 아트워크 및 최종 발표 자료 제작"
];

// ==========================================
// 1. 정자법 ↔ IPA 변환기 & 토크나이저
// ==========================================
const GRAPHEME_TO_IPA = [
  ["tth'", "tθ"],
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
// 2. Web Audio API 기반 IPA 음소 합성 엔진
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

    const tilt = this.ctx.createBiquadFilter();
    tilt.type = "lowpass";
    tilt.frequency.setValueAtTime(1900, startTime);
    tilt.Q.setValueAtTime(0.7, startTime);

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

        if (tok === "tth'") {
          t += 0.042;
          this.playNoise(t, 0.014, 3300, 2.0, 0.30, 0.002, 0.004);
          t += 0.014;
          this.playNoise(t, 0.072, 5200, 1.1, 0.18, 0.008, 0.010);
          t += 0.072;
          prevTense = false;
          return;
        }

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
  const baseSet = new Set(INITIAL_WORDS.map(w => w.word.replace(/-$/, "")));
  dictionary = [
    ...INITIAL_WORDS,
    ...localSaved.filter(w => w.word && !baseSet.has(w.word.replace(/-$/, "")))
  ];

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
      showToast("시트 불러오기 실패 (내장 확정 어휘집 표시 중)");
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
// 5. v4.1 문법 엔진 (양분형 전치격 · 완료상 · 형용사 직접 시제 · 20진법)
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

// v4.1 양분형 전치격 굴절: [전치사(+he)] + [어말 모음 탈락 명사 어간 + -uu]
function inflectPrepositional(stem, isPlural, prep, useHyphen) {
  const prepForm = isPlural ? `${prep}he` : prep;
  const stripped = stem.replace(/(aa|ee|ii|oo|uu|ae|oa|oe|a|e|i|o|u)$/, "");
  const joiner = useHyphen ? "-" : "";
  // 순수 모음 1음절 명사(a, i, o, aa, ee)는 어간 유지 후 -h- 삽입
  if (stripped === "") {
    return `${prepForm} ${stem}${joiner}huu`;
  }
  return `${prepForm} ${stripped}${joiner}uu`;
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
    w.ko.forEach(k => entries.push({ ko: k, word: w.word, gloss: w.gloss, isAdj: false }));
  });
  dictionary.forEach(item => {
    if (item.pos.includes("형용사") || item.pos.includes("부사")) {
      const isAdj = item.pos.includes("형용사");
      const meanings = item.meaning.split(/[,/()]/).map(s => s.trim()).filter(s => s && !s.startsWith("~"));
      meanings.forEach(m => {
        entries.push({ ko: m, word: item.word.replace(/-$/, ""), gloss: `${m}(${item.pos})`, isAdj });
      });
    }
  });
  return entries.sort((a, b) => b.ko.length - a.ko.length);
}

function buildPredicateLookup() {
  const entries = [];
  dictionary.forEach(item => {
    if (!item.pos.includes("동사") && !item.pos.includes("형용사")) return;
    const stem = item.word.replace(/-$/, "");
    const kind = item.pos.includes("형용사") ? "형용사" : "동사";
    const meanings = item.meaning.split(/[,/()]/).map(s => s.trim()).filter(s => s && !s.startsWith("~"));
    meanings.forEach(m => {
      const rootKo = m.replace(/다$/, "");
      entries.push({ koFull: m, koRoot: rootKo, stem, kind });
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
  const predList = buildPredicateLookup();

  const outWords = [];
  const glossList = [];
  const joiner = useHyphen ? "-" : "";

  for (let idx = 0; idx < tokens.length; idx++) {
    const tok = tokens[idx];
    const isLast = idx === tokens.length - 1;
    const nextTok = tokens[idx + 1] || "";

    // 1) "신전 안에"처럼 명사 + 위치 후치사("안에", "안으로")가 분리된 경우 처리
    if (!isLast && /^(안에|안에서|안으로)$/.test(nextTok)) {
      const prep = nextTok === "안에서" ? "sce" : (nextTok === "안으로" ? "khi" : "sci");
      let core = tok;
      let isPlural = false;
      if (core.endsWith("들") && core.length > 1) {
        isPlural = true;
        core = core.slice(0, -1);
      }
      const nounMatch = nounList.find(n => n.ko === core);
      if (nounMatch) {
        const prepPhrase = inflectPrepositional(nounMatch.stem, isPlural, prep, useHyphen);
        outWords.push(prepPhrase);
        glossList.push(`${prepPhrase} [${nounMatch.ko}(${isPlural ? "복수" : "단수"})-전치격]`);
        idx++;
        continue;
      }
    }

    // 2) 관형 수식어 / 지시사 / 의문사 (문말이 아닐 때)
    const modMatch = modList.find(m => m.ko === tok);
    if (modMatch && !isLast) {
      outWords.push(modMatch.word);
      glossList.push(`${modMatch.word} [${modMatch.gloss}]`);
      continue;
    }

    // 3) 문중 접속 동사 ("가고", "읽고") -> 시제 + -tce
    if (!isLast && /(고)$/.test(tok) && tok.length > 1) {
      const rootCandidate = tok.replace(/고$/, "");
      const verbMatch = predList.find(v => v.kind === "동사" && rootCandidate.startsWith(v.koRoot));
      if (verbMatch) {
        const vForm = `${verbMatch.stem}${joiner}ppi${joiner}tce`;
        outWords.push(vForm);
        glossList.push(`${vForm} [${verbMatch.koFull}-현재-접속]`);
        continue;
      }
    }

    // 4) 문말 서술어 (동사 7슬롯 및 형용사 직접 시제 활용)
    if (isLast) {
      let tense = "ppi";
      let tenseLabel = "현재";
      let mood = "";
      let moodLabel = "";
      let isPerfective = false;

      const isNeg = /(지\s*않|않았|않는|않을|못했|못한|없다|없었|없느냐|없니)/.test(tok) ||
                    (idx > 0 && /(안|못|가지|읽지|비추지|있지|크지|좋지)$/.test(tokens[idx - 1]));

      if (idx > 0 && tokens[idx - 1] === "다") {
        isPerfective = true;
        outWords.pop();
        glossList.pop();
      }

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

      let matchedPred = predList.find(v => tok.startsWith(v.koRoot));
      if (!matchedPred && idx > 0) {
        const prevClean = tokens[idx - 1].replace(/지$/, "");
        matchedPred = predList.find(v => prevClean.startsWith(v.koRoot));
        if (matchedPred && outWords.length > 0) {
          outWords.pop();
          glossList.pop();
        }
      }
      if (!matchedPred && /(있|없|이|였|였느냐|이다|입니까|이냐)/.test(tok)) {
        matchedPred = { stem: "ha", koFull: "있다/이다", kind: "동사" };
      }

      if (matchedPred) {
        const aspPrefix = (isPerfective && matchedPred.kind === "동사" && tense !== "ppi") ? `ksa${joiner}` : "";
        const predForm = mood
          ? `${aspPrefix}${matchedPred.stem}${joiner}${tense}${joiner}${mood}`
          : `${aspPrefix}${matchedPred.stem}${joiner}${tense}`;
        outWords.push(predForm);
        glossList.push(`${predForm} [${aspPrefix ? "완료-" : ""}${matchedPred.koFull}(${matchedPred.kind})-${tenseLabel}${moodLabel ? "-" + moodLabel : ""}]`);
        continue;
      }
    }

    // 5) 양분형 전치격 조사 ("에서", "으로/로", "에")
    const prepRules = [
      { re: /(에서)$/, prep: "sce", label: "전치격(에서)" },
      { re: /(으로|로)$/, prep: "khi", label: "전치격(으로)" },
      { re: /(에)$/, prep: "sci", label: "전치격(에)" }
    ];

    let handledPrep = false;
    for (const pr of prepRules) {
      if (pr.re.test(tok) && tok.length > 1) {
        let core = tok.replace(pr.re, "");
        let isPlural = false;
        if (core.endsWith("들") && core.length > 1) {
          isPlural = true;
          core = core.slice(0, -1);
        }
        const nounMatch = nounList.find(n => n.ko === core);
        if (nounMatch && !nounMatch.isPronoun) {
          const prepPhrase = inflectPrepositional(nounMatch.stem, isPlural, pr.prep, useHyphen);
          outWords.push(prepPhrase);
          glossList.push(`${prepPhrase} [${nounMatch.ko}(${isPlural ? "복수" : "단수"})-${pr.label}]`);
          handledPrep = true;
          break;
        }
      }
    }
    if (handledPrep) continue;

    // 6) 핵심 4격 조사 (주격, 속격, 여격, 대격)
    const particleRules = [
      { re: /(에게서|에게|한테|께)$/, caseType: "dat", label: "여격" },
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
      continue;
    }

    outWords.push(`[${tok}]`);
    glossList.push(`[미등록: ${tok}]`);
  }

  const sentence = outWords.join(" ") + (isQuestion ? "?" : ".");
  return {
    sentence,
    ipa: sentenceToIpa(sentence),
    gloss: glossList.join(" + ")
  };
}

// ==========================================
// 6. v4.1 문장 블록 조립기 (Builder) 연동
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

  const adjOptions = [
    '<option value="">(수식어 없음)</option>',
    '<option value="pho">pho (이~)</option>',
    '<option value="cho">cho (저~)</option>',
    '<option value="tho">tho (그~)</option>'
  ];
  dictionary.forEach(item => {
    if (item.pos.includes("형용사")) {
      const clean = item.word.replace(/-$/, "");
      adjOptions.push(`<option value="${clean}">${clean} (${item.meaning})</option>`);
    }
  });
  document.getElementById("bObjAdj").innerHTML = adjOptions.join("");

  const predOptions = [];
  dictionary.forEach(item => {
    if (item.pos.includes("동사") || item.pos.includes("형용사")) {
      const stem = item.word.replace(/-$/, "");
      const tag = item.pos.includes("형용사") ? "형용사" : "동사";
      predOptions.push(`<option value="${tag}|${stem}">${stem}${tag === "동사" ? "-" : ""} (${item.meaning} · ${tag})</option>`);
    }
  });
  document.getElementById("bVerbStem").innerHTML = predOptions.join("");

  updateBuilderOutput();
}

function resolveSlot(selectId, numSelectId, caseType, useHyphen) {
  const val = document.getElementById(selectId).value;
  if (!val) return null;
  const [, stem, anim, fixedNum] = val.split("|");
  const num = fixedNum === "auto" ? document.getElementById(numSelectId).value : fixedNum;

  if (caseType === "sci" || caseType === "sce" || caseType === "khi") {
    const isPlural = num === "pl";
    return {
      word: inflectPrepositional(stem, isPlural, caseType, useHyphen),
      gloss: `${caseType}${isPlural ? "he" : ""} ${stem}-전치격(${isPlural ? "복" : "단"})`
    };
  }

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

  const advCase = document.getElementById("bAdvCase").value;
  const dat = resolveSlot("bDatWord", "bDatNum", advCase, useHyphen);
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

  const vRaw = document.getElementById("bVerbStem").value;
  const vPrefix = document.getElementById("bVerbPrefix").value;
  const vAspect = document.getElementById("bVerbAspect").value;
  const vModal = document.getElementById("bVerbModal").value;
  const vTense = document.getElementById("bVerbTense").value;
  const vMood = document.getElementById("bVerbMood").value;
  const vConj = document.getElementById("bVerbConj").value;

  if (vRaw) {
    const [predKind, vStem] = vRaw.split("|");
    const segs = [];
    if (vPrefix) segs.push(vPrefix);
    // 완료상(ksa-)은 동사의 과거·미래와만 결합
    if (vAspect === "ksa" && predKind === "동사" && vTense !== "ppi") {
      segs.push("ksa");
    }
    segs.push(vStem);
    if (vModal) segs.push(vModal);
    segs.push(vTense);
    if (vMood) segs.push(vMood);
    if (vConj) segs.push(vConj);

    const vWord = segs.join(joiner);
    parts.push(vWord);
    glosses.push(`${segs.join("-")} (${predKind})`);
  }

  const isQuestion = vMood === "tsu" || vMood === "xtsu";
  const sentence = parts.length ? parts.join(" ") + (isQuestion ? "?" : ".") : "—";

  document.getElementById("builderResultText").textContent = sentence;
  document.getElementById("builderIpaText").textContent = parts.length ? sentenceToIpa(sentence) : "/ — /";
  document.getElementById("builderGlossText").textContent = glosses.length ? glosses.join("  +  ") : "슬롯을 선택하면 문장이 즉시 조립됩니다.";
}

// ==========================================
// 7. 20진법(Vigesimal) 수사 변환기
// ==========================================
const BASE20_DIGITS = [
  "fxo", "fo", "fi", "the", "khotfo", "sho", "sxekso", "spetha", "oxto", "hefa",
  "tekha", "fokha", "fikha", "thekha", "khotkha", "shokha", "sxekha", "spetkha", "oxkha", "hefkha"
];

function convertToVigesimal(n, useHyphen) {
  const num = Math.max(0, Math.min(7999, Math.floor(Number(n) || 0)));
  if (num === 0) {
    return { text: "fxo", ipa: orthoToIpa("fxo"), gloss: "0 = fxo (공허/영)" };
  }
  const joiner = useHyphen ? "-" : "";
  const d2 = Math.floor(num / 400);
  const rem2 = num % 400;
  const d1 = Math.floor(rem2 / 20);
  const d0 = rem2 % 20;

  const chunks = [];
  const breakdown = [];

  if (d2 > 0) {
    const unit400 = d2 === 1 ? "stxukho" : `${BASE20_DIGITS[d2]}${joiner}stxukho`;
    chunks.push(unit400);
    breakdown.push(`${d2}×400 (${unit400})`);
  }
  if (d1 > 0) {
    const unit20 = d1 === 1 ? "fiikha" : `${BASE20_DIGITS[d1]}${joiner}fiikha`;
    chunks.push(unit20);
    breakdown.push(`${d1}×20 (${unit20})`);
  }
  if (d0 > 0) {
    chunks.push(BASE20_DIGITS[d0]);
    breakdown.push(`${d0} (${BASE20_DIGITS[d0]})`);
  }

  const text = chunks.join(" tce ");
  return {
    text,
    ipa: sentenceToIpa(text),
    gloss: `${num} = ${breakdown.join(" + ")}`
  };
}

function updateNumeralConverter() {
  const val = document.getElementById("numInput").value;
  const useHyphen = document.getElementById("showHyphenCheck").checked;
  const res = convertToVigesimal(val, useHyphen);
  document.getElementById("numResultText").textContent = res.text;
  document.getElementById("numIpaText").textContent = res.ipa;
  document.getElementById("numGlossText").textContent = res.gloss;
}

// ==========================================
// 8. 150음절 문자 설계 시트 렌더링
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
// 9. TO-DO 체크리스트 렌더링
// ==========================================
function renderTodos() {
  const saved = JSON.parse(localStorage.getItem("conlang_todos_v4") || '{"0":true,"1":true}');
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
      localStorage.setItem("conlang_todos_v4", JSON.stringify(saved));
    });
  });
}

// ==========================================
// 10. 이벤트 바인딩 및 초기화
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
  updateNumeralConverter();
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
["bSubjWord", "bSubjNum", "bAdvCase", "bDatWord", "bDatNum", "bObjAdj", "bObjWord", "bObjNum", "bVerbStem", "bVerbPrefix", "bVerbAspect", "bVerbModal", "bVerbTense", "bVerbMood", "bVerbConj"].forEach(id => {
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

// 20진법 변환기 이벤트
document.getElementById("numInput").addEventListener("input", updateNumeralConverter);
document.getElementById("speakNumBtn").addEventListener("click", () => {
  const txt = document.getElementById("numResultText").textContent;
  if (txt && txt !== "—") synth.speak(txt);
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
updateNumeralConverter();
loadDictionary();