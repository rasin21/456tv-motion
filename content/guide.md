
# 리모션 최종 실습집: 초보자·1인 사업자용 예제 모음

- 구성: 번호 · 구분 · 예제 이름 · 길이·크기 · 요약 표 + 예제별 설명과 코드
- 예시 내용(상품, 문구, 색, 레이아웃)과 코드는 모두 새로 작성했습니다. 원본 예제를 그대로 복사한 것이 아닙니다.
- 주의: 이 코드는 렌더링 테스트 전에 정리한 것입니다. 실행 중 오류가 나면 공식 문서(remotion.dev/docs)에서 해당 패키지의 옵션 이름을 먼저 확인하세요.

## 시작 전 한 번만 할 일

1. 프로젝트 만들기: Node.js 설치 후 터미널에서 리모션 프로젝트를 만듭니다.
2. `src/font.ts` 만들기: 한글 글꼴을 불러옵니다.

```tsx
// src/font.ts
import {loadFont} from '@remotion/fonts';

export const FONT = 'Pretendard';
loadFont({
  family: FONT,
  url: 'https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/woff2/PretendardVariable.woff2',
  weight: '45 920',
  format: 'woff2',
});
```

3. `src/Root.tsx` 만들기: 예제마다 `durationInFrames`(총 프레임 수)와 `width`, `height`만 바꿔 쓰면 됩니다. 기본값은 30fps 기준입니다.

```tsx
// src/Root.tsx
import {Composition} from 'remotion';
import {Scene} from './Scene';

export const RemotionRoot = () => (
  <Composition
    id="Scene"
    component={Scene}
    durationInFrames={180}
    fps={30}
    width={1280}
    height={720}
  />
);
```

4. 예제를 `src/Scene.tsx`에 붙여넣고 저장하면 미리보기에 바로 나옵니다.
5. 초 → 프레임 환산: `초 × 30`. 예를 들어 3초는 90프레임입니다.

## 전체 목록

| No. | 구분 | 예제 이름 | 길이 · 크기 | 설명 요약 |
|---|---|---|---|---|
| 01a | remotion 코어 | 이징 비교: 같은 거리, 다른 움직임 | 5초 · 1280×720 | 같은 거리를 세 가지 이징으로 움직여 차이를 눈으로 비교합니다 |
| 01b | remotion 코어 | 장면 순서 짜기: Series와 Sequence | 8초 · 1280×720 | Series로 장면을 차례로 놓고 Sequence로 자막을 겹쳐 넣습니다 |
| 01c | remotion 코어 | 사진·영상·소리 넣기 | 6초 · 1280×720 | 사진, 영상 클립, 배경음을 시간대별로 넣고 반짝이 점을 무작위 위치에 찍습니다 |
| S01 | 초보 필수 | 로고 인트로: 상호 로고가 튀어 오르기 | 3초 · 1280×720 | 원형 로고가 스프링으로 튀어 오르고 상호명이 아래에서 올라옵니다 |
| S02 | 초보 필수 | 한 줄 자막 페이드 인·아웃 | 4초 · 1280×720 | 자막이 서서히 나타났다가 사라지는 가장 기본적인 자막 움직임입니다 |
| S03 | 초보 필수 | 숫자 카운트업: 방문자 수가 올라가는 장면 | 5초 · 1280×720 | 0에서 1,280까지 숫자가 빠르게 올라가다 천천히 멈춥니다 |
| 02 | 전환 · 효과 | 장면 전환: 페이드와 밀기 | 7.7초 · 1280×720 | TransitionSeries로 장면 사이에 페이드와 오른쪽 밀기 전환을 넣습니다 |
| 03 | 전환 · 효과 | 따뜻한 빛 번짐: 필름 느낌 오버레이 | 6초 · 1280×720 | CSS 그라디언트 두 장을 화면 위로 천천히 지나가게 해 빛이 스치는 느낌을 냅니다 |
| 04 | 전환 · 효과 | 스포트라이트 광선: 회전하는 방사형 배경 | 6초 · 1280×720 | 회전하는 원뿔형 그라디언트로 쫙 퍼지는 광선 배경을 만듭니다 |
| 05a | 전환 · 효과 | 색감 필터 기초: CSS 필터 값 움직이기 | 5초 · 1280×720 | 색조, 채도, 밝기 필터 값을 프레임마다 바꿔 색이 변하는 장면을 만듭니다 |
| 05b | 전환 · 효과 | 색감 레시피 3종 비교 | 6초 · 1280×720 | 따뜻한 색, 차가운 색, 흑백 필터를 나란히 놓고 비교합니다 |
| 06 | 전환 · 효과 | 잔상 모션: 빠르게 지나가는 카드 | 6초 · 1280×720 | 같은 카드를 조금씩 늦게 그려 빠른 움직임의 잔상을 만듭니다 |
| 07 | 전환 · 효과 | 흔들리는 자연스러운 움직임: 노이즈 | 6초 · 1280×720 | Math.random 대신 노이즈 값을 써서 부드럽게 흔들리는 스티커를 만듭니다 |
| 08 | 움직임 · 도형 | 선이 그려지는 경로 애니메이션 | 6초 · 1280×720 | 곡선이 처음부터 끝까지 그려지며 화살표 방향을 알려 줍니다 |
| 09 | 움직임 · 도형 | 기본 도형 조합: 별점과 하트 | 6초 · 1280×720 | 별, 하트, 원을 순서대로 튀어 오르게 해서 리뷰 장면을 만듭니다 |
| 10 | 움직임 · 도형 | 종이 카드 3D 회전: CSS 원근감 | 6초 · 1280×720 | 카드 세 장이 Y축으로 돌며 입체감을 주는 장면입니다 |
| 11 | 움직임 · 도형 | 여러 속성을 한 번에 보간: 직접 만든 스타일 보간 | 5초 · 1280×720 | 위치, 모서리, 색을 한 번에 바꾸는 작은 보간 함수를 직접 만듭니다 |
| 12 | 움직임 · 도형 | 손으로 그린 밑줄: 강조 표시 | 6초 · 1280×720 | 문장 아래에 손글씨 느낌의 밑줄이 그어지며 핵심 단어를 강조합니다 |
| 13 | 글자 · 자막 | 단어 하나씩 색이 켜지는 자막 박스 | 6초 · 1280×720 | 단어가 차례로 노란 박스에 채워지는 짧은 자막을 만듭니다 |
| 14 | 글자 · 자막 | 단어 타이밍 자막: 쇼츠식 짧은 자막 | 6초 · 1080×1920 | 단어 시작 시간표를 읽어 세로 화면에 짧은 자막을 차례로 띄웁니다 |
| 15 | 글자 · 자막 | 글자 크기 자동 맞춤: 긴 제목도 한 줄에 | 6초 · 1280×720 | 글자 수에 따라 글자 크기를 계산해 항상 한 줄에 들어가게 합니다 |
| 16 | 글자 · 자막 | 구글 폰트 한 줄로 쓰기 | 5초 · 1280×720 | 구글 폰트를 import 한 줄로 불러와 손글씨 느낌의 제목을 만듭니다 |
| 17 | 글자 · 자막 | 내 폰트 파일 불러오기: 브랜드 폰트 | 5초 · 1280×720 | public 폴더의 폰트 파일을 직접 등록해 브랜드 글꼴로 씁니다 |
| 18 | 글자 · 자막 | 이모지 바운스: 말풍선 감정 표현 | 5초 · 1280×720 | 이모지가 스프링으로 튀어 오르며 감정을 표현합니다 |
| 19 | 글자 · 자막 | 마우스 커서 클릭 시뮬레이션 | 5초 · 1280×720 | 커서가 버튼으로 이동해 누르면 파문이 퍼지는 사용법 설명 장면입니다 |
| 20 | 움직임 · 도형 | 키프레임 타임라인: 여러 값을 시간표로 관리 | 5초 · 1280×720 | 위치와 투명도를 키프레임 표로 적어 한 번에 계산합니다 |
| 21 | 움직임 · 도형 | 체크 도장 찍기: SVG 아이콘 등장 | 5초 · 1280×720 | 체크 표시가 도장처럼 튀어나오며 완료 상태를 보여 줍니다 |
| 22 | 미디어 · 소리 | GIF 재생: 움직이는 커피 짤 넣기 | 5초 · 1280×720 | GIF를 영상 타임라인에 맞춰 재생합니다 |
| 23 | 미디어 · 소리 | 오디오 막대 그래프: 음악에 맞춘 비주얼라이저 | 8초 · 1280×720 | 배경음악의 주파수 값을 읽어 막대 그래프로 그립니다 |
| 24 | 미디어 · 소리 | 효과음 넣기: 메뉴가 바뀔 때 띵 | 8초 · 1280×720 | 장면이 바뀔 때마다 짧은 효과음을 정확한 프레임에 넣습니다 |
| 25 | 3D · 분석 | 3D 장면: 돌아가는 상자 | 5초 · 1280×720 | three.js 상자를 리모션 화면 안에서 천천히 돌립니다 |
| 27 | 미디어 · 소리 | 영상 자르기와 속도 조절: 강의 녹화본 편집 | 6초 · 1280×720 | 영상 앞뒤를 잘라 내고 재생 속도와 소리 크기를 프레임마다 조절합니다 |
| 31 | 미디어 · 소리 | 영상 정보 읽기: 길이, 해상도, fps 확인 | 해당 없음 (Node 스크립트) | 영상을 열지 않고 길이와 해상도, fps만 빠르게 읽는 스크립트입니다 |
| 41 | 캐릭터로 만들기 | 떨어져 착지하는 마스코트: 찌그러짐 연출 | 6초 · 1280×720 | 마스코트가 위에서 떨어져 바닥에 닿을 때 납작해졌다가 돌아옵니다 |
| 42 | 캐릭터로 만들기 | 숨 쉬는 대기 동작과 감정 표시 | 6초 · 1280×720 | 가만히 있어도 숨 쉬고 깜빡이며, 머리 위에 느낌표, 물음표, 하트가 차례로 뜹니다 |
| 43 | 캐릭터로 만들기 | 포물선 점프로 가로지르기 | 6초 · 1280×720 | 마스코트가 세 번 통통 튀며 화면을 가로질러 이동합니다 |
| 44 | 캐릭터로 만들기 | 패럴랙스 배경: 층마다 다른 속도로 움직이기 | 6초 · 1280×720 | 먼 산, 도시, 앞 언덕이 서로 다른 속도로 흘러 깊이감을 만듭니다 |
| 45 | 캐릭터로 만들기 | 프로필 카드가 뒤집히며 등장 | 6초 · 1280×720 | 옆으로 누운 프로필 카드가 뒤집혀 정면을 보고, 이름이 한 글자씩 나옵니다 |
| 46 | 캐릭터로 만들기 | 연결 네트워크: 캐릭터 여럿을 선으로 잇기 | 6초 · 1280×720 | 캐릭터 여덟 명이 차례로 나타나 선으로 이어지고, 가운데 허브와 연결됩니다 |
| 47 | 캐릭터로 만들기 | 스티커 효과 비교: 흰 테두리, 그림자, 금빛 후광 | 6초 · 1280×720 | 같은 마스코트에 세 가지 효과를 걸어 나란히 비교합니다 |
| 51 | 제품 광고 만들기 | 빵집 오픈 히어로: 제품이 솟아오르는 첫 장면 | 6초 · 1280×720 | 크루아상이 아래에서 튀어 오르고 뒤에서 동심원이 퍼지며 상호명이 양옆에서 들어옵니다 |
| 52 | 제품 광고 만들기 | 메뉴 슬라이더: 제품마다 배경색이 바뀌는 캐러셀 | 8초 · 1280×720 | 식빵, 크루아상, 쿠키가 옆으로 넘어오며 가운데 제품만 크게 보이고 배경색이 바뀝니다 |
| 53 | 제품 광고 만들기 | 특징 콜아웃: 제품에서 선이 뻗어 나가는 설명 | 6초 · 1280×720 | 쿠키 제품 위의 점에서 선이 그려지며 세 가지 특징이 하나씩 붙습니다 |
| 54 | 제품 광고 만들기 | 세로 쇼츠 메뉴 광고: 박자에 맞춘 세 줄 | 6.7초 · 1080×1920 | 세로 화면에 세 단어가 0.5초 간격으로 튀어 나오고 마지막에 메뉴 사진이 나옵니다 |
| 55 | 제품 광고 만들기 | 가격표와 할인 스탬프 | 6초 · 1280×720 | 가격표가 흔들리며 내려오고, 옛 가격에 줄이 그어진 뒤 새 가격이 쾅 찍힙니다 |
| 56 | 제품 광고 만들기 | 사장님 추천 한마디: 자막바와 타자 효과 | 7초 · 1280×720 | 제품 옆에서 추천 문구가 한 글자씩 나오고 하단에 소개 자막바가 펼쳐집니다 |
| 57 | 제품 광고 만들기 | 3D 쇼케이스: 제품 세 개가 돌아가며 가운데로 | 6초 · 1280×720 | 세 제품 카드가 원형으로 돌며 앞에 온 제품이 가장 선명하게 보입니다 |
| B01 | 1인 사업자 홍보 | 영업시간·위치 안내 자막바 | 5초 · 1280×720 | 하단 자막바가 펼쳐지며 영업시간과 주소를 보여 줍니다 |
| B02 | 1인 사업자 홍보 | 예약·문의 엔드카드: 마지막 행동 유도 버튼 | 5초 · 1280×720 | 마지막 장면에 전화번호 버튼이 튀어나오고 누르는 효과가 한 번 들어갑니다 |
| B03 | 1인 사업자 홍보 | 전후 비교 슬라이더 | 5초 · 1280×720 | 전과 후 사진 사이 선이 좌우로 움직이며 차이를 보여 줍니다 |
| B04 | 1인 사업자 홍보 | 리뷰 별점: 별이 하나씩 채워지는 후기 | 5초 · 1280×720 | 별 다섯 개가 차례로 채워지고 후기 문장이 나옵니다 |
| B05 | 1인 사업자 홍보 | 오늘의 메뉴 리스트: 이름과 가격이 한 줄씩 | 6초 · 1280×720 | 메뉴 이름과 가격이 위에서부터 한 줄씩 등장합니다 |
| C01 | 1인 대표·컨설턴트 | 인용구 카드: 고객 한마디 강조 | 6초 · 1280×720 | 따옴표가 먼저 나오고 문장이 단어 단위로 떠오릅니다 |
| C02 | 1인 대표·컨설턴트 | 성장 막대 그래프: 매출이 자라는 차트 | 6초 · 1280×720 | 연도별 막대가 아래에서 차례로 자라고 숫자가 함께 올라갑니다 |
| C03 | 1인 대표·컨설턴트 | 3단계 프로세스: 1 → 2 → 3 | 6초 · 1280×720 | 세 단계가 왼쪽에서 차례로 나오고 사이를 화살표가 잇습니다 |
| C04 | 1인 대표·컨설턴트 | 체크리스트: 항목마다 체크 표시 | 6초 · 1280×720 | 점검 항목이 하나씩 나오고 완료된 항목에 체크 표시가 찍힙니다 |
| D01 | 운영 습관 | 입력값 분리: 가게마다 글자만 바꾸기 | - | 상호명, 가격, 사진 주소를 맨 위 상수로 빼 두면 복사해서 여러 가게 영상을 만들 수 있습니다 |
| D02 | 운영 습관 | 브랜드 색 상수 파일 | - | 주 색과 보조 색을 한 파일에 모아 모든 영상의 분위기를 통일합니다 |
| D03 | 운영 습관 | 가로·세로 크기 맞추기 | - | 유튜브는 가로 1920×1080, 쇼츠·릴스는 세로 1080×1920으로 Root 설정만 바꿉니다 |
| D04 | 운영 습관 | 완성본 저장: 렌더링 명령 | - | 터미널 명령 한 줄로 mp4 파일을 만듭니다 |
| D05 | 운영 습관 | 올리기 전 점검표 | - | 소리를 끄고 봐도 전달되는지, 글자가 화면 밖으로 나가지 않는지 확인합니다 |

