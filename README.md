# 456tv Motion

**A Korean educational motion-reference site that pairs 61 short videos with the actual code that renders them.** The HTML is pre-built at build time with Node's own modules, so visitors cost nothing in server rendering or external AI API calls: the output is a fully static site with zero external runtime dependencies.

**Live site:** <https://rasin21.github.io/456tv-motion/>

## Run it

```bash
npm run build   # regenerate the static HTML
npm start       # serve it at http://localhost:4567
npm test        # check local links, assets and the 61-item count across the whole site
```

Node.js 22 or newer. No `npm install` is required — there are no third-party packages. If posters already exist, FFmpeg is not needed either.

To build exactly the way GitHub Pages does:

```bash
PUBLIC_ORIGIN='https://rasin21.github.io/456tv-motion' BASE_PATH='/456tv-motion' npm run build && npm test
```

## What's inside

- 61 individual example pages, each with MP4 playback and download
- A 60-second 456tv showreel in the home hero (web-size 1280×720 copy with a logo poster)
- Search, categories, sorting, a browser-saved list, and empty-result handling
- Per-item commentary, the actual render branch with full code, and the original study example kept on a separate tab
- An AI remix prompt generator (183 prompts) with copy-to-clipboard and text download, plus code copy
- Accessibility: visible focus, keyboard tab order, mobile menu, native video controls
- Guide, troubleshooting, about, privacy, terms, and a note on using the code and assets

## Operations and deployment

`site.config.json` holds the live Fanding, YouTube and contact values. Pushing to `main` runs `.github/workflows/pages.yml`, which builds the static site and publishes it to GitHub Pages using the public URL and the `/456tv-motion` base path; a local `npm run build` builds for `http://localhost:4567/` with `noindex`. `netlify.toml` is kept as an alternative deployment path. No ad scripts are implemented or enabled.

## Content accuracy and scope

All 61 V2 videos are 450 frames at 30 fps (15-second video track); items 14 and 54 are 1080×1920, the rest 1280×720, and some MP4 containers report about 15.061 s because of audio padding. Per-item purpose, edit points and caveats live in `content/v2-notes.mjs`; the 183 AI prompts live in `content/remix-prompts.mjs`. `public/downloads/456tv-motion-project.zip` carries the reproducible code and local demo assets (Remotion itself and `node_modules` are not included). The bundled demo media are for local study — replace them with your own assets before publishing commercially, and note that the terms for the code, the third-party packages and the images/videos are separate.

## License

MIT — see [LICENSE](LICENSE). Copyright (c) 2026 Jeongmin Na (rasin21).

The MIT license covers the source code and documentation of this project. Third-party packages (including Remotion), bundled fonts and the demo images and videos keep their own terms as described above.

---

# 456tv Motion

61개 영상과 실제 코드를 연결한 한국어 교육형 모션 레퍼런스 웹사이트입니다. Node 기본 모듈로 HTML을 미리 생성하므로 방문자에게 서버 렌더 비용이나 외부 AI API 비용이 발생하지 않습니다.

## 실행

이 폴더에서 `npm run build`, `npm start`를 실행하고 http://localhost:4567 을 엽니다. `npm test`는 전체 HTML의 로컬 링크와 자산, 61개 항목 수를 확인합니다. 별도 npm 패키지 설치는 필요하지 않습니다. 포스터가 이미 있으면 FFmpeg도 필요하지 않습니다.

## 포함 기능

