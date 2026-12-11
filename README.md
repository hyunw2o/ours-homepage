This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

## Environment Variables

Copy `.env.local.example` to `.env.local` and set values.

```bash
cp .env.local.example .env.local
```

- `NEXT_PUBLIC_MALLOG24_URL`: mallog24 service URL
  - if your mallog24 domain is not ready yet, temporarily use `https://mallog24.com`
- `NEXT_PUBLIC_BUSINESS_REG_NUMBER`: business registration number shown in footer and privacy page
- `NEXT_PUBLIC_BUSINESS_NAME`: company name shown in footer
- `NEXT_PUBLIC_LANDLINE_PHONE`: landline phone number shown in footer
- `NEXT_PUBLIC_REPRESENTATIVE_NAME`: representative name shown in footer and privacy page
- `NEXT_PUBLIC_BUSINESS_ADDRESS`: business address shown in footer and privacy page
- `NEXT_PUBLIC_ECOMMERCE_REG_NUMBER`: e-commerce registration number shown in footer (`통신판매업 신고 면제 대상` if exempt)

## Key Pages

- `/`: Korean homepage
- `/en`: English homepage
- `/mallog24`: mallog24 소개 페이지 (KR)
- `/mallog24-en`: mallog24 introduction page (EN)

## Legal Documents

법률 문서의 원본은 mallog24 웹(`https://www.mallog24.com`)입니다. 이 저장소에는 사본을 두지 않습니다.

- `/privacy`, `/privacy-en`, `/terms`, `/terms-en`, `/company-policy`, `/company-policy-en`은 `next.config.mjs`에서 같은 경로의 `www.mallog24.com`으로 308 영구 리다이렉트됩니다.
- 페이지 안의 링크는 `components/legalLinks.js`의 `LEGAL_URLS`로 원본 주소에 직접 연결합니다.
- 문구를 고칠 때는 darakbang-transcription 저장소의 `frontend/content/staticSiteContent.js`, `frontend/content/privacyPolicy.js`를 수정합니다.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Deploy on Cloudflare Pages

Vercel을 대체하는 정적 배포입니다.

- Build command: `npm run build:cloudflare`
- Build output directory: `out`
- 환경변수: 코드 기본값이 운영 값이므로 필수 항목은 없습니다.

보안 헤더와 법률 문서 리다이렉트는 `siteConfig.mjs` 한 곳에서 관리합니다. Vercel/`next start`에서는
`next.config.mjs`가, Cloudflare에서는 빌드 후 생성되는 `out/_headers`, `out/_redirects`가 같은 값을 적용합니다.
