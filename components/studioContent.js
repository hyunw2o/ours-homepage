// OURS 홈(한국어 `/`, 영어 `/en`)의 문구와 링크입니다. 화면 구성은 StudioHome.js에 있습니다.
import { LEGAL_URLS } from './legalLinks'

const MALLOG24_URL =
  process.env.NEXT_PUBLIC_MALLOG24_URL ||
  process.env.NEXT_PUBLIC_MALLOC24_URL ||
  'https://mallog24.com'
const PLAY_STORE_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL || 'https://play.google.com/store/apps/details?id=com.mallog24.app&pcampaignid=web_share'
const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL || 'https://apps.apple.com/us/app/mallog24/id6765552782'
const ROUTE_KING_PC_URL = 'https://ours113814.itch.io/route-king'
const ROUTE_KING_SUPPORT_URL = 'https://hyunw2o.github.io/route-king/support.html'
const ROUTE_KING_PRIVACY_URL = 'https://hyunw2o.github.io/route-king/privacy.html'

const BUSINESS_NAME = process.env.NEXT_PUBLIC_BUSINESS_NAME || 'OURS'
const BUSINESS_REG_NUMBER = process.env.NEXT_PUBLIC_BUSINESS_REG_NUMBER || '696-08-03518'
const PHONE = process.env.NEXT_PUBLIC_REPRESENTATIVE_PHONE || process.env.NEXT_PUBLIC_LANDLINE_PHONE || '010-4798-3619'
const EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'ours113814@gmail.com'
const TRADEMARK_APPLICATION_NO = process.env.NEXT_PUBLIC_TRADEMARK_APPLICATION_NO || '40-2026-0040381'
const COPYRIGHT_KO = process.env.NEXT_PUBLIC_COPYRIGHT_REGISTRATION_NO || '제 C-2026-013549 호'
const COPYRIGHT_EN = (
  process.env.NEXT_PUBLIC_COPYRIGHT_REGISTRATION_NO_EN ||
  process.env.NEXT_PUBLIC_COPYRIGHT_REGISTRATION_NO ||
  'C-2026-013549'
).replace(/^제\s*/u, '').replace(/\s*호$/u, '')

function mailto(subject, body) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

const OURCUT_DOWNLOAD_URL = 'https://github.com/hyunw2o/ourcut-download/releases/latest/download/OurCut.zip'
const OURCUT_WINDOWS_URL = 'https://github.com/hyunw2o/ourcut-download/releases/download/windows-0.10/OurCut-Windows.zip'