---

## 01a. 이징 비교: 같은 거리, 다른 움직임

같은 시작점과 도착점을 주고 `easing`만 바꾸면 움직임의 느낌이 어떻게 달라지는지 보여 줍니다. 로고 등장, 버튼 움직임을 만들 때 기본 감각으로 쓰입니다.

핵심 API: `interpolate(frame, 입력구간, 출력구간, {easing})`, `Easing.linear / Easing.out / Easing.inOut`

```tsx
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const ROWS = [
  {name: '일정한 속도', easing: Easing.linear, color: '#f79009'},
  {name: '처음에 빠르게', easing: Easing.out(Easing.cubic), color: '#12b76a'},
  {name: '끝에서 천천히', easing: Easing.inOut(Easing.quad), color: '#7a5af8'},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#101828', color: '#fff', fontFamily: FONT, padding: 80}}>
      <div style={{fontSize: 56, fontWeight: 800}}>이징 비교</div>
      {ROWS.map((row) => {
        const x = interpolate(frame, [30, 120], [0, 880], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: row.easing,
        });
        return (
          <div key={row.name} style={{marginTop: 56}}>
            <div style={{fontSize: 30, opacity: 0.8}}>{row.name}</div>
            <div style={{position: 'relative', width: 960, height: 36, marginTop: 12, borderRadius: 18, background: '#1d2939'}}>
              <div style={{position: 'absolute', left: x, top: 0, width: 36, height: 36, borderRadius: 18, background: row.color}} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
```

---

## 01b. 장면 순서 짜기: Series와 Sequence

장면은 `Series`로 이어 붙이고, 중간에 잠깐 나오는 요소는 `Sequence`로 시작 시점을 정합니다. `Freeze`와 `Loop`도 같은 방식으로 쓰입니다.

핵심 API: `<Series>`, `<Series.Sequence durationInFrames>`, `<Sequence from durationInFrames>`

```tsx
import {AbsoluteFill, Sequence, Series} from 'remotion';
import {FONT} from './font';

const Card = ({title, color}: {title: string; color: string}) => (
  <AbsoluteFill
    style={{background: color, color: '#fff', fontFamily: FONT, fontSize: 96, fontWeight: 800, justifyContent: 'center', alignItems: 'center'}}
  >
    {title}
  </AbsoluteFill>
);

export const Scene = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Series>
      <Series.Sequence durationInFrames={60}>
        <Card title="오픈 준비" color="#b54708" />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <Card title="오늘의 메뉴" color="#175cd3" />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <Card title="찾아오는 길" color="#067647" />
      </Series.Sequence>
    </Series>
    <Sequence from={200} durationInFrames={40}>
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 60}}>
        <div style={{fontFamily: FONT, color: '#fff', fontSize: 40, background: 'rgba(0,0,0,0.6)', padding: '12px 24px', borderRadius: 12}}>
          200프레임부터 나오는 자막
        </div>
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);
```

Root 설정: `durationInFrames={240}`

---

## 01c. 사진·영상·소리 넣기

사진은 `Img`, 영상은 `OffthreadVideo`, 소리는 `Audio`를 씁니다. 파일은 프로젝트의 `public` 폴더에 넣고 `staticFile`로 불러옵니다. `random(seed)`는 같은 이름이면 항상 같은 값을 줍니다.

핵심 API: `staticFile()`, `<Img>`, `<OffthreadVideo trimBefore>`, `<Audio volume>`, `random()`

```tsx
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, random, staticFile} from 'remotion';

const SPARKS = Array.from({length: 14}, (_, i) => ({
  left: random(`sx${i}`) * 1280,
  top: random(`sy${i}`) * 720,
}));

export const Scene = () => (
  <AbsoluteFill style={{background: '#fff'}}>
    <Sequence durationInFrames={90}>
      <Img src={staticFile('images/bakery.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </Sequence>
    <Sequence from={90} durationInFrames={90}>
      <OffthreadVideo src={staticFile('videos/oven.mp4')} trimBefore={30} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </Sequence>
    {SPARKS.map((s, i) => (
      <div key={i} style={{position: 'absolute', left: s.left, top: s.top, width: 10, height: 10, borderRadius: 5, background: '#fde68a'}} />
    ))}
    <Audio src={staticFile('audio/bgm.mp3')} volume={0.4} />
  </AbsoluteFill>
);
```

준비물: `public/images/bakery.jpg`, `public/videos/oven.mp4`, `public/audio/bgm.mp3`

---

## S01. 로고 인트로: 상호 로고가 튀어 오르기

1인 가게의 첫 화면에 쓰기 좋은 3초 인트로입니다. 스프링은 튀는 느낌을 줄 때, 보간은 글자가 올라오는 느낌을 줄 때 씁니다.

핵심 API: `spring({frame, fps, config})`, `interpolate`

```tsx
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame, fps, config: {damping: 12, stiffness: 140}});
  const textIn = interpolate(frame, [20, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#fdf6ec', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div
        style={{
          width: 220, height: 220, borderRadius: 110, background: '#b54708',
          transform: `scale(${pop})`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontSize: 84, fontWeight: 800,
        }}
      >
        모
      </div>
      <div style={{marginTop: 36, fontSize: 64, fontWeight: 800, color: '#3a2a1a', opacity: textIn, transform: `translateY(${(1 - textIn) * 20}px)`}}>
        동네 빵집 모닝롤
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={90}`

---

## S02. 한 줄 자막 페이드 인·아웃

자막 하나를 0.5초 페이드인, 3초 유지, 0.5초 페이드아웃으로 처리합니다. 입력 구간과 출력 구간의 개수를 같게 맞추는 것이 핵심입니다.

