// 보안 헤더와 리다이렉트의 단일 원본입니다.
// - Vercel/`next start`: next.config.mjs의 headers()/redirects()가 사용합니다.
// - Cloudflare Pages(정적 내보내기): scripts/write-cloudflare-files.mjs가 out/_headers, out/_redirects로 씁니다.

// 법률 문서 원본은 mallog24 웹(www.mallog24.com)에 있습니다. 이 사이트는 해당 경로로 영구 이동합니다.
export const LEGAL_DOC_BASE_URL = 'https://www.mallog24.com'
export const LEGAL_DOC_PATHS = [
  '/privacy',
  '/privacy-en',
  '/terms',
  '/terms-en',
  '/company-policy',
  '/company-policy-en',
]

export function buildLegalRedirects() {
  return LEGAL_DOC_PATHS.map((path) => ({
    source: path,
    destination: `${LEGAL_DOC_BASE_URL}${path}`,
    permanent: true,
  }))
}

export function buildSecurityHeaders({ isProduction }) {
  const scriptSrc = ["'self'", "'unsafe-inline'"]
  if (!isProduction) {
    scriptSrc.push("'unsafe-eval'")
  }

  const connectSrc = isProduction
    ? ["'self'", 'https:']
    : [
        "'self'",
        'https:',
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        'ws://localhost:3000',
        'ws://127.0.0.1:3000',
      ]

  const csp = [
    "default-src 'self'",
    `script-src ${scriptSrc.join(' ')}`,
    // 한글 글꼴(Pretendard) 스타일시트를 jsDelivr에서 불러옵니다. pages/_document.js 참고.
    "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data: https:",
    "media-src 'self' data: blob: https:",
    `connect-src ${connectSrc.join(' ')}`,
    "frame-src 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ')

  return [
    { key: 'Content-Security-Policy', value: csp },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
    { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },
    { key: 'X-DNS-Prefetch-Control', value: 'off' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ]
}