const ko = {
  locale: 'kr',
  home: '/',
  title: 'OURS - 앱과 게임, PC 프로그램을 만드는 1인 스튜디오',
  description: '음성 기록 앱 mallog24, 버스 회사 경영 게임 노선왕, 영상 편집기 아워컷을 만드는 1인 스튜디오 OURS입니다.',
  nav: [
    { href: '#mallog24', label: 'mallog24' },
    { href: '#route-king', label: '노선왕' },
    { href: '#ourcut', label: '아워컷' },
    { href: '#about', label: '소개' },
    { href: '#get', label: '받기' },
  ],
  headline: ['앱 하나, 게임 하나,', '편집기 하나.'],
  intro: 'OURS는 개발자 한 명이 AI와 함께 앱과 게임, PC 프로그램을 만드는 1인 스튜디오입니다.',
  images: { bus: '/studio/bus-ko.webp', city: '/studio/city-ko.webp', night: '/studio/night-ko.webp' },
  exampleNote: 'mallog24와 아워컷 그림은 이해를 돕기 위한 예시입니다.',
  mallog24: {
    name: 'mallog24',
    short: '녹음을 올리면 정리된 문서로',
    tagline: '녹음을 다시 듣지 않아도 되게',
    lead: '설교, 회의, 통화 녹음을 글로 옮기고 용어와 문맥을 바로잡아 문서로 정리합니다.',
    features: [
      ['한국어와 영어', '자주 쓰는 용어를 등록해 두면 반영합니다.'],
      ['TXT와 Word로 저장', '기록본은 계정에 남아 다시 꺼내 볼 수 있습니다.'],
      ['무료', '로그인만 하면 결제 없이 모든 기능을 씁니다.'],
    ],
    platforms: '웹, iPhone, Android',
    links: [
      { label: '웹에서 시작하기', href: MALLOG24_URL },
      { label: 'App Store', href: APP_STORE_URL },
      { label: 'Google Play', href: PLAY_STORE_URL },
    ],
    more: [
      { label: '자세한 소개', href: '/mallog24' },
      { label: '사용 가이드', href: '/mallog24-guide' },
    ],
    quote: '“지난 주 광고 예산은 15% 초과됐고, 다음 주까지 수정안 다시 공유해주세요.”',
    note: {
      title: '회의 기록 요약',
      rows: [['안건', '광고 예산 초과(15%)'], ['결정', '다음 주 수정안 재공유'], ['후속 조치', '담당자 일정 재배정']],
    },
  },
  routeKing: {
    name: '노선왕',
    short: '버스와 철도로 도시를 키우는 경영 게임',
    tagline: '노선을 긋는 대로 도시가 자랍니다',
    lead: '차고지를 고르고, 버스를 사고, 기사를 뽑아 첫 노선을 그려 보세요. 버스가 다니는 동네는 더 빨리 자랍니다.',
    features: [
      ['버스 12종, 지역 17곳', '전기버스와 2층버스, 부르면 오는 콜버스까지 있습니다.'],
      ['철도도 놓습니다', '경전철, 대형 전철, 고속철, 화물 열차를 지상과 지하로 잇습니다. 지하역 안도 둘러볼 수 있습니다.'],
      ['계절과 날씨', '비, 눈, 한파에 따라 승객과 운행이 달라집니다.'],
      ['광고와 결제가 없습니다', '한국어와 영어로 즐길 수 있습니다.'],
    ],
    platforms: 'PC 브라우저, iPhone, iPad',
    links: [
      { label: 'PC에서 바로 하기', href: ROUTE_KING_PC_URL },
      { label: 'App Store', href: 'https://apps.apple.com/kr/app/id6849828840' },
    ],
    pending: 'Google Play 준비 중',
    dayAlt: '노선왕 게임 화면. 아파트와 도로, 버스 차고지가 있는 낮의 도시',
    toNight: '밤으로 바꾸기',
    toDay: '낮으로 바꾸기',
  },
  ourcut: {
    name: '아워컷',
    short: '자막에 힘을 준 영상 편집기',
    tagline: '자막부터 끝내는 영상 편집',
    lead: '자동자막과 용량 줄이기에 힘을 실은 맥과 윈도우용 영상 편집 프로그램입니다.',
    features: [
      ['받아쓰기도 내 컴퓨터 안에서', '영상과 목소리를 인터넷으로 보내지 않습니다.'],
      ['자막을 지우면 영상도 함께', '자막 목록에서 고른 말을 영상에서 바로 잘라 냅니다.'],
      ['자동 편집으로 초안까지', '흔들리거나 흐린 곳을 빼고 좋은 장면을 골라, 음악의 박자에 맞춰 이어 붙입니다.'],
      ['말하는 영상은 말만 남게', '오래 쉬는 곳과 틀려서 다시 말한 곳을 잘라 내고, 자막까지 넣습니다.'],
      ['화질을 지키면서 작게', '미리 압축해 보고 알맞은 설정을 찾습니다.'],
    ],
    platforms: 'Mac, Windows',
    links: [
      { label: 'Mac용 내려받기', href: OURCUT_DOWNLOAD_URL },
      { label: 'Windows용 내려받기 (시험판)', href: OURCUT_WINDOWS_URL },
    ],
    hint: [
      'Mac: M1 이상, macOS 26 이상',
      'Windows: 64비트 Windows 10 또는 11. 압축을 모두 푼 뒤 OurCut을 여세요. 처음에 파란 경고 창이 나오면 ‘추가 정보’를 누르고 ‘실행’을 누르면 됩니다.',
    ],
    captions: ['안녕하세요', '오늘은 자막을', '넣어 볼게요'],
  },
  about: {
    title: '직접 겪은 일에서 시작합니다',
    body: [
      '받아 적다 놓친 순간이 있어서 mallog24를 만들었습니다. 군대에서 45인승 버스를 1년 몰았고, 그 버스로 노선왕을 만들었습니다.',
      '제품을 쓰다 막히거나 바라는 점이 있으면 메일로 알려 주세요.',
    ],
    contact: '메일로 문의하기',
  },
  getTitle: '받기',
  contactHref: mailto('OURS 문의', '안녕하세요 OURS 팀,\n\n문의 유형(일반/비즈니스):\n문의 내용:\n'),
  footerLinks: [
    { label: 'mallog24 개인정보처리방침', href: LEGAL_URLS.ko.privacy },
    { label: 'mallog24 이용약관', href: LEGAL_URLS.ko.terms },
    { label: '회사 정책', href: LEGAL_URLS.ko.companyPolicy },
    { label: '노선왕 개인정보처리방침', href: ROUTE_KING_PRIVACY_URL },
    { label: '노선왕 고객지원', href: ROUTE_KING_SUPPORT_URL },
  ],
  business: [
    `상호: ${BUSINESS_NAME}`,
    `대표: ${process.env.NEXT_PUBLIC_REPRESENTATIVE_NAME || '김현우'}`,
    `사업자등록번호: ${BUSINESS_REG_NUMBER}`,
    `통신판매신고번호: ${process.env.NEXT_PUBLIC_ECOMMERCE_REG_NUMBER || '제 2026-경기광주-0442 호'}`,
    `사업장 주소: ${process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || '12735, 경기도 광주시 초월읍 무들로 28'}`,
    `대표자 전화번호: ${PHONE}`,
    `문의 이메일: ${EMAIL}`,
    `상표 출원번호: ${TRADEMARK_APPLICATION_NO}`,
    `저작권 등록번호: ${COPYRIGHT_KO}`,
  ],
}