핵심 API: `interpolate`의 다중 구간 입력

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 105, 120], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{background: '#1d2939', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontFamily: FONT, color: '#fff', fontSize: 60, fontWeight: 700, opacity}}>
        오늘 구운 빵은 오전 10시에 나와요
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={120}`

---

## S03. 숫자 카운트업: 방문자 수가 올라가는 장면

매출, 방문자, 예약 수처럼 숫자를 강조할 때 씁니다. 숫자는 소수점이 나오면 어색하므로 `Math.round`로 감쌉니다.

핵심 API: `interpolate`에 `Easing.out` 적용, `toLocaleString`

```tsx
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const value = Math.round(
    interpolate(frame, [0, 90], [0, 1280], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }),
  );

  return (
    <AbsoluteFill style={{background: '#0b3d2e', color: '#fff', fontFamily: FONT, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontSize: 36, opacity: 0.8}}>이번 주 방문 고객</div>
      <div style={{fontSize: 160, fontWeight: 800}}>{value.toLocaleString('ko-KR')}명</div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 02. 장면 전환: 페이드와 밀기

장면 사이에 `TransitionSeries.Transition`을 넣으면 전환이 생깁니다. 전환 시간만큼 앞뒤 장면이 겹치므로 전체 길이는 장면 길이의 합에서 전환 길이를 뺀 값입니다.

핵심 API: `TransitionSeries`, `linearTiming`, `fade()`, `slide()`

```tsx
import {AbsoluteFill} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';

const Slide = ({bg, text}: {bg: string; text: string}) => (
  <AbsoluteFill style={{background: bg, justifyContent: 'center', alignItems: 'center', color: '#fff', fontSize: 88, fontWeight: 800}}>
    {text}
  </AbsoluteFill>
);

export const Scene = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={90}><Slide bg="#0b3d2e" text="아침 빵" /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 20})} />
    <TransitionSeries.Sequence durationInFrames={90}><Slide bg="#5b2a86" text="점심 세트" /></TransitionSeries.Sequence>
    <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: 20})} />
    <TransitionSeries.Sequence durationInFrames={90}><Slide bg="#9a3412" text="마감 할인" /></TransitionSeries.Sequence>
  </TransitionSeries>
);
```

Root 설정: `durationInFrames={230}` (270 - 전환 20 x 2)

---

## 03. 따뜻한 빛 번짐: 필름 느낌 오버레이

패키지 없이 `radial-gradient`와 `mix-blend-mode: screen`만으로 빛이 번지는 효과를 만듭니다. 오프닝 타이틀이나 챕터 전환에 어울립니다.

핵심 API: `radial-gradient`, `mixBlendMode`, `interpolate`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const flare = (x: number, alpha: number) => (
  <div
    style={{
      position: 'absolute', top: -200, left: x, width: 900, height: 1200,
      background: `radial-gradient(ellipse at center, rgba(255,190,90,${alpha}), rgba(255,140,40,0) 60%)`,
      mixBlendMode: 'screen', transform: 'rotate(18deg)',
    }}
  />
);

export const Scene = () => {
  const frame = useCurrentFrame();
  const x1 = interpolate(frame, [0, 180], [-300, 1500]);
  const x2 = interpolate(frame, [0, 180], [-900, 900]);

  return (
    <AbsoluteFill style={{background: '#1a1208', overflow: 'hidden'}}>
      {flare(x1, 0.9)}
      {flare(x2, 0.5)}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: FONT, color: '#fff', fontSize: 92, fontWeight: 800}}>
        따뜻한 오후
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 04. 스포트라이트 광선: 회전하는 방사형 배경

공지, 할인, 강조 문구 뒤에 깔면 주목도가 올라갑니다. 광선은 큰 정사각형을 중앙에 두고 회전시키면 됩니다. 화면 밖까지 덮이도록 크기를 넉넉히 잡습니다.

핵심 API: `repeating-conic-gradient`, `rotate`

```tsx
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#7c2d12', overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute', left: '50%', top: '50%', width: 2400, height: 2400,
          marginLeft: -1200, marginTop: -1200,
          background: 'repeating-conic-gradient(from 0deg, #fdba74 0deg 6deg, transparent 6deg 18deg)',
          transform: `rotate(${frame * 1.2}deg)`,
        }}
      />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: FONT, color: '#fff', fontSize: 110, fontWeight: 900}}>
        오늘만 1+1
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 05a. 색감 필터 기초: CSS 필터 값 움직이기

CSS `filter` 속성을 숫자로 바꾸면 색감이 실시간으로 움직입니다. 사진 위에 올려도 같은 방식으로 적용됩니다.

핵심 API: `filter: hue-rotate() saturate() brightness()`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const hue = interpolate(frame, [0, 150], [0, 360]);
  const saturate = interpolate(frame, [0, 75, 150], [0.4, 1.8, 0.4]);
  return (
    <AbsoluteFill style={{background: '#fff', justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          width: 640, height: 360, borderRadius: 32,
          background: 'linear-gradient(120deg, #f97316, #facc15, #22c55e)',
          filter: `hue-rotate(${hue}deg) saturate(${saturate})`,
        }}
      />
      <div style={{fontFamily: FONT, fontSize: 48, fontWeight: 800, marginTop: 32}}>색감이 바뀌는 중</div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 05b. 색감 레시피 3종 비교

필터 문자열을 배열로 관리하면 같은 소재를 여러 분위기로 바꿔 볼 수 있습니다. 브랜드마다 색 톤을 하나로 정해 두면 영상마다 분위기가 통일됩니다.

핵심 API: 필터 배열 + `map`

```tsx
import {AbsoluteFill} from 'remotion';
import {FONT} from './font';

const LOOKS = [
  {name: '따뜻하게', filter: 'sepia(0.35) saturate(1.3) brightness(1.05)'},
  {name: '차갑게', filter: 'hue-rotate(190deg) saturate(0.9) contrast(1.1)'},
  {name: '흑백', filter: 'grayscale(1) contrast(1.15)'},
];

export const Scene = () => (
  <AbsoluteFill style={{background: '#f2f4f7', flexDirection: 'row', gap: 24, padding: 48}}>
    {LOOKS.map((look) => (
      <div key={look.name} style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 16}}>
        <div
          style={{
            flex: 1, borderRadius: 24,
            background: 'radial-gradient(circle at 30% 30%, #fde68a, #fb7185 60%, #3730a3)',
            filter: look.filter,
          }}
        />
        <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 800, textAlign: 'center'}}>{look.name}</div>
      </div>
    ))}
  </AbsoluteFill>
);
```

Root 설정: `durationInFrames={180}`

---

## 06. 잔상 모션: 빠르게 지나가는 카드

리모션의 모션 블러 패키지 없이, 이전 위치의 복사본을 흐리게 겹쳐 잔상을 만드는 방법입니다. 카드, 아이콘, 로고가 빠르게 지나갈 때 쓰면 좋습니다.

핵심 API: 같은 요소를 `frame - i`로 여러 번 그리기

```tsx
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const TRAIL = 6;

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#0f172a', overflow: 'hidden'}}>
      {Array.from({length: TRAIL}, (_, i) => {
        const x = interpolate(frame - i * 1.5, [0, 60], [-200, 1400], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.inOut(Easing.cubic),
        });
        return (
          <div
            key={i}
            style={{
              position: 'absolute', top: 280, left: x, width: 160, height: 160, borderRadius: 32,
              background: '#2e90fa', opacity: 1 - i / TRAIL,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={90}`

---

## 07. 흔들리는 자연스러운 움직임: 노이즈

`Math.random()`은 프레임마다 값이 튀어서 떨립니다. `noise2D`는 이웃한 프레임 값이 서로 이어지므로 손으로 들고 있는 듯한 자연스러운 흔들림을 만듭니다.

핵심 API: `noise2D(seed, x, y)` from `@remotion/noise`

```tsx
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {noise2D} from '@remotion/noise';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const dx = noise2D('sx', frame * 0.02, 0) * 40;
  const dy = noise2D('sy', 0, frame * 0.02) * 40;
  const rot = noise2D('sr', frame * 0.01, 0) * 8;

  return (
    <AbsoluteFill style={{background: '#fef3c7', justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          padding: '24px 40px', borderRadius: 28, background: '#fff', fontFamily: FONT,
          fontSize: 56, fontWeight: 800, boxShadow: '0 16px 40px rgba(0,0,0,0.15)',
          transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)`,
        }}
      >
        오늘도 좋은 하루
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 08. 선이 그려지는 경로 애니메이션

SVG `path`에 `pathLength={1}`을 주면 길이를 0~1로 다룰 수 있습니다. `strokeDashoffset`을 1에서 0으로 줄이면 선이 그려집니다.

핵심 API: `pathLength`, `strokeDasharray`, `strokeDashoffset`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const Scene = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#f8fafc', justifyContent: 'center', alignItems: 'center'}}>
      <svg width={1000} height={500} viewBox="0 0 1000 500">
        <path
          d="M 60 420 C 260 60, 720 60, 940 380"
          pathLength={1}
          fill="none"
          stroke="#12b76a"
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={1}
          strokeDashoffset={1 - progress}
        />
      </svg>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={120}`

---

## 09. 기본 도형 조합: 별점과 하트

`@remotion/shapes`의 도형 컴포넌트를 쓰면 SVG 경로를 직접 계산하지 않아도 됩니다. 도형 옵션 이름은 공식 문서에서 한 번 확인하세요.

핵심 API: `<Star>`, `<Heart>`, `<Circle>` from `@remotion/shapes`

```tsx
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Star, Heart, Circle} from '@remotion/shapes';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = (delay: number) => spring({frame: frame - delay, fps, config: {damping: 10}});

  return (
    <AbsoluteFill style={{background: '#fff', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{display: 'flex', gap: 48, alignItems: 'center'}}>
        <div style={{transform: `scale(${pop(0)})`}}><Star width={160} height={160} points={5} fill="#f79009" /></div>
        <div style={{transform: `scale(${pop(10)})`}}><Star width={160} height={160} points={5} fill="#f79009" /></div>
        <div style={{transform: `scale(${pop(20)})`}}><Star width={160} height={160} points={5} fill="#f79009" /></div>
      </div>
      <div style={{display: 'flex', gap: 48, marginTop: 40, alignItems: 'center'}}>
        <div style={{transform: `scale(${pop(30)})`}}><Heart width={120} height={120} fill="#f04438" /></div>
        <div style={{transform: `scale(${pop(40)})`}}><Circle radius={60} fill="#2e90fa" /></div>
      </div>
      <div style={{marginTop: 40, fontSize: 56, fontWeight: 800, opacity: pop(50)}}>재방문하고 싶어요</div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 10. 종이 카드 3D 회전: CSS 원근감

WebGL 없이 CSS `perspective`와 `rotateY`만으로 입체감을 줍니다. 가게 메뉴판 여러 장을 넘기는 연출에 쓰기 좋습니다.

핵심 API: `perspective`, `transformStyle: 'preserve-3d'`, `rotateY`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const CARDS = [
  {color: '#1d4ed8', label: '커피'},
  {color: '#be123c', label: '디저트'},
  {color: '#15803d', label: '샌드위치'},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  const angle = interpolate(frame, [0, 180], [0, 360]);
  return (
    <AbsoluteFill style={{background: '#f5f5f4', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{perspective: 1200, width: 420, height: 520, position: 'relative'}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `rotateY(${angle}deg)`}}>
          {CARDS.map((card, i) => (
            <div
              key={card.label}
              style={{
                position: 'absolute', inset: 0, borderRadius: 28, background: card.color, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, fontWeight: 800,
                transform: `rotateY(${i * 120}deg) translateZ(260px)`,
              }}
            >
              {card.label}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 11. 여러 속성을 한 번에 보간: 직접 만든 스타일 보간

`interpolate`는 숫자 하나씩만 다룹니다. 위치, 모서리 둥글기, 색을 같이 바꾸려면 값을 나눠서 같은 진행률로 계산합니다. 작은 함수로 만들어 두면 재사용할 수 있습니다.

핵심 API: `interpolate`, `interpolateColors`

```tsx
import {AbsoluteFill, interpolate, interpolateColors, useCurrentFrame} from 'remotion';

const FROM = {x: -300, radius: 0, color: '#ffd166'};
const TO = {x: 300, radius: 120, color: '#ef4444'};

export const Scene = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const x = FROM.x + (TO.x - FROM.x) * t;
  const radius = FROM.radius + (TO.radius - FROM.radius) * t;
  const color = interpolateColors(frame, [0, 60], [FROM.color, TO.color]);

  return (
    <AbsoluteFill style={{background: '#111827', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{width: 260, height: 260, borderRadius: radius, background: color, transform: `translateX(${x}px)`}} />
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 12. 손으로 그린 밑줄: 강조 표시

패키지 없이 SVG 곡선과 `pathLength`로 밑줄을 그립니다. 판서하듯 강조하는 장면에 맞습니다.

핵심 API: SVG `path` + `strokeDashoffset`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [20, 80], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#fffbeb', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{position: 'relative', fontSize: 84, fontWeight: 800, color: '#1c1917'}}>
        재료는 <span style={{position: 'relative'}}>국산 밀가루</span>만 씁니다
        <svg width="100%" height="40" viewBox="0 0 900 40" preserveAspectRatio="none" style={{position: 'absolute', left: 0, bottom: -18, width: '100%'}}>
          <path
            d="M5 25 Q 220 8 430 22 T 895 14"
            pathLength={1}
            fill="none"
            stroke="#f04438"
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={1}
            strokeDashoffset={1 - p}
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 13. 단어 하나씩 색이 켜지는 자막 박스

줄 단위가 아니라 단어 단위로 강조 박스를 옮깁니다. 말하는 속도에 맞춰 `FRAMES_PER_WORD`만 바꾸면 됩니다.

핵심 API: 단어 배열 + 현재 프레임 비교

```tsx
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const WORDS = ['지금', '들르시면', '따뜻한', '빵을', '드려요'];
const FRAMES_PER_WORD = 12;

export const Scene = () => {
  const frame = useCurrentFrame();
  const active = Math.min(WORDS.length - 1, Math.floor(frame / FRAMES_PER_WORD));
  return (
    <AbsoluteFill style={{background: '#312e81', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, maxWidth: 1000, justifyContent: 'center'}}>
        {WORDS.map((word, i) => (
          <span
            key={word}
            style={{
              fontSize: 72, fontWeight: 800, padding: '6px 18px', borderRadius: 14,
              color: i === active ? '#1e1b4b' : '#c7d2fe',
              background: i === active ? '#facc15' : 'transparent',
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={90}`

---

## 14. 단어 타이밍 자막: 쇼츠식 짧은 자막

음성 인식 결과처럼 시작 시간이 적힌 단어 목록을 입력으로 받습니다. 이 목록은 직접 적어도 되고, 자막 생성 도구의 결과를 붙여도 됩니다. 세로 쇼츠 화면이므로 Root 크기를 1080×1920으로 맞춥니다.

핵심 API: 프레임 구간 배열, `Sequence` 없이 현재 프레임으로 찾기

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const CAPTIONS = [
  {text: '오늘 아침', from: 0, to: 40},
  {text: '갓 구운 식빵', from: 40, to: 90},
  {text: '천 원 할인!', from: 90, to: 150},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  const current = CAPTIONS.find((c) => frame >= c.from && frame < c.to);
  const local = current ? frame - current.from : 0;
  const pop = interpolate(local, [0, 8], [0.8, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#0c0a09', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 260}}>
      {current && (
        <div
          style={{
            fontFamily: FONT, fontSize: 96, fontWeight: 900, color: '#fff', background: '#f97316',
            padding: '18px 36px', borderRadius: 20, transform: `scale(${pop})`,
          }}
        >
          {current.text}
        </div>
      )}
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`, `width={1080}`, `height={1920}`

---

## 15. 글자 크기 자동 맞춤: 긴 제목도 한 줄에

긴 강의 제목이나 메뉴 이름을 넣을 때 화면 밖으로 넘치지 않도록 크기를 자동 계산합니다. 한글은 넓고 영문과 숫자는 좁으므로 글자 종류별 폭 값을 다르게 둡니다. 정확한 측정이 필요하면 `@remotion/layout-utils`를 쓰세요.

핵심 API: 글자 폭 추정 함수

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const fitFontSize = (text: string, maxWidth: number, max = 140, min = 40) => {
  const units = [...text].reduce((sum, ch) => sum + (/[\x00-\x7f]/.test(ch) ? 0.55 : 1), 0);
  return Math.max(min, Math.min(max, Math.floor(maxWidth / units)));
};

const TITLES = ['오늘의 추천 메뉴', 'Fresh Daily Bread'];

export const Scene = () => {
  const frame = useCurrentFrame();
  const shown = frame < 90 ? TITLES[0] : TITLES[1];
  const fontSize = fitFontSize(shown, 1100);
  const opacity = interpolate(frame % 90, [0, 10, 80, 90], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{background: '#14532d', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{color: '#fef08a', fontSize, fontWeight: 800, whiteSpace: 'nowrap', opacity}}>{shown}</div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 16. 구글 폰트 한 줄로 쓰기

`@remotion/google-fonts`는 폰트 이름을 import하면 바로 쓸 수 있습니다. 불러오는 함수는 렌더링 전에 한 번 실행되어야 하므로 파일 최상단에 둡니다.

핵심 API: `loadFont()` from `@remotion/google-fonts/폰트이름`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Jua';

const {fontFamily} = loadFont();

export const Scene = () => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 25], [40, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#fef9c3', justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontFamily, fontSize: 130, color: '#854d0e', transform: `translateY(${y}px)`}}>
        엄마 손맛 떡볶이
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={120}`

---

## 17. 내 폰트 파일 불러오기: 브랜드 폰트

구글 폰트에 없는 유료 폰트나 브랜드 전용 폰트는 파일을 직접 등록합니다. 폰트 파일은 `public/fonts`에 넣습니다. 라이선스가 상업적 사용을 허용하는지 먼저 확인하세요.

핵심 API: `loadFont({family, url, weight})` from `@remotion/fonts`

```tsx
// src/brandFont.ts
import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

export const BRAND_FONT = 'MyBrandSans';
loadFont({
  family: BRAND_FONT,
  url: staticFile('fonts/MyBrandSans-Bold.woff2'),
  weight: '700',
});
```

```tsx
// src/Scene.tsx
import {AbsoluteFill} from 'remotion';
import {BRAND_FONT} from './brandFont';

export const Scene = () => (
  <AbsoluteFill style={{background: '#1e3a8a', justifyContent: 'center', alignItems: 'center', color: '#fff'}}>
    <div style={{fontFamily: BRAND_FONT, fontSize: 120, fontWeight: 700}}>우리 가게 이름</div>
  </AbsoluteFill>
);
```

Root 설정: `durationInFrames={150}`

---

## 18. 이모지 바운스: 말풍선 감정 표현

별도 패키지 없이 유니코드 이모지를 텍스트로 넣고 스프링으로 크기를 조절합니다. 쇼츠 자막 옆 포인트나 리뷰 장면에 씁니다.

핵심 API: `spring` + `scale`

```tsx
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';

const REACTIONS = [
  {emoji: '😋', text: '고소해요', at: 0},
  {emoji: '🥐', text: '바삭해요', at: 30},
  {emoji: '💛', text: '또 올게요', at: 60},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const current = REACTIONS.filter((r) => frame >= r.at).pop() ?? REACTIONS[0];
  const local = frame - current.at;
  const scale = spring({frame: local, fps, config: {damping: 8, stiffness: 180}});

  return (
    <AbsoluteFill style={{background: '#fff7ed', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{fontSize: 220, transform: `scale(${scale})`}}>{current.emoji}</div>
      <div style={{fontSize: 60, fontWeight: 800, marginTop: 20}}>{current.text}</div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={90}`

---

## 19. 마우스 커서 클릭 시뮬레이션

예약 사이트 사용법을 설명할 때 씁니다. 커서는 SVG 화살표로 직접 그립니다. 실제 커서 모양이 필요하면 `@remotion/mac-cursors`를 쓰세요.

핵심 API: 커서 좌표 보간, 클릭 시점 파문

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const cx = interpolate(frame, [0, 60], [200, 640], {extrapolateRight: 'clamp'});
  const cy = interpolate(frame, [0, 60], [560, 360], {extrapolateRight: 'clamp'});
  const press = interpolate(frame, [60, 66, 72], [1, 0.85, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const ripple = interpolate(frame, [70, 100], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#f1f5f9', fontFamily: FONT}}>
      <div
        style={{
          position: 'absolute', left: 540, top: 320, width: 200, height: 80, borderRadius: 16,
          background: '#2563eb', color: '#fff', fontSize: 34, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${press})`,
        }}
      >
        예약하기
      </div>
      <div
        style={{
          position: 'absolute', left: 640 - 60, top: 360 - 60, width: 120, height: 120, borderRadius: 60,
          border: '6px solid #2563eb', opacity: 1 - ripple, transform: `scale(${1 + ripple * 1.5})`,
        }}
      />
      <svg style={{position: 'absolute', left: cx, top: cy}} width="48" height="60" viewBox="0 0 24 30">
        <path d="M2 2 L2 24 L8 18 L12 28 L15 27 L11 17 L19 17 Z" fill="#111827" stroke="#fff" strokeWidth={1.5} />
      </svg>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 20. 키프레임 타임라인: 여러 값을 시간표로 관리

GSAP 같은 외부 도구 없이도 "몇 프레임에 어떤 값"을 표로 적어 두면 복잡한 움직임을 관리하기 쉽습니다. 수정할 때도 숫자만 바꾸면 됩니다.

핵심 API: 키프레임 배열 + `interpolate`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const KEYS = [
  {at: 0, y: 160, opacity: 0},
  {at: 30, y: 0, opacity: 1},
  {at: 90, y: -10, opacity: 1},
  {at: 120, y: -160, opacity: 0},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  const times = KEYS.map((k) => k.at);
  const y = interpolate(frame, times, KEYS.map((k) => k.y), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const opacity = interpolate(frame, times, KEYS.map((k) => k.opacity), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#0f172a', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{color: '#fff', fontSize: 80, fontWeight: 800, transform: `translateY(${y}px)`, opacity}}>
        오늘의 영업 공지
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 21. 체크 도장 찍기: SVG 아이콘 등장

완료, 확인, 예약 확정 같은 장면에 쓰는 아이콘 애니메이션입니다. 원이 먼저 채워지고 체크 선이 그려집니다.

핵심 API: `spring` + SVG `pathLength`

```tsx
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const stamp = spring({frame, fps, config: {damping: 9}});
  const draw = interpolate(frame, [15, 45], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#ecfdf5', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{transform: `scale(${stamp})`, width: 240, height: 240, borderRadius: 120, background: '#12b76a', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width="160" height="160" viewBox="0 0 100 100">
          <path d="M22 52 L43 73 L80 30" pathLength={1} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={draw} />
        </svg>
      </div>
      <div style={{marginTop: 40, fontSize: 60, fontWeight: 800, color: '#065f46'}}>예약이 확정됐어요</div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 22. GIF 재생: 움직이는 커피 짤 넣기

`@remotion/gif`는 GIF를 프레임 단위로 맞춰 재생하므로 영상이 끊기지 않습니다. 소리 없는 짧은 움직임 소재로 좋습니다.

핵심 API: `<Gif src width height fit>` from `@remotion/gif`

```tsx
import {AbsoluteFill, staticFile} from 'remotion';
import {Gif} from '@remotion/gif';
import {FONT} from './font';

export const Scene = () => (
  <AbsoluteFill style={{background: '#451a03', justifyContent: 'center', alignItems: 'center', gap: 40, flexDirection: 'row', fontFamily: FONT, color: '#fff'}}>
    <Gif src={staticFile('gif/coffee.gif')} width={420} height={420} fit="cover" />
    <div style={{fontSize: 72, fontWeight: 800, lineHeight: 1.3}}>
      갓 내린<br />핸드드립
    </div>
  </AbsoluteFill>
);
```

준비물: `public/gif/coffee.gif`. Root 설정: `durationInFrames={150}`

---

## 23. 오디오 막대 그래프: 음악에 맞춘 비주얼라이저

음악 파일의 소리 데이터를 읽어 막대 높이로 바꿉니다. 가게 BGM 영상, 음원 홍보 영상에 쓰입니다.

핵심 API: `useAudioData`, `visualizeAudio` from `@remotion/media-utils`

```tsx
import {AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';

const SRC = staticFile('audio/bgm.mp3');

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(SRC);
  if (!audioData) return null;

  const bars = visualizeAudio({fps, frame, audioData, numberOfSamples: 48});

  return (
    <AbsoluteFill style={{background: '#0b1020', justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 120}}>
      <div style={{display: 'flex', gap: 10, alignItems: 'flex-end', height: 360}}>
        {bars.map((v, i) => (
          <div key={i} style={{width: 14, height: 40 + v * 320, borderRadius: 7, background: `hsl(${200 + i * 3}, 90%, 60%)`}} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={240}`

---

## 24. 효과음 넣기: 메뉴가 바뀔 때 띵

효과음은 `Audio`를 `Sequence` 안에 넣어 시작 시점을 맞춥니다. 효과음 파일은 직접 준비하거나 무료 효과음 파일을 `public/sfx`에 넣어 씁니다.

핵심 API: `<Sequence from>` 안의 `<Audio>`

```tsx
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const MENUS = ['아메리카노', '카페라떼', '바닐라빈 라떼'];
const CHANGE_EVERY = 80;

export const Scene = () => {
  const frame = useCurrentFrame();
  const index = Math.min(MENUS.length - 1, Math.floor(frame / CHANGE_EVERY));
  const local = frame - index * CHANGE_EVERY;
  const scale = interpolate(local, [0, 10], [1.1, 1], {extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#fafaf9', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{fontSize: 96, fontWeight: 800, transform: `scale(${scale})`}}>{MENUS[index]}</div>
      {MENUS.map((_, i) => (
        <Sequence key={i} from={i * CHANGE_EVERY} durationInFrames={CHANGE_EVERY}>
          <Audio src={staticFile('sfx/ding.wav')} volume={0.6} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
```

준비물: `public/sfx/ding.wav`. Root 설정: `durationInFrames={240}`

---

## 25. 3D 장면: 돌아가는 상자

`@remotion/three`의 `ThreeCanvas` 안에 평소 three.js 코드를 그대로 씁니다. 로고 상자, 제품 박스 회전 장면에 씁니다.

핵심 API: `<ThreeCanvas>`, `<mesh>`, `useCurrentFrame`

```tsx
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#e0f2fe'}}>
      <ThreeCanvas width={1280} height={720} camera={{fov: 40, position: [0, 0, 6]}}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} />
        <mesh rotation={[frame * 0.02, frame * 0.03, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## 27. 영상 자르기와 속도 조절: 강의 녹화본 편집

강의 녹화나 매장 촬영 영상을 짧게 편집할 때 씁니다. `trimBefore`와 `trimAfter`는 프레임 단위입니다. 소리는 함수로 주면 페이드인이 됩니다.

핵심 API: `<OffthreadVideo trimBefore trimAfter playbackRate volume>`

```tsx
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile} from 'remotion';

export const Scene = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo
      src={staticFile('videos/counter.mp4')}
      trimBefore={60}
      trimAfter={300}
      playbackRate={1.5}
      volume={(f) => interpolate(f, [0, 30], [0, 1], {extrapolateRight: 'clamp'})}
      style={{width: '100%', height: '100%', objectFit: 'contain'}}
    />
  </AbsoluteFill>
);
```

준비물: `public/videos/counter.mp4`. Root 설정: `durationInFrames={180}`

---

## 공용 준비: 마스코트 컴포넌트 (41~47번에서 함께 씁니다)

이미지 파일이 없어도 캐릭터 예제를 돌려 볼 수 있도록 CSS로 만든 마스코트입니다. 나중에 캐릭터 PNG가 생기면 `<Img>`로 바꿔 끼우면 됩니다.

```tsx
// src/Mascot.tsx
import React from 'react';

type Props = {size?: number; color?: string; blink?: boolean; smile?: boolean};

export const Mascot: React.FC<Props> = ({size = 240, color = '#f79009', blink = false, smile = true}) => {
  const eyeH = blink ? 4 : size * 0.12;
  return (
    <div
      style={{
        position: 'relative', width: size, height: size, borderRadius: size / 2,
        background: color, boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
      }}
    >
      {[0.32, 0.68].map((x) => (
        <div
          key={x}
          style={{
            position: 'absolute', left: size * x - size * 0.04, top: size * 0.38,
            width: size * 0.08, height: eyeH, borderRadius: 999, background: '#1d2939',
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute', left: size * 0.4, top: size * 0.58, width: size * 0.2, height: size * 0.1,
          borderRadius: smile ? `0 0 ${size}px ${size}px` : 999,
          borderBottom: smile ? '6px solid #1d2939' : 'none',
          background: smile ? 'transparent' : '#1d2939',
        }}
      />
    </div>
  );
};
```

---

## 31. 영상 정보 읽기: 길이, 해상도, fps 확인

영상 편집 자동화의 첫 단계입니다. 렌더링이 아니라 터미널에서 `node check-video.mjs`로 실행합니다. 스크립트는 리모션 프로젝트 폴더 안에 두어야 패키지를 찾을 수 있습니다.

핵심 API: `parseMedia({src, reader, fields})` from `@remotion/media-parser`

```js
// check-video.mjs (프로젝트 폴더 안에 저장)
import {parseMedia} from '@remotion/media-parser';
import {nodeReader} from '@remotion/media-parser/node';

const result = await parseMedia({
  src: 'public/videos/counter.mp4',
  reader: nodeReader,
  fields: {durationInSeconds: true, dimensions: true, fps: true, size: true},
  acknowledgeRemotionLicense: true,
});

console.log('길이(초):', result.durationInSeconds);
console.log('해상도:', result.dimensions);
console.log('fps:', result.fps);
console.log('크기(MB):', (result.size / 1024 / 1024).toFixed(2));
```

---

## 41. 떨어져 착지하는 마스코트: 찌그러짐 연출

낙하 후 착지할 때 가로로 넓어지고 세로로 줄어드는 찌그러짐을 줘서 무게감을 표현합니다. 찌그러짐은 착지 순간에만 아주 짧게 적용합니다.

핵심 API: `interpolate`에 `Easing.in`, `transformOrigin: 'bottom'`

```tsx
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {Mascot} from './Mascot';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const y = interpolate(frame, [0, 30], [-500, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad),
  });
  const squash = interpolate(frame, [30, 36, 48], [1, 0.8, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const bubble = interpolate(frame, [50, 60], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#fef6e4', justifyContent: 'flex-end', alignItems: 'center', fontFamily: FONT}}>
      <div style={{position: 'absolute', top: 360, left: 0, right: 0, height: 6, background: '#d6b98c'}} />
      <div style={{transform: `translateY(${y}px) scale(${1 / squash}, ${squash})`, transformOrigin: 'bottom center', marginBottom: 240}}>
        <Mascot size={260} />
      </div>
      <div style={{position: 'absolute', top: 120, left: 760, padding: '16px 28px', borderRadius: 24, background: '#fff', fontSize: 44, fontWeight: 700, opacity: bubble}}>
        오늘도 힘차게 출근!
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 42. 숨 쉬는 대기 동작과 감정 표시

움직임이 없는 캐릭터는 어색합니다. 숨쉬기(크기 변화), 살랑임(회전), 떠 있기(위아래)를 서로 다른 속도로 겹치면 살아 있는 느낌이 납니다.

핵심 API: `Math.sin(frame)` 세 개를 겹치기, `blink` 옵션

```tsx
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Mascot} from './Mascot';
import {FONT} from './font';

const EMOTIONS = [
  {until: 60, text: '!'},
  {until: 120, text: '?'},
  {until: 180, text: '♥'},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame * 0.12) * 0.03;
  const sway = Math.sin(frame * 0.08) * 3;
  const float = Math.sin(frame * 0.1) * 10;
  const blink = frame % 90 > 84;
  const emotion = EMOTIONS.find((e) => frame < e.until)?.text ?? '♥';

  return (
    <AbsoluteFill style={{background: '#eef2ff', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{transform: `translateY(${float}px) rotate(${sway}deg) scale(${breathe})`}}>
        <Mascot size={280} color="#7a5af8" blink={blink} />
      </div>
      <div style={{position: 'absolute', top: 160, left: 780, fontSize: 96, fontWeight: 800, color: '#7a5af8'}}>{emotion}</div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 43. 포물선 점프로 가로지르기

가로 이동은 일정한 속도로, 세로는 `Math.abs(Math.sin())`으로 튀는 곡선을 만듭니다. 한 번 튈 때마다 높이가 0으로 돌아오므로 착지가 자연스럽습니다.

핵심 API: `Math.abs(Math.sin())`, `interpolate` 가로 이동

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Mascot} from './Mascot';
import {FONT} from './font';

const HOP_FRAMES = 40;

export const Scene = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 120], [-300, 1400], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const hop = -Math.abs(Math.sin((frame * Math.PI) / HOP_FRAMES)) * 220;

  return (
    <AbsoluteFill style={{background: '#ecfeff', fontFamily: FONT}}>
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, height: 6, background: '#67e8f9'}} />
      <div style={{position: 'absolute', left: x, top: 200 + hop}}>
        <Mascot size={180} color="#0ea5e9" />
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={120}`

---

## 44. 패럴랙스 배경: 층마다 다른 속도로 움직이기

뒤에 있는 층일수록 천천히 움직이면 깊이감이 생깁니다. 화면 전체를 살짝 확대하면 카메라가 다가가는 느낌도 더해집니다.

핵심 API: 층별 `translateX` 속도 차이, 전체 `scale`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Mascot} from './Mascot';

const LAYERS = [
  {speed: 0.2, color: '#c7d2fe', top: 300, height: 260, shape: '50%'},
  {speed: 0.5, color: '#818cf8', top: 380, height: 220, shape: '50%'},
  {speed: 1.0, color: '#4f46e5', top: 470, height: 200, shape: '50%'},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 180], [1, 1.12]);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#fde68a, #fef3c7)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center bottom'}}>
        {LAYERS.map((layer, i) => (
          <div
            key={i}
            style={{
              position: 'absolute', left: -600 - frame * layer.speed * 2, top: layer.top,
              width: 2400, height: layer.height, borderRadius: layer.shape, background: layer.color,
            }}
          />
        ))}
        <div style={{position: 'absolute', left: 540, top: 380}}>
          <Mascot size={200} color="#f79009" />
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 45. 프로필 카드가 뒤집히며 등장

강사 소개나 가게 사장님 소개 카드에 맞는 장면입니다. 카드는 Y축으로 90도에서 0도까지 돌리고, 이름은 글자 수만큼 잘라서 보여 줍니다.

핵심 API: `rotateY`, `perspective`, 글자 수 `slice`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Mascot} from './Mascot';
import {FONT} from './font';

const NAME = '사장님 모리';

export const Scene = () => {
  const frame = useCurrentFrame();
  const turn = interpolate(frame, [0, 45], [90, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const typed = Math.floor(interpolate(frame, [60, 100], [0, NAME.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const sweep = interpolate(frame, [110, 150], [-40, 140], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#1e1b4b', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{perspective: 1200}}>
        <div
          style={{
            width: 520, height: 320, borderRadius: 32, background: '#fff', position: 'relative', overflow: 'hidden',
            display: 'flex', alignItems: 'center', gap: 36, padding: 40, transform: `rotateY(${turn}deg)`,
          }}
        >
          <Mascot size={200} color="#f79009" />
          <div>
            <div style={{fontSize: 52, fontWeight: 800, color: '#1e1b4b'}}>{NAME.slice(0, typed)}</div>
            <div style={{fontSize: 30, color: '#4338ca', marginTop: 10}}>빵 굽는 동네 사장</div>
          </div>
          <div
            style={{
              position: 'absolute', top: 0, bottom: 0, left: `${sweep}%`, width: 80,
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 46. 연결 네트워크: 캐릭터 여럿을 선으로 잇기

원형으로 배치한 캐릭터를 하나씩 등장시키고, 가운데 허브에서 각 캐릭터로 선을 그립니다. 팀, 직원, 단골 고객 연결 같은 설명에 씁니다.

핵심 API: 원형 좌표 계산, SVG `path` + `pathLength`, `spring` 순차 등장

```tsx
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {Mascot} from './Mascot';
import {FONT} from './font';

const COUNT = 8;
const RADIUS = 280;
const CX = 640;
const CY = 360;
const COLORS = ['#f79009', '#12b76a', '#2e90fa', '#f04438', '#7a5af8', '#0ea5e9', '#eab308', '#ec4899'];

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nodes = Array.from({length: COUNT}, (_, i) => {
    const a = (Math.PI * 2 * i) / COUNT - Math.PI / 2;
    return {x: CX + Math.cos(a) * RADIUS, y: CY + Math.sin(a) * RADIUS, delay: 10 + i * 8, color: COLORS[i]};
  });

  return (
    <AbsoluteFill style={{background: '#0f172a', fontFamily: FONT}}>
      <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
        {nodes.map((n, i) => {
          const draw = interpolate(frame, [n.delay + 10, n.delay + 30], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <path
              key={i}
              d={`M ${CX} ${CY} L ${n.x} ${n.y}`}
              pathLength={1}
              stroke="#fde68a"
              strokeWidth={4}
              strokeDasharray={1}
              strokeDashoffset={draw}
              fill="none"
            />
          );
        })}
      </svg>
      {nodes.map((n, i) => {
        const pop = spring({frame: frame - n.delay, fps, config: {damping: 12}});
        return (
          <div key={i} style={{position: 'absolute', left: n.x - 60, top: n.y - 60, transform: `scale(${pop})`}}>
            <Mascot size={120} color={n.color} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: CX - 70, top: CY - 70, transform: `scale(${spring({frame, fps})})`}}>
        <Mascot size={140} color="#ffffff" />
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 47. 스티커 효과 비교: 흰 테두리, 그림자, 금빛 후광

`filter: drop-shadow()`를 여러 번 겹치면 흰 테두리 스티커처럼 보입니다. 그림자와 후광은 값만 바꾸면 됩니다. 투명 배경 PNG에서도 같은 방식이 통합니다.

핵심 API: 여러 `drop-shadow`를 쌓는 `filter`

```tsx
import {AbsoluteFill} from 'remotion';
import {Mascot} from './Mascot';
import {FONT} from './font';

const EFFECTS = [
  {name: '흰 테두리 스티커', filter: 'drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff)'},
  {name: '그림자', filter: 'drop-shadow(0 18px 20px rgba(0,0,0,0.35))'},
  {name: '금빛 후광', filter: 'drop-shadow(0 0 18px #fcd34d) drop-shadow(0 0 40px #f59e0b)'},
];

export const Scene = () => (
  <AbsoluteFill style={{background: '#334155', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', fontFamily: FONT, color: '#fff'}}>
    {EFFECTS.map((e) => (
      <div key={e.name} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24}}>
        <div style={{filter: e.filter}}>
          <Mascot size={200} color="#38bdf8" />
        </div>
        <div style={{fontSize: 32, fontWeight: 700}}>{e.name}</div>
      </div>
    ))}
  </AbsoluteFill>
);
```

Root 설정: `durationInFrames={120}`

---

## 51. 빵집 오픈 히어로: 제품이 솟아오르는 첫 장면

가게 홍보 영상의 첫 화면입니다. 제품 사진은 배경을 뺀 PNG를 씁니다. 동심원은 여러 개를 시차를 두고 키우면 됩니다.

핵심 API: `spring`, 동심원 `scale`, 좌우에서 들어오는 `interpolate`

```tsx
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lift = spring({frame: frame - 10, fps, config: {damping: 11, stiffness: 120}});
  const rings = [0, 12, 24].map((d) => interpolate(frame - d, [0, 60], [0.2, 2.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const nameX = interpolate(frame, [40, 70], [-300, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const subX = interpolate(frame, [50, 80], [300, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#fff7ed', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', fontFamily: FONT}}>
      {rings.map((s, i) => (
        <div key={i} style={{position: 'absolute', width: 500, height: 500, borderRadius: '50%', border: '4px solid #fdba74', transform: `scale(${s})`, opacity: 1 - s / 2.4}} />
      ))}
      <Img src={staticFile('images/croissant.png')} style={{width: 420, transform: `translateY(${(1 - lift) * 500}px) scale(${lift})`}} />
      <div style={{position: 'absolute', bottom: 120, transform: `translateX(${nameX}px)`, fontSize: 72, fontWeight: 800, color: '#7c2d12'}}>
        라운드 베이커리
      </div>
      <div style={{position: 'absolute', bottom: 60, transform: `translateX(${subX}px)`, fontSize: 36, color: '#9a3412'}}>
        매일 아침 새벽에 굽습니다
      </div>
    </AbsoluteFill>
  );
};
```

준비물: `public/images/croissant.png`(배경 제거 PNG). Root 설정: `durationInFrames={180}`

---

## 52. 메뉴 슬라이더: 제품마다 배경색이 바뀌는 캐러셀

메뉴 세 가지를 차례로 보여 줄 때 씁니다. 각 제품의 위치는 `(순서 - 현재 위치)`로 계산하면 옆에서 밀려오는 움직임이 만들어집니다.

핵심 API: 현재 위치 기준 `x` 계산, `interpolateColors`

```tsx
import {AbsoluteFill, Img, interpolate, interpolateColors, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const MENUS = [
  {name: '식빵', img: 'images/bread.png', color: '#fde68a'},
  {name: '크루아상', img: 'images/croissant.png', color: '#fdba74'},
  {name: '쿠키', img: 'images/cookie.png', color: '#c4b5fd'},
];
const STEP = 80;

export const Scene = () => {
  const frame = useCurrentFrame();
  const pos = interpolate(frame, [0, STEP * (MENUS.length - 1)], [0, MENUS.length - 1], {extrapolateRight: 'clamp'});
  const bg = interpolateColors(pos, MENUS.map((_, i) => i), MENUS.map((m) => m.color));

  return (
    <AbsoluteFill style={{background: bg, justifyContent: 'center', alignItems: 'center', overflow: 'hidden', fontFamily: FONT}}>
      {MENUS.map((m, i) => {
        const offset = i - pos;
        const scale = interpolate(Math.abs(offset), [0, 1], [1.2, 0.6], {extrapolateRight: 'clamp'});
        return (
          <div key={m.name} style={{position: 'absolute', left: 640 + offset * 520 - 200, top: 150, width: 400, textAlign: 'center', transform: `scale(${scale})`, opacity: scale}}>
            <Img src={staticFile(m.img)} style={{width: 400, height: 400, objectFit: 'contain'}} />
            <div style={{fontSize: 56, fontWeight: 800, color: '#1c1917'}}>{m.name}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
```

준비물: `public/images/bread.png`, `croissant.png`, `cookie.png`. Root 설정: `durationInFrames={240}`

---

## 53. 특징 콜아웃: 제품에서 선이 뻗어 나가는 설명

제품 사진 위 포인트에서 설명 문구까지 선을 그리고 문구를 붙입니다. 정보가 많은 상품 소개 장면에 맞습니다. 점 좌표와 문구 위치는 제품 사진에 맞춰 직접 조정하세요.

핵심 API: SVG `path` 그리기, 순차 `opacity`

```tsx
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const POINTS = [
  {dot: [420, 240], label: '겉은 바삭', text: {x: 760, y: 150}, delay: 20},
  {dot: [520, 360], label: '속은 촉촉', text: {x: 760, y: 320}, delay: 50},
  {dot: [380, 420], label: '매일 직접 반죽', text: {x: 760, y: 490}, delay: 80},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#fafaf9', fontFamily: FONT}}>
      <Img src={staticFile('images/cookie.png')} style={{position: 'absolute', left: 120, top: 150, width: 460}} />
      <svg width={1280} height={720} style={{position: 'absolute', inset: 0}}>
        {POINTS.map((p, i) => {
          const draw = interpolate(frame, [p.delay, p.delay + 25], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <g key={i}>
              <path
                d={`M ${p.dot[0]} ${p.dot[1]} L ${p.text.x} ${p.text.y + 24}`}
                pathLength={1}
                stroke="#57534e"
                strokeWidth={3}
                strokeDasharray={1}
                strokeDashoffset={draw}
                fill="none"
              />
              <circle cx={p.dot[0]} cy={p.dot[1]} r={8} fill="#ea580c" opacity={frame > p.delay ? 1 : 0} />
            </g>
          );
        })}
      </svg>
      {POINTS.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute', left: p.text.x, top: p.text.y, padding: '10px 22px', borderRadius: 14,
            background: '#1c1917', color: '#fff', fontSize: 38, fontWeight: 700,
            opacity: interpolate(frame, [p.delay + 15, p.delay + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          {p.label}
        </div>
      ))}
    </AbsoluteFill>
  );
};
```

준비물: `public/images/cookie.png`. Root 설정: `durationInFrames={180}`

---

## 54. 세로 쇼츠 메뉴 광고: 박자에 맞춘 세 줄

1080×1920 세로 화면입니다. 짧은 문장을 한 줄씩 끊어 보여 주면 소리를 끄고 봐도 이해됩니다. 줄마다 등장 시점은 `BEAT`로 조절합니다.

핵심 API: 줄별 `spring` 등장, 세로 화면 Root 설정

```tsx
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {FONT} from './font';

const BEAT = 15;
const LINES = ['아침 한 입', '바삭하게', '지금 바로'];

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const photoIn = interpolate(frame, [BEAT * 3, BEAT * 3 + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#1c1917', color: '#fff', fontFamily: FONT, padding: 90, justifyContent: 'center'}}>
      {LINES.map((line, i) => {
        const s = spring({frame: frame - i * BEAT, fps, config: {damping: 14}});
        return (
          <div key={line} style={{fontSize: 118, fontWeight: 900, lineHeight: 1.15, transform: `scale(${s})`, transformOrigin: 'left center', opacity: s}}>
            {line}
          </div>
        );
      })}
      <Img src={staticFile('images/bread.png')} style={{width: 760, marginTop: 80, opacity: photoIn, transform: `translateY(${(1 - photoIn) * 60}px)`}} />
    </AbsoluteFill>
  );
};
```

준비물: `public/images/bread.png`. Root 설정: `durationInFrames={200}`, `width={1080}`, `height={1920}`

---

## 55. 가격표와 할인 스탬프

할인 공지에 쓰는 장면입니다. 가격표는 진자처럼 흔들리는 회전을 주고, 옛 가격 위 줄은 SVG 선으로 그립니다. 새 가격은 스탬프처럼 크게 튀어 오릅니다.

핵심 API: 감쇠 진동(`Math.sin` × `Math.exp`), 취소선 `pathLength`, `spring`

```tsx
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const drop = interpolate(frame, [0, 25], [-300, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const swing = Math.sin(frame * 0.3) * Math.exp(-frame / 20) * 14;
  const strike = interpolate(frame, [50, 70], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const stamp = spring({frame: frame - 80, fps, config: {damping: 8, stiffness: 200}});

  return (
    <AbsoluteFill style={{background: '#fef3c7', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{position: 'absolute', top: 60, transform: `translateY(${drop}px) rotate(${swing}deg)`, transformOrigin: 'top center', background: '#fff', border: '6px solid #b45309', borderRadius: 24, padding: '28px 48px', textAlign: 'center'}}>
        <div style={{position: 'relative', fontSize: 52, color: '#78716c', display: 'inline-block'}}>
          4,500원
          <svg width="100%" height="30" viewBox="0 0 200 30" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 18, width: '100%'}}>
            <path d="M0 15 L200 15" pathLength={1} stroke="#dc2626" strokeWidth={6} strokeDasharray={1} strokeDashoffset={strike} fill="none" />
          </svg>
        </div>
        <div style={{fontSize: 110, fontWeight: 900, color: '#b45309'}}>3,600원</div>
      </div>
      <div style={{position: 'absolute', right: 180, top: 220, transform: `scale(${stamp}) rotate(-12deg)`, color: '#dc2626', border: '8px solid #dc2626', borderRadius: 16, padding: '12px 28px', fontSize: 84, fontWeight: 900}}>
        세트 할인
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## 56. 사장님 추천 한마디: 자막바와 타자 효과

가게 대표가 직접 추천하는 것처럼 보이는 장면입니다. 추천 문구는 글자 수만큼 잘라서 타자 효과를 줍니다. 하단 자막바는 가로로 펼쳐집니다.

핵심 API: 글자 수 `slice`, 가로 `scaleX`

```tsx
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const QUOTE = '이 맛에 매일 아침 옵니다';

export const Scene = () => {
  const frame = useCurrentFrame();
  const typed = Math.floor(interpolate(frame, [30, 120], [0, QUOTE.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const bar = interpolate(frame, [20, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#f0fdf4', fontFamily: FONT}}>
      <Img src={staticFile('images/bread.png')} style={{position: 'absolute', left: 120, top: 120, width: 480}} />
      <div style={{position: 'absolute', left: 680, top: 220, width: 500, fontSize: 56, fontWeight: 800, color: '#14532d', lineHeight: 1.4}}>
        "{QUOTE.slice(0, typed)}"
      </div>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: 120, background: '#14532d', transform: `scaleX(${bar})`, transformOrigin: 'left center'}} />
      <div style={{position: 'absolute', left: 60, bottom: 36, color: '#fff', fontSize: 40, fontWeight: 700, opacity: bar}}>
        사장님 추천 · 라운드 베이커리
      </div>
    </AbsoluteFill>
  );
};
```

준비물: `public/images/bread.png`. Root 설정: `durationInFrames={210}`

---

## 57. 3D 쇼케이스: 제품 세 개가 돌아가며 가운데로

메뉴 여러 개를 한 화면에 보여 줄 때 씁니다. 카드는 원형 위치에 놓고 전체를 회전시키면 가운데 제품이 앞으로 나옵니다. 카드 간격은 `RADIUS`로 조절합니다.

핵심 API: `rotateY`로 원형 배치, `perspective`

```tsx
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const ITEMS = ['images/bread.png', 'images/croissant.png', 'images/cookie.png'];
const RADIUS = 360;

export const Scene = () => {
  const frame = useCurrentFrame();
  const turn = interpolate(frame, [0, 180], [0, 360]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(#334155, #0f172a)', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{perspective: 1400, width: 0, height: 0}}>
        <div style={{transformStyle: 'preserve-3d', transform: `rotateY(${-turn}deg)`}}>
          {ITEMS.map((src, i) => (
            <div
              key={src}
              style={{
                position: 'absolute', left: -200, top: -220, width: 400, height: 440,
                transform: `rotateY(${i * 120}deg) translateZ(${RADIUS}px)`,
                background: '#fff', borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Img src={staticFile(src)} style={{width: 340}} />
            </div>
          ))}
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 60, color: '#fff', fontSize: 52, fontWeight: 800}}>오늘의 베이커리 세트</div>
    </AbsoluteFill>
  );
};
```

준비물: `public/images/bread.png`, `croissant.png`, `cookie.png`. Root 설정: `durationInFrames={180}`

---

## B01. 영업시간·위치 안내 자막바

가게 영상 뒤쪽에 붙이는 안내 자막입니다. 자막바는 가로로 펼치고, 글자는 그다음에 나타나게 합니다. 시간과 주소만 바꿔 여러 가게에 재사용하세요.

핵심 API: `scaleX` 펼치기, `Sequence` 없이 시간 조건으로 등장

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const INFO = {hours: '매일 08:00 - 21:00 (월 휴무)', address: '울산 남구 중앙로 00번길 12'};

export const Scene = () => {
  const frame = useCurrentFrame();
  const bar = interpolate(frame, [0, 25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const text = interpolate(frame, [25, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1e293b, #0f172a)', fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 180, background: '#f59e0b', transform: `scaleY(${bar})`, transformOrigin: 'bottom'}} />
      <div style={{position: 'absolute', left: 80, bottom: 40, color: '#1c1917', opacity: text, transform: `translateY(${(1 - text) * 20}px)`}}>
        <div style={{fontSize: 48, fontWeight: 800}}>영업시간 {INFO.hours}</div>
        <div style={{fontSize: 40, marginTop: 8}}>{INFO.address}</div>
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## B02. 예약·문의 엔드카드: 마지막 행동 유도 버튼

영상 마지막에 시청자가 해야 할 행동을 보여 줍니다. 버튼은 스프링으로 등장한 뒤 한 번 살짝 눌리는 움직임을 줍니다.

핵심 API: `spring`, 누름 효과용 `interpolate`

```tsx
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const btn = spring({frame: frame - 15, fps, config: {damping: 12}});
  const press = interpolate(frame, [60, 66, 72], [1, 0.94, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#111827', justifyContent: 'center', alignItems: 'center', color: '#fff', fontFamily: FONT}}>
      <div style={{fontSize: 64, fontWeight: 800, opacity: btn}}>예약은 전화 한 통이면 됩니다</div>
      <div
        style={{
          marginTop: 48, padding: '24px 60px', borderRadius: 999, background: '#22c55e', color: '#052e16',
          fontSize: 52, fontWeight: 900, transform: `scale(${btn * press})`,
        }}
      >
        010-0000-0000 전화하기
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## B03. 전후 비교 슬라이더

시공, 청소, 리폼, 메뉴 개선 같은 전후 비교에 씁니다. 두 사진을 겹쳐 놓고 위쪽 사진의 폭을 줄이면 비교 슬라이더가 됩니다.

핵심 API: `width` 보간으로 가림막 만들기, `overflow: hidden`

```tsx
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {FONT} from './font';

export const Scene = () => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [0, 60, 120, 150], [1200, 300, 900, 640], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill style={{background: '#0f172a', fontFamily: FONT}}>
      <Img src={staticFile('images/before.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', inset: 0, width: split, overflow: 'hidden'}}>
        <Img src={staticFile('images/after.jpg')} style={{width: 1280, height: 720, objectFit: 'cover'}} />
      </div>
      <div style={{position: 'absolute', top: 0, bottom: 0, left: split - 4, width: 8, background: '#fff'}} />
      <div style={{position: 'absolute', top: 30, left: 30, padding: '8px 18px', borderRadius: 10, background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 36}}>전</div>
      <div style={{position: 'absolute', top: 30, right: 30, padding: '8px 18px', borderRadius: 10, background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 36}}>후</div>
    </AbsoluteFill>
  );
};
```

준비물: `public/images/before.jpg`, `after.jpg`(같은 크기 권장). Root 설정: `durationInFrames={150}`

---

## B04. 리뷰 별점: 별이 하나씩 채워지는 후기

고객 후기 장면입니다. 별은 직접 그린 SVG 다각형을 씁니다. 채워지는 순서는 `delay`로 조절합니다.

핵심 API: 다각형 `points` 계산, 순서별 `fill` 전환

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const starPoints = (cx: number, cy: number, outer: number, inner: number) =>
  Array.from({length: 10}, (_, i) => {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r}`;
  }).join(' ');

export const Scene = () => {
  const frame = useCurrentFrame();
  const filled = Math.min(5, Math.floor(frame / 12));
  return (
    <AbsoluteFill style={{background: '#fff', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <svg width={900} height={180} viewBox="0 0 900 180">
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon key={i} points={starPoints(90 + i * 180, 90, 80, 34)} fill={i < filled ? '#f59e0b' : '#e5e7eb'} />
        ))}
      </svg>
      <div style={{marginTop: 40, fontSize: 52, fontWeight: 800, color: '#1c1917', opacity: interpolate(frame, [70, 90], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        "사장님이 친절하고 빵이 진해요"
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## B05. 오늘의 메뉴 리스트: 이름과 가격이 한 줄씩

메뉴판을 영상으로 옮길 때 씁니다. 줄마다 등장 시간을 조금씩 늦추면 메뉴가 차례로 읽히는 리듬이 생깁니다. 메뉴는 배열만 고치면 됩니다.

핵심 API: 배열 `map` + 줄별 `delay`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const MENU = [
  {name: '아메리카노', price: '4,000원'},
  {name: '바닐라 라떼', price: '5,000원'},
  {name: '레몬에이드', price: '5,500원'},
  {name: '치즈케이크', price: '6,000원'},
];

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#fffbeb', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{width: 900}}>
        <div style={{fontSize: 64, fontWeight: 900, color: '#78350f', marginBottom: 30}}>오늘의 메뉴</div>
        {MENU.map((m, i) => {
          const delay = 15 + i * 12;
          const x = interpolate(frame, [delay, delay + 15], [-80, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const o = interpolate(frame, [delay, delay + 15], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={m.name} style={{display: 'flex', justifyContent: 'space-between', fontSize: 52, padding: '18px 0', borderBottom: '2px dashed #d6d3d1', opacity: o, transform: `translateX(${x}px)`}}>
              <span>{m.name}</span>
              <span style={{fontWeight: 800}}>{m.price}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={180}`

---

## C01. 인용구 카드: 고객 한마디 강조

고객 후기, 대표의 한마디, 강의 명언에 쓰는 카드입니다. 단어마다 살짝 늦게 떠오르면 읽는 속도가 자연스럽게 맞춰집니다.

핵심 API: 단어 배열 `map`, 단어별 `opacity`와 `translateY`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const WORDS = '작은 가게는 꾸준함이 가장 큰 광고입니다'.split(' ');

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#1e293b', justifyContent: 'center', alignItems: 'center', fontFamily: FONT, padding: 120}}>
      <div style={{fontSize: 140, color: '#f59e0b', lineHeight: 1, marginBottom: 10}}>“</div>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 22px', maxWidth: 1000}}>
        {WORDS.map((w, i) => {
          const start = 10 + i * 6;
          const o = interpolate(frame, [start, start + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const y = interpolate(frame, [start, start + 10], [30, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <span key={w + i} style={{fontSize: 72, fontWeight: 800, color: '#fff', opacity: o, transform: `translateY(${y}px)`}}>
              {w}
            </span>
          );
        })}
      </div>
      <div style={{marginTop: 40, fontSize: 36, color: '#cbd5e1', opacity: interpolate(frame, [80, 100], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        - 대표 한마디
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## C02. 성장 막대 그래프: 매출이 자라는 차트

매출, 방문자, 고객 수 변화를 보여 줄 때 씁니다. 막대 높이는 최고값 대비 비율로 계산하므로 숫자만 바꾸면 그래프가 맞춰 변합니다.

핵심 API: 비율 계산, 막대별 `delay`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const DATA = [
  {label: '2023', value: 120},
  {label: '2024', value: 210},
  {label: '2025', value: 340},
  {label: '2026', value: 480},
];
const MAX = Math.max(...DATA.map((d) => d.value));

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#f8fafc', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 56, height: 480}}>
        {DATA.map((d, i) => {
          const grow = interpolate(frame, [10 + i * 12, 50 + i * 12], [0, d.value / MAX], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={d.label} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%'}}>
              <div style={{fontSize: 40, fontWeight: 800, color: '#1d4ed8', marginBottom: 10}}>{Math.round(d.value * grow)}만</div>
              <div style={{width: 130, height: 380 * grow, background: '#3b82f6', borderRadius: '14px 14px 0 0'}} />
              <div style={{fontSize: 36, marginTop: 14, color: '#334155'}}>{d.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## C03. 3단계 프로세스: 1 → 2 → 3

상담 과정, 주문 절차, 컨설팅 순서를 설명할 때 씁니다. 단계 카드는 스프링으로 등장하고, 화살표는 선이 그려지며 연결됩니다.

핵심 API: `spring` 순차 등장, `pathLength` 화살표

```tsx
import {AbsoluteFill, spring, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {FONT} from './font';

const STEPS = ['상담', '진단', '실행'];

export const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#eef2ff', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
        {STEPS.map((s, i) => {
          const delay = i * 25;
          const pop = spring({frame: frame - delay, fps, config: {damping: 13}});
          const arrow = interpolate(frame, [delay + 12, delay + 30], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={s} style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 260, padding: '40px 0', borderRadius: 28, background: '#4f46e5', color: '#fff', textAlign: 'center', transform: `scale(${pop})`}}>
                <div style={{fontSize: 40, opacity: 0.8}}>STEP {i + 1}</div>
                <div style={{fontSize: 60, fontWeight: 800}}>{s}</div>
              </div>
              {i < STEPS.length - 1 && (
                <svg width="90" height="40" viewBox="0 0 90 40">
                  <path d="M4 20 L80 20 M66 8 L80 20 L66 32" pathLength={1} stroke="#4f46e5" strokeWidth={6} strokeLinecap="round" fill="none" strokeDasharray={1} strokeDashoffset={arrow} />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## C04. 체크리스트: 항목마다 체크 표시

창업 준비물, 점검 항목, 자가진단 질문처럼 항목을 확인시키는 장면에 씁니다. 체크 표시는 SVG 선으로 그립니다.

핵심 API: 순차 `delay`, SVG 체크 `pathLength`

```tsx
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {FONT} from './font';

const ITEMS = ['매출 기록을 매일 남기기', '고객 문의 응답 시간 줄이기', '월 1회 메뉴 점검하기'];

export const Scene = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#fff', justifyContent: 'center', alignItems: 'center', fontFamily: FONT}}>
      <div style={{width: 1000}}>
        {ITEMS.map((text, i) => {
          const delay = 15 + i * 30;
          const o = interpolate(frame, [delay, delay + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const draw = interpolate(frame, [delay + 10, delay + 25], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          return (
            <div key={text} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '26px 0', opacity: o, fontSize: 50, fontWeight: 700, color: '#1c1917'}}>
              <svg width="64" height="64" viewBox="0 0 64 64">
                <rect x="4" y="4" width="56" height="56" rx="12" fill="none" stroke="#16a34a" strokeWidth="5" />
                <path d="M16 34 L28 46 L50 20" pathLength={1} fill="none" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={draw} />
              </svg>
              {text}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
```

Root 설정: `durationInFrames={150}`

---

## D01. 입력값 분리: 가게마다 글자만 바꾸기

모든 예제의 공통 습관입니다. 바꿀 값을 파일 맨 위 한 곳에 모아 두고 화면은 그 값을 읽기만 합니다. 나중에 값을 고치면 영상 전체가 같이 바뀝니다.

```tsx
// src/shopInfo.ts
export const SHOP = {
  name: '라운드 베이커리',
  phone: '010-0000-0000',
  hours: '매일 08:00 - 21:00',
  address: '울산 남구 중앙로 00번길 12',
  menuPrice: {basic: '4,000원', special: '5,500원'},
  photo: 'images/bread.png',
};
```

```tsx
// 사용 예: src/Scene.tsx
import {AbsoluteFill} from 'remotion';
import {SHOP} from './shopInfo';

export const Scene = () => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontSize: 80, fontWeight: 800}}>
    {SHOP.name}
  </AbsoluteFill>
);
```

---

## D02. 브랜드 색 상수 파일

영상마다 색을 새로 고르지 않도록 브랜드 색을 한 파일에 정해 둡니다. 색을 고치면 모든 예제에 바로 적용됩니다.

```tsx
// src/brand.ts
export const BRAND = {
  main: '#b54708',
  sub: '#fdf6ec',
  accent: '#12b76a',
  text: '#1c1917',
};
```

```tsx
// 사용 예
import {AbsoluteFill} from 'remotion';
import {BRAND} from './brand';

export const Scene = () => (
  <AbsoluteFill style={{background: BRAND.sub, color: BRAND.text, justifyContent: 'center', alignItems: 'center', fontSize: 90, fontWeight: 800}}>
    <span style={{color: BRAND.main}}>오늘의 빵</span>
  </AbsoluteFill>
);
```

---

## D03. 가로·세로 크기 맞추기

같은 장면을 가로와 세로로 함께 쓸 때는 `Root.tsx`의 `width`, `height`만 바꿉니다. 세로 영상은 글자를 키우고 좌우 여백을 줄이세요.

| 용도 | width | height | fps |
|---|---|---|---|
| 유튜브·블로그 영상 | 1920 | 1080 | 30 |
| 쇼츠·릴스·틱톡 | 1080 | 1920 | 30 |
| 인스타 피드 정사각형 | 1080 | 1080 | 30 |

```tsx
// src/Root.tsx (세로 쇼츠 예시)
<Composition id="Shorts" component={Scene} durationInFrames={210} fps={30} width={1080} height={1920} />
```

---

## D04. 완성본 저장: 렌더링 명령

미리보기에서 확인한 뒤 프로젝트 폴더에서 아래 명령을 실행하면 `out` 폴더에 mp4가 저장됩니다. `Scene`은 `Root.tsx`의 `id`와 같아야 합니다.

```bash
npx remotion render Scene out/video.mp4
```

썸네일 한 장만 필요하면 정지 이미지로 저장합니다.

```bash
npx remotion still Scene out/thumb.png --frame=60
```

---

## D05. 올리기 전 점검표

업로드 전에 아래 다섯 가지를 확인하세요.

1. 소리를 끄고 봐도 핵심 문장이 읽히는가? (자막 필수)
2. 글자가 화면 가장자리에서 잘리지 않는가? (세로 영상은 위아래 200px 여백 확인)
3. 가게 전화번호, 영업시간, 가격이 최신인가?
4. 사진, 음악, 글꼴의 사용 권한이 있는가?
5. 같은 영상을 가로와 세로로 함께 쓸 때 두 버전 모두 확인했는가?