- 61개 개별 예제 URL과 MP4 재생·다운로드
- 사용자가 제공한 456tv 60초 쇼릴을 홈페이지 히어로에서 재생(웹용 1280×720 사본과 로고 포스터 포함)
- 검색, 카테고리, 정렬, 브라우저 저장 목록, 빈 검색 결과 처리
- 항목별 해설, 실제 렌더 분기 및 전체 코드, 원본 학습 예제 구분
- 맞춤 AI 변형 요청문 생성·복사, 코드 복사와 텍스트 다운로드
- 팬딩 및 유튜브 연결, 강의·기업교육·AX 컨설팅·콘텐츠 제작 문의
- 이메일 초안 폼: 브라우저에서 메일 앱을 열며 실제 발송은 사용자가 수행
- 시작 가이드, 오류 해결, 소개, 개인정보 안내, 이용안내, 코드·소재 사용 안내
- 접근성 포커스, 키보드 탭, 모바일 메뉴, 네이티브 비디오 컨트롤

## 운영 설정과 배포

`site.config.json`에 팬딩, 유튜브, 확인된 문의 이메일을 반영했습니다. GitHub 저장소는 `rasin21/456tv-motion`, 공개 주소는 `https://rasin21.github.io/456tv-motion/`입니다. `main`에 푸시하면 `.github/workflows/pages.yml`이 정적 사이트를 빌드하고 GitHub Pages에 게시합니다. 빌드에서는 공개 URL과 `/456tv-motion` 경로를 사용하고 검색 색인을 허용합니다.

로컬 `npm run build`는 기존처럼 `http://localhost:4567/`용으로 빌드하며 noindex를 유지합니다. GitHub Pages와 같은 결과를 로컬에서 검사하려면 PowerShell에서 `$env:PUBLIC_ORIGIN='https://rasin21.github.io/456tv-motion'; $env:BASE_PATH='/456tv-motion'; npm run build; npm test`를 실행하세요. 이후 일반 로컬 미리보기로 돌아가려면 환경변수를 지우고 `npm run build`를 다시 실행합니다.

Netlify는 `netlify.toml`을 통한 대체 배포 방식으로 남겨두었습니다. 광고 스크립트는 구현·활성화하지 않았습니다. 애드센스 승인이나 수익은 보장하지 않습니다.

## 수익화 동선

무료 갤러리 → 개별 해설/코드 → 팬딩의 스킬·관련 자료 또는 메일 상담. 현재 팬딩에 별도 강의자료가 있다는 표현은 사용하지 않습니다. 코드 재판매나 임의 가격·후기·매출 수치를 웹사이트 상품 정보로 사용하지 않습니다. 팬딩 자료의 이용 조건은 해당 페이지의 현재 안내를 따릅니다.

## 콘텐츠 정확성

V2 영상 61개는 모두 450프레임·30fps(영상 트랙 15초)입니다. 14·54번은 1080×1920, 나머지는 1280×720입니다. 일부 MP4 컨테이너는 오디오 패딩으로 약 15.061초로 표시됩니다. 제공 사진·영상과 456tv 정보를 사용했으며, 22번은 실제 GIF, 23번은 실제 음량 RMS 시간 이력(FFT 아님), 31번은 ffprobe 측정값입니다. 실제 렌더 코드 PremiumDemo.tsx와 이전 원형 학습 예제는 별도 탭으로 구분합니다. API 단순화 및 대체 방식은 항목별 주의점에 명시합니다.

`content/v2-notes.mjs`에서 항목별 목적·수정 지점·주의점을, `content/remix-prompts.mjs`에서 AI 요청문 183개를 수정합니다. `scripts/build.mjs`는 영상 프로젝트가 있으면 소스와 out-v2의 결과를 복사하고 FFmpeg로 포스터를 갱신합니다. 독립 사이트 폴더에서는 content/source와 public/media의 저장본을 사용합니다. 실제 코드를 수정한 뒤에는 해당 MP4도 다시 렌더해야 합니다.

`public/downloads/456tv-motion-project.zip`에는 재현용 코드와 로컬 데모 자산이 들어 있습니다. Remotion 자체와 node_modules는 포함하지 않습니다. 코드와 외부 패키지 및 이미지·영상의 사용 범위는 구분해야 합니다. 다운로드 소재는 로컬 학습용이며 상업 게시 시 본인 소재로 교체하세요.