const en = {
  locale: 'en',
  home: '/en',
  title: 'OURS - A one-person studio making apps, games and desktop software',
  description: 'OURS is a one-person studio behind mallog24 for voice notes, the bus company game Route King, and OurCut, a video editor for Mac and Windows.',
  nav: [
    { href: '#mallog24', label: 'mallog24' },
    { href: '#route-king', label: 'Route King' },
    { href: '#ourcut', label: 'OurCut' },
    { href: '#about', label: 'About' },
    { href: '#get', label: 'Get' },
  ],
  headline: ['One app, one game,', 'one video editor.'],
  intro: 'OURS is a one-person studio. A single developer works with AI to make apps, games and desktop software.',
  images: { bus: '/studio/bus-en.webp', city: '/studio/city-en.webp', night: '/studio/night-en.webp' },
  exampleNote: 'The mallog24 and OurCut pictures are illustrations.',
  mallog24: {
    name: 'mallog24',
    short: 'Upload a recording, get a tidy document',
    tagline: 'No more listening back',
    lead: 'mallog24 transcribes sermons, meetings and calls, corrects terms in context, and organizes the result into a document.',
    features: [
      ['Korean and English', 'Add the terms you use often and they are applied.'],
      ['Save as TXT or Word', 'Records stay in your account so you can open them again.'],
      ['Free', 'Sign in and use every feature without paying.'],
    ],
    platforms: 'Web, iPhone, Android',
    links: [
      { label: 'Start on the web', href: MALLOG24_URL },
      { label: 'App Store', href: APP_STORE_URL },
      { label: 'Google Play', href: PLAY_STORE_URL },
    ],
    more: [
      { label: 'More about mallog24', href: '/mallog24-en' },
      { label: 'Usage guide', href: '/mallog24-guide-en' },
    ],
    quote: '“Last week’s ad budget ran 15% over. Please share a revised plan again by next week.”',
    note: {
      title: 'Meeting summary',
      rows: [['Topic', 'Ad budget 15% over'], ['Decision', 'Share revised plan next week'], ['Follow-up', 'Reschedule the owner’s work']],
    },
  },
  routeKing: {
    name: 'Route King',
    short: 'Grow a city with buses and rail',
    tagline: 'Draw a route and the city grows',
    lead: 'Pick a depot, buy a bus, hire a driver and draw your first route. Neighborhoods with bus service grow faster.',
    features: [
      ['12 buses, 17 regions', 'Including electric buses, double-deckers and on-demand buses.'],
      ['Now with rail', 'Light rail, metro, high-speed and freight trains, elevated or underground. Step inside the underground stations.'],
      ['Seasons and weather', 'Rain, snow and cold snaps change demand and service.'],
      ['No ads, no purchases', 'Play in English or Korean.'],
    ],
    platforms: 'PC browser, iPhone, iPad',
    links: [
      { label: 'Play on PC', href: ROUTE_KING_PC_URL },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/id6849828840' },
    ],
    pending: 'Google Play coming soon',
    dayAlt: 'Route King gameplay: a city by day with apartments, roads and a bus depot',
    toNight: 'Switch to night',
    toDay: 'Switch to day',
  },
  ourcut: {
    name: 'OurCut',
    short: 'A caption-first video editor for Mac and Windows',
    tagline: 'Video editing that starts with captions',
    lead: 'OurCut is a video editor for Mac and Windows, built around automatic captions and smaller exports.',
    features: [
      ['Transcribes on your computer', 'Your video and voice are never sent over the internet.'],
      ['Cut video by its captions', 'Pick a line in the caption list and cut those words from the video.'],
      ['Auto edit makes the first cut', 'It leaves out shaky and blurry parts, picks good scenes and cuts them to the beat of your music.'],
      ['Talking videos, trimmed for you', 'It cuts long pauses and retakes, then adds the captions.'],
      ['Smaller files that hold quality', 'Test compression finds the right settings before export.'],
    ],
    platforms: 'Mac, Windows',
    links: [
      { label: 'Download for Mac', href: OURCUT_DOWNLOAD_URL },
      { label: 'Download for Windows (beta)', href: OURCUT_WINDOWS_URL },
    ],
    hint: [
      'Mac: M1 or later, macOS 26 or later',
      'Windows: 64-bit Windows 10 or 11. Extract the whole zip, then open OurCut. If a blue warning appears the first time, choose “More info”, then “Run anyway”.',
      'The app is in Korean.',
    ],
    captions: ['Hello', 'Today we’ll add', 'some captions'],
  },
  about: {
    title: 'It starts with something I lived through',
    body: [
      'I kept missing words while taking notes, so I made mallog24. I drove a 45-seat bus for a year in the army, and that bus became Route King.',
      'If you get stuck or have a request, please send an email.',
    ],
    contact: 'Send an email',
  },
  getTitle: 'Get',
  contactHref: mailto('Inquiry to OURS', 'Hello OURS team,\n\nInquiry type (general/business):\nInquiry details:\n'),
  footerLinks: [
    { label: 'mallog24 Privacy Policy', href: LEGAL_URLS.en.privacy },
    { label: 'mallog24 Terms of Service', href: LEGAL_URLS.en.terms },
    { label: 'Company Policy', href: LEGAL_URLS.en.companyPolicy },
    { label: 'Route King Privacy Policy', href: ROUTE_KING_PRIVACY_URL },
    { label: 'Route King Support', href: ROUTE_KING_SUPPORT_URL },
  ],
  business: [
    `Company Name: ${BUSINESS_NAME}`,
    `Representative: ${process.env.NEXT_PUBLIC_REPRESENTATIVE_NAME_EN || process.env.NEXT_PUBLIC_REPRESENTATIVE_NAME || 'Kim Hyunwoo'}`,
    `Business Registration No.: ${BUSINESS_REG_NUMBER}`,
    `E-commerce Registration No.: ${process.env.NEXT_PUBLIC_ECOMMERCE_REG_NUMBER || 'No. 2026-Gyeonggi Gwangju-0442'}`,
    `Business Address: ${process.env.NEXT_PUBLIC_BUSINESS_ADDRESS_EN || process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || '12735, 28 Mudeul-ro, Chowol-eup, Gwangju-si, Gyeonggi-do, Republic of Korea'}`,
    `Representative Phone: ${PHONE}`,
    `Contact Email: ${EMAIL}`,
    `Trademark Application No.: ${TRADEMARK_APPLICATION_NO}`,
    `Copyright Registration No.: ${COPYRIGHT_EN}`,
  ],
}

export const STUDIO_CONTENT = { ko, en }
