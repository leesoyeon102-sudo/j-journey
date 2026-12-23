---
version: alpha
name: J의 외출
description: 약속 출발 시각을 알려주는 390px 모바일 플래너. 맑은 하늘색 배경 위에 블러 반투명 유리 면을 얹고, 버튼은 블랙을 유지한다. 출발 시각만 파랑으로 강조한다.
colors:
  primary: "#050A15"
  on-primary: "#FFFFFF"
  primary-hover: "#1A2132"
  toast: "#646769"
  surface: "#FFFFFF"
  on-surface: "#1E1F22"
  tab-icon: "#D2D5D9"
  tab-label: "#838B91"
  disabled-fill: "#808590"
  toggle-off: "#C9CDD3"
  divider: "#DFE6F0"
  card-divider: "#DAE5F2"
  note-fill: "#e6e8eb"
  ink-soft: "#484D51"
  input-line: "#D8E1ED"
  tab-line: "#CEDCEF"
  indicator-dot: "#C5CEDB"
  secondary-fill: "#E8EBED"
  fill-strong: "#DADDE0"
  muted: "#F6F7F7"
  muted-subtle: "#FBFCFC"
  muted-foreground: "#676F74"
  placeholder: "#949CA1"
  inactive: "#C9CBCC"
  border: "#E7E8E8"
  border-subtle: "#F0F1F1"
  accent: "#3473FC"
  accent-subtle: "#EBF1FF"
  danger: "#FF5A5E"
  danger-subtle: "#FFEFEF"
  on-danger: "#45192F"
  late: "#E1213E"
  success: "#22B35E"
  success-subtle: "#E9F7EF"
  sky: "#3D8BEB"
  sky-soft: "#A6CCF7"
  sky-pale: "#D6E8FB"
  sun: "#FFD9A8"
  on-sky: "#FFFFFF"
  on-sky-muted: "#FFFFFFC7"
  glass: "#FFFFFF80"
  glass-strong: "#FFFFFFDB"
  glass-border: "#FFFFFFB3"
typography:
  display:
    fontFamily: Gmarket Sans
    fontSize: 58px
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.58px
  heading:
    fontFamily: Gmarket Sans
    fontSize: 23px
    fontWeight: 500
    lineHeight: 1.39
    letterSpacing: -0.23px
  time:
    fontFamily: Gmarket Sans
    fontSize: 34px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.34px
  subheading:
    fontFamily: Gmarket Sans
    fontSize: 19px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: -0.19px
  body-lg:
    fontFamily: Gmarket Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: -0.16px
  body-md:
    fontFamily: Gmarket Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: -0.15px
  body:
    fontFamily: Gmarket Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: -0.14px
  label:
    fontFamily: Gmarket Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: -0.14px
  label-lg:
    fontFamily: Gmarket Sans
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: -0.15px
  caption:
    fontFamily: Gmarket Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
  caption-lg:
    fontFamily: Gmarket Sans
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  card: 4px
  chip: 8px
  toast: 10px
  input: 10px
  nav: 16px
  button: 24px
  tag: 32px
  pill: 40px
spacing:
  unit: 4px
  element-gap: 8px
  card-padding: 12px
  chip-padding: 6px
  toast-offset: 10px
  section-gap: 64px
  page-max-width: 1200px
motion:
  ease: "cubic-bezier(0.34, 1.3, 0.64, 1)"
  duration-base: 300ms
  duration-fast: 120ms
  stagger: 40ms
  press-scale: 0.98
  celebrate-duration: 1400ms
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: 36px
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-detail:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: 44px
    padding: 16px
  button-secondary:
    backgroundColor: "{colors.secondary-fill}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: 36px
    padding: 16px
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: 36px
    padding: 16px
  button-danger-solid:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: 36px
    padding: 16px
  button-danger:
    backgroundColor: "{colors.danger-subtle}"
    textColor: "{colors.on-danger}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    height: 36px
    padding: 16px
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.caption}"
    rounded: "{rounded.tag}"
    height: 24px
    padding: 12px
  badge-accent:
    backgroundColor: "{colors.accent-subtle}"
    textColor: "{colors.accent}"
    typography: "{typography.caption-lg}"
    rounded: "{rounded.tag}"
    height: 24px
    padding: "{spacing.chip-padding}"
  badge-muted:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.caption}"
    rounded: "{rounded.tag}"
    height: 24px
    padding: 12px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
    padding: 12px
  card-description:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.body}"
  tab-icon-inactive:
    textColor: "{colors.tab-icon}"
  tab-label-inactive:
    textColor: "{colors.tab-label}"
  tab-active:
    textColor: "{colors.primary}"
  input-placeholder:
    textColor: "{colors.placeholder}"
    typography: "{typography.body}"
  route-detail:
    backgroundColor: "{colors.muted-subtle}"
    textColor: "{colors.on-surface}"
    padding: 20px
  toast:
    backgroundColor: "{colors.toast}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.toast}"
    padding: 16px
  tab-bar-divider:
    backgroundColor: "{colors.border-subtle}"
    height: 1px
  divider:
    backgroundColor: "{colors.divider}"
    height: 1px
  departure-time:
    textColor: "{colors.accent}"
    typography: "{typography.time}"
  time-chip:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: 8px
  input:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.input}"
    height: 44px
    padding: 16px
  filter-chip:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.placeholder}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: 32px
    padding: 14px
  filter-chip-selected:
    backgroundColor: "{colors.accent-subtle}"
    borderColor: "{colors.accent}"
    textColor: "{colors.accent}"
  trip-progress-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.nav}"
    padding: 20px
  live-dot:
    backgroundColor: "{colors.success}"
    rounded: "{rounded.pill}"
    size: 12px
  dialog:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.nav}"
    padding: 24px
  glass-card:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.nav}"
    padding: 16px
  sky-backdrop:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.on-sky}"
---

# J의 외출 디자인 시스템

토큰의 원본은 `app/globals.css`(Tailwind `@theme`)이고, 이 문서는 그 값을 역할 이름으로 다시 묶은 것이다. 코드에서는 `bg-primary`, `text-muted-foreground`처럼 shadcn 의미 이름이나 `ink`, `mist` 같은 팔레트 이름을 쓰지만, 판단은 이 문서의 역할 이름으로 한다.

## Overview

약속 시간에 맞춰 "언제 나가야 하는지"를 알려주는 모바일 앱이다. 화면은 390px 폭의 `app-shell` 하나이고, 바깥은 연한 회색이다. 약속을 나서는 설렘을 담아 **홈 배경은 맑은 하늘**이고, 모든 카드·탭바·팝업은 **블러 반투명 유리**(glass)로 하늘 위에 떠 있다. 색은 하늘색 하나와 아주 약한 노을빛(sun) 하나만 쓰고, 버튼은 블랙(primary)을 유지한다. 사용자가 가장 먼저 봐야 할 출발 시각만 진한 파랑(accent)으로 강조한다. 다크 모드는 쓰지 않는다.

## Colors

- **primary (#050A15):** 채움 버튼과 기본 배지의 유일한 채움색. 푸른 기운이 아주 약하게 도는 거의 검정이다. hover에서는 `primary-hover`(#1A2132)로 한 단계 밝아진다.
- **note-fill (#E6E8EB):** 출발 안내 맨 아래 안내 박스(버스 시각 안내)의 배경. 파란 기운이 아주 약하게 도는 연한 회색이다. 글자는 `muted-foreground`.
- **ink-soft (#484D51):** 검정보다 옅은 차콜 글자색(밝기 30%). 출발 안내의 "카카오맵" 버튼 글자에 쓴다.
- **indicator-dot (#C5CEDB):** 페이지 인디게이터에서 선택되지 않은 5px 원형 점. 선택된 점(20×5px 알약)은 `primary`.
- **tab-line (#CEDCEF):** Tabs 줄 아래 1px 선. 푸른 기가 도는 회색이라 하늘 배경 위에서 떠 보이지 않는다.
- **input-line (#D8E1ED):** 위치 검색 라인 인풋의 밑줄. divider(#DFE6F0)보다 밝기가 2% 어두워 아래 검색 결과 목록의 구분선과 구별된다. 입력 중에는 `on-surface`로 진해진다.
- **card-divider (#DAE5F2):** 이동 중 카드에서 진행 막대 영역과 출발지·도착지 영역을 나누는 가로선.
- **divider (#DFE6F0):** 홈 입력 카드(`RouteCard`)에서 출발지·도착지·약속 시각을 나누는 선과 출발지↔도착지 바꾸기 버튼의 테두리에도 쓴다.
- **tab-icon (#D2D5D9) / tab-label (#838B91):** 탭바에서 선택되지 않은 탭의 아이콘과 글자.
- **disabled-fill (#808590):** 메인(primary) 버튼이 비활성일 때의 배경. 글자는 흰색 그대로, 투명도는 쓰지 않는다.
- **toggle-off (#C9CDD3):** 꺼진 토글의 배경. 켜지면 accent.
- **secondary-fill (#E8EBED) / fill-strong (#DADDE0):** secondary-fill은 얼럿 취소 같은 보조(secondary) 버튼의 배경이고, fill-strong은 그 버튼을 누를 때와 "이 계획대로 이동중" 버튼의 배경이다. 글자는 `on-surface`.
- **toast (#646769):** 토스트 배경. 색상 205°, 채도 2%의 회색을 불투명(100%)하게 고정한 값.
- **on-primary (#FFFFFF):** primary 위의 글자와 아이콘.
- **surface (#FFFFFF) / on-surface (#1E1F22):** 기본 캔버스·카드와 그 위의 본문·제목·아이콘.
- **inactive (#C9CBCC):** 선택되지 않은 탭바 아이콘. placeholder보다 한 단계 연하다.
- **muted-subtle (#FBFCFC):** 안내 내역에서 펼친 상세 영역처럼 흰 바탕과 살짝만 구분되는 면.
- **muted (#F6F7F7):** 입력 배경, 보조 버튼, 태그처럼 한 단계 가라앉은 면. 보조 글자는 `muted-foreground`(#676F74), placeholder와 비활성 글자는 `placeholder`(#949CA1)를 쓴다.
- **border (#E7E8E8):** 카드·outline 버튼·입력의 테두리와 구분선.
- **border-subtle (#F0F1F1):** 탭바 위의 구분선처럼 화면을 가르되 눈에 덜 띄어야 하는 선.
- **accent (#3473FC) / accent-subtle (#EBF1FF):** 출발 시각 등 앱에서 가장 중요한 숫자 하나. 켜진 토글의 배경도 accent를 따른다. 안내 내역의 "자주 이용한 경로" 배지에도 쓴다(accent 글자 + accent-subtle 배경). shadcn의 `accent`(호버 배경)와 이름이 겹쳐 코드에서는 `brand`로 쓴다.
- **success (#22B35E) / success-subtle (#E9F7EF):** 지금 진행 중이라는 신호. 이동 중 카드의 동그란 점처럼 작은 도형 채움으로만 쓰고(`success-subtle`은 같은 색 10%), 글자색으로는 쓰지 않는다. 흰 바탕에서 대비가 부족하다.
- **sky (#3D8BEB) / sky-soft (#A6CCF7):** 홈 배경 하늘의 위쪽과 가운데 색. 위에서 아래로 sky → sky-soft → 흰색으로 풀린다. 하늘 위 글자(머리말·보조 문구)는 `on-sky`(흰색)와 `on-sky-muted`(흰색 78%)를 쓴다.
- **sky-pale (#D6E8FB):** 홈이 아닌 화면(안내, 안내 내역, 로드맵)의 맨 위에서 흰색으로 풀리는 연한 하늘. 유리 면이 흰 바탕에 묻히지 않도록 뒤에 깔아 둔다.
- **sun (#FFD9A8):** 하늘 한쪽에 번지는 노을빛. 배경 장식으로만 쓰고 글자·아이콘·버튼에는 쓰지 않는다. 파랑 하나로는 단조로워 보이는 하늘에 온기를 주는 두 번째 색이다.
- **glass (#FFFFFF 50%) / glass-strong (#FFFFFF 86%) / glass-border (#FFFFFF 70%):** 블러 반투명 면. 입력 칸·카드·칩은 `glass`, 글자가 많이 올라가는 면(탭바·팝업·상세 카드·위쪽 내비게이션)은 `glass-strong`을 쓴다. 테두리는 `glass-border` 1px, 뒤를 흐리는 정도는 20px(`blur-glass`).
- **late (#E1213E):** 약속에 늦는다는 "N분 늦어요" 헤더 띠의 글자색이고, 배경은 같은 색 10%. danger보다 짙어서 글자로 써도 읽히므로 이 헤더 전용 예외로만 쓴다.
- **danger (#FF5A5E):** 삭제·오류 같은 위험 신호. 채움으로만 쓰고(`danger-subtle`은 같은 색 10%), 그 위의 글자는 `on-danger`(#45192F, 진한 자주)로 둔다. 코랄색 글자는 대비가 부족하다.

## Typography

글꼴은 G마켓 산스(Gmarket Sans)다. 굵기가 Medium·Bold 두 가지뿐이라 `public/fonts`에 그 둘을 두고, 코드의 일반(400)·중간(500) 굵기는 Medium으로, 반굵게(600)·굵게(700)는 Bold로 보여 준다. 불러오지 못하면 Pretendard, Apple SD Gothic Neo, Noto Sans KR 순으로 대체된다. 글자 간격은 크기에 비례해 약간 좁게(-0.01em 안팎) 둔다.

**세미볼드 표현:** 세미볼드를 따로 두지 않아서 Medium에 0.3px 외곽선을 더해 Medium과 Bold 사이 굵기로 보이게 한다. 클래스는 `font-medium [-webkit-text-stroke:0.3px]`이다. 탭바 활성 글자, 필터 칩, 출발 안내 타임라인 제목, 얼럿 제목이 이 방식이다. `font-semibold`(600)를 쓰면 Bold로 보이니 이 굵기가 필요한 곳에는 위 클래스를 쓴다.

- **time (34px):** 출발 시각 전용(출발·도착 시각 카드에서는 도착 시각도 같은 크기). 화면에서 가장 크게 읽혀야 하는 숫자에만 쓴다. 홈의 이동 중 카드에서는 도착 시각도 같은 크기로 쓰되, 파랑은 출발 시각에만 준다.
- **display (58px):** 랜딩·디자인 시스템 페이지 같은 큰 머리말 전용. 앱 화면 안에서는 쓰지 않는다.
- **heading (23px) / subheading (19px):** 화면 제목과 섹션 제목. 홈·안내 내역·로드맵의 화면 제목은 SemiBold(600)이고, 얼럿 제목은 위의 세미볼드 표현(Medium+외곽선)이다.
- **body-lg (16px) / body-md (15px) / body (14px):** 본문. 앱 기본은 14px. body-md는 출발 안내 타임라인의 맨 윗줄(제목)에 쓴다.
- **label (14px, 600):** 버튼과 입력 라벨. 버튼 글자는 SemiBold(600)이다.
- **label-lg (15px, 600):** 지금은 쓰는 곳이 없다. (안내 내역 상세의 "이 계획 다시 검색하기" 버튼은 14px `label`을 쓴다.)
- **caption (12px, 500):** 배지, 시각 보조 설명.
- **caption-lg (13px, 500):** "자주 이용한 경로" 같은 accent 배지.

## Layout

간격은 4px 단위다. 요소 사이는 8px(`element-gap`), 카드 안쪽 여백은 12px(`card-padding`)이 기본이다. 앱 화면은 390px 고정 폭이며 더 좁은 화면에서는 `max-width: 100%`로 줄어든다. 데스크톱용 최대 폭(1200px)과 섹션 간격(64px)은 디자인 시스템 문서 페이지에서만 쓴다.

## Elevation & Depth

깊이는 유리 면으로 만든다. 카드와 입력은 `glass`(블러 20px + 흰 1px 테두리 + 푸른 기운이 도는 아주 약한 그림자 `shadow-glass`)로 하늘 위에 떠 있고, 글자가 많은 면은 `glass-strong`으로 더 하얗게 둔다. 구분선은 `border`를 그대로 쓴다. 버튼에는 그림자를 쓰지 않는다. 예외로 홈의 이동 중 카드에는 `shadow-nav`(검정 5%, 아래로 10px, 블러 20px)를 줘서 지금 진행 중인 계획이 떠 보이게 한다. 다이얼로그는 `on-surface` 15% 오버레이와 약한 블러로 뒤 화면을 물리고, 얼럿 면은 글자가 잘 읽히도록 투명 없이 `surface`(흰색)로 채운다.

## Shapes

모양으로 컴포넌트의 종류를 구분한다. 버튼은 24px 알약, 태그·배지는 32px, 입력 컴포넌트(`Input`·`Textarea`)는 10px, 유리 카드·팝업·내비게이션은 16px(`nav`)이다. 노선 탑승 시각 chip은 8px(`chip`)이다. 같은 종류의 요소는 항상 같은 반경을 쓰고, 임의의 `rounded-lg`를 새로 섞지 않는다.

## Motion

움직임 값은 모션 랩에서 같은 장면을 네 가지씩 비교해 골랐고, 코드에서는 `app/globals.css`의 `--motion-*` 토큰으로만 쓴다. ms 값이나 cubic-bezier를 컴포넌트에 직접 쓰지 않는다.

- **ease (`--motion-ease`, cubic-bezier(0.34, 1.3, 0.64, 1)):** 도착점을 살짝 넘었다가 돌아오는, 가볍게 튕기는 곡선.
- **duration-base (`--motion-duration-base`, 300ms):** 화면·얼럿·시트·탭바 알약처럼 나타나고 움직이는 모든 것.
- **duration-fast (`--motion-duration-fast`, 120ms):** 버튼의 호버·눌림 반응과 색 변화.
- **stagger (`--motion-stagger`, 40ms):** 여러 요소가 차례로 나타날 때의 간격. 출발 안내 타임라인의 줄이 위에서부터 40ms씩 늦게 나타난다.
- **press-scale (`--motion-press-scale`, 0.98):** 버튼을 눌렀을 때의 크기. 눌렀다 놓으면 원래대로 돌아온다.
- **celebrate-duration (`--motion-celebrate-duration`, 1400ms):** "도착했어요!" 완료 연출. 버튼에서 컨페티(accent·sky·sky-soft·sun·success 색 조각 22개)가 위로 팡 터졌다 떨어지고, 조각이 다 떨어지고 0.5초쯤 머문 뒤에 "도착 기록 완료" 얼럿이 뜬다. 연출과 얼럿이 겹치지 않는다. 움직임 줄이기 설정이면 연출 없이 바로 얼럿이 뜬다.
- **얼럿:** 뒤 배경이 투명에서 나타나고, 얼럿 면은 10px 아래에서 94% 크기로 시작해 제자리로 올라오며 커진다. 모든 얼럿과 시각 선택 창이 같은 모션을 쓴다.
- **상태 전환(색 + 글자 + 점):** "출발할게요"가 "이 계획대로 이동중"으로 바뀔 때 배경색이 부드럽게 변하고, 글자가 아래에서 올라오며 바뀌고, 점 세 개가 차례로 움직인다.
- 움직임 줄이기 설정이면 길이를 거의 0으로 줄이고 눌림 크기 변화도 끈다.

## Components

`components/ui`의 shadcn 컴포넌트를 그대로 쓴다.

- **Button:** variant는 default(primary), outline, secondary, ghost, destructive(danger-subtle), danger(danger 채움 + 흰 글자, 경로 삭제처럼 되돌릴 수 없는 동작), link. 높이는 기본 36px, 큰 것(lg) 52px. 포커스는 `on-surface` 테두리로만 표시한다. 링·그림자는 쓰지 않는다.
- **Switch:** 56×32px 알약 토글. 켜지면 accent, 꺼지면 `toggle-off` 배경에 흰 24px 손잡이. 홈의 "내일 약속이에요"와 설정의 "알림 허용"이 같이 쓴다.
- **알림 허용 안내 얼럿:** "출발할게요"를 눌렀을 때 "N분 뒤 도착 예정" 안내 얼럿은 알림 허용 여부를 아직 고르지 않은 최초 한 번만 띄운다. 이미 허용·거부했거나 설정에서 껐다면 얼럿 없이 넘어가고, 허용 상태면 도착 알림만 바로 예약한다.
- **외출 예약하기(출발까지 30분 넘게 남았을 때):** 내일 약속이거나, 당일이라도 출발까지 30분 넘게 남았으면 하단 버튼이 "외출 예약하기"로 보인다. 누르면 버튼이 `fill-strong` 배경으로 부드럽게 바뀌고 글자가 "당일에 알림을 보내드릴게요"로 올라온다. (예약한 날이 오늘이 되면 "오늘 알림을 보내드릴게요"로 바뀐다.) (이동 중이 아니라 점은 쓰지 않는다.) 알림 허용을 아직 고르지 않았다면 먼저 안내 얼럿을 한 번 띄우고, 알림이 꺼져 있으면 예약하지 않고 이유를 알린다. 예약 뒤에는 버튼 아래에 "예약 취소" 텍스트 버튼이 보인다. 출발까지 30분 이하로 남으면 예약 버튼은 보이지 않고 "출발할게요"가 보인다. (예약해 둔 안내도 30분 전부터 "출발할게요"로 바뀌고, 누르지 않으면 출발 시각에 자동으로 눌린다.)
- **외출 예약 알림:** 출발 1시간 전("오늘 외출 출발 시각은 00:00입니다")과 출발 시각("지금 출발하세요!")에 알림을 보낸다. 알림을 누르면 예약한 경로의 출발 안내 화면이 바로 열린다. 출발 시각까지 "출발할게요"를 누르지 않았다면 출발 시각으로 자동으로 눌린 것으로 기록하고, 이어서 도착 확인 알림을 예약한다. 예약 시각 전에 직접 출발하면 남은 출발 알림은 취소된다.
- **예정된 외출 배너:** 외출 예약한 안내가 있으면 홈 맨 위(제목 아래)에 `glass` 작은 배너로 "예정된 외출 / 내일 18:22 출발 · 도착지"를 보여 준다. 누르면 그 출발 안내 화면이 다시 열리고, 예약한 안내는 뒤로 가도 확인 얼럿 없이 홈으로 돌아온다. 출발 안내 하단 버튼 뒤에는 `surface` 흰색 그라데이션(아래 100% → 위 0%)을 깔아 스크롤한 내용이 버튼·"예약 취소"와 겹쳐 묻히지 않게 한다.
- **설정 화면(`/settings`):** 홈 제목 오른쪽의 설정 아이콘(lucide `settings`, 선 1.5)으로 들어간다. 탭바 없이 `surface`(흰색) 배경에 위쪽 내비게이션 바(뒤로 가기 + 가운데 제목 "설정", 아래 `border-subtle` 선)와 목록으로 구성한다. 목록은 줄 사이를 `border-subtle`로 나누고, "집 주소 변경"(현재 주소를 보조 글자로, 오른쪽 화살표)과 "알림 허용"(Switch) 두 줄이다. 알림을 거절했거나 지원하지 않는 기기에서는 토글을 눌러도 켜지지 않고 안내 토스트만 띄운다.
- **이동 중 카드(`TripProgressCard`):** 이미 출발한 상태라 출발 시각보다 도착 시각이 잘 보이도록, 카드 맨 위에는 "이동중" 같은 상태 줄을 두지 않고, 제목을 두 줄로, 윗줄에 "00:00에 도착해요"(도착 시각은 time 34px 볼드 accent, 나머지와 아랫줄 "즐거운 하루 되세요"는 둘 다 20px Medium. 토큰 눈금(subheading 19px)에 없는 값을 쓴다)로 둔다. 그 아래 진행 막대는 얇은(8px) 알약 선이고, 바탕은 `tab-line`, 지나온 만큼 `sky-soft`→`accent` 그라데이션으로 차오른다. 채워진 끝에는 `accent`(브랜드 파랑) 24px 원 안에 흰 길 안내 화살표(▲, 오른쪽을 가리킴)를 넣은 진행 지점이 얹히고, 아이콘은 11px이다. 원을 겹쳐 쌓는다: 24px 꽉 찬 `accent` 원 위에 흰 화살표, 그 뒤에서 홈의 "이동중" 초록 점과 같은 퍼지는 모션(`animate-ping`, 움직임 줄이기 설정이면 멈춤)이 `accent` 60%로 번지고, 가장 바깥에 34px 방사형 빛(가운데 `accent` 30%에서 바깥으로 갈수록 투명)이 깔린다 (5초마다 진행률 갱신). 선 아래에는 왼쪽 "00:00 출발", 가운데 "도착까지 N분"(caption, accent), 오른쪽 "00:00 도착"을 한 줄로 적는다. 진행 막대 영역과 장소 영역 사이에는 `card-divider`(#DAE5F2) 가로선을 하나 두고, 출발지·도착지는 라벨(caption, `muted-foreground`)과 값(body)을 한 줄에 나열하되 baseline으로 맞춘다.
- **이동 중 카드의 도착 가능 상태:** 출발 안내 하단 버튼과 같은 기준(도착 예정 5분 전부터, `tripPhase`의 arrivable)이 되면 카드가 바뀐다. 상태 줄 없이 제목은 두 줄 "시간이 다 됐어요" / "도착하셨나요?"(22px, Medium. 토큰 눈금(heading 23px)에 없는 값을 쓴다), 막대가 가득 차고 진행 지점은 오른쪽 끝에 있다. 버튼은 나란히 둔다: 왼쪽에 짧은 "상세"(secondary, 80px 고정), 오른쪽에 남는 너비를 모두 쓰는 "도착했어요!"(primary). "도착했어요!"를 누르면 출발 안내의 도착 버튼과 같은 색의 컨페티(홈에서는 버튼 주변이 아니라 버튼 높이에서 화면 양쪽 끝까지 가로 전체로 넓게 터진다) → "도착 기록 완료" 얼럿 → 로드맵 순서로 이어진다. 홈에서 눌러도 안내 화면으로 넘어가지 않고 홈 위에 같은 얼럿을 그대로 띄운다. 이 상태에서는 아래 "놓쳤나요?" 안내 카드를 숨긴다. 홈 제목 아래 보조 글자는 두 상태에서 모두 맞도록 "외출 중이에요."로 둔다.
- **출발지 이름:** 출발지·도착지 모두 같은 규칙으로 적는다: 장소·건물 이름이 있으면 그 이름, 없으면 주소. 현재 위치에서 출발해도 "현재 위치" 대신 이 규칙을 따르고, 주소도 읽지 못할 때만 "현재 위치"로 둔다.
- **현재 위치에서 다시 찾기(이동 중 카드 아래 안내 카드):** 이동 중 카드 아래에 `glass-strong` 카드를 한 장 더 둔다. 왼쪽에 "혹시 지하철이나 버스를 놓쳤나요?"(body-md, 세미볼드 표현)와 "현재 위치에서 다시 검색해드릴게요"(body, `muted-foreground`)를 적고, 오른쪽에 40px 원형 버튼(`surface` 배경 + `divider` 테두리 + 오른쪽 화살표)을 둔다. 눌러서 찾는 동안은 보조 글자가 "경로 찾는 중…"으로 바뀌고 버튼이 잠기며, 못 찾으면 카드 안에 `on-danger` 12px 글자로 이유를 적는다. 찾으면 입력 화면 없이 바로 출발 안내 화면이 열리고, 이때 화면을 나가도 "출발 안내 화면을 나갈까요?" 확인 얼럿은 뜨지 않는다. 홈의 이동 중 카드로 그냥 돌아간다. 조회만 하고 "이어서 출발할게요"를 누르지 않으면 이전 이동 중 카드는 홈에 그대로 남는다. 새 안내로 출발하는 순간에야 놓친 이전 안내를 정리하고(지나온 구간은 로드맵에 이어 붙인다), 그때 홈 카드가 새 출발로 바뀐다.
- **지금 출발 안내(`departNow`):** 출발·도착 시각 카드의 출발 자리에는 "지금" 대신 다른 안과 똑같이 시각을 적고, 약속에 늦을 때만 카드 맨 위 헤더 자리에 빨간 헤더 "N분 늦어요"를 둔다. 일찍 도착하는 경우 문구는 없다.
- **Timeline 탑승 점:** 출발 안내 타임라인에서 지하철 승차·버스 탑승 줄의 점은 20px 원에 노선 색 1.5px 테두리를 두르고, 안에 노선 색 12px 아이콘(지하철 `train-front`, 버스 `bus-front`, 선 2)을 넣어 수단을 구분한다. 그 밖의 줄은 2px 테두리의 12px 점이다. 점·선 열은 20px 너비로 고정해 두 점의 중심과 이어지는 선(실선·점선)이 같은 세로축에 놓인다.- **Badge:** 24px 높이의 알약. 기본은 primary 채움, 보조는 muted, 강조(accent)는 accent-subtle 배경에 accent 글자.
- **Card:** surface 배경, 1px border, 4px 반경. 제목은 heading 글꼴, 설명은 `muted-foreground`.
- **Input:** 44px 높이, muted 배경, border 테두리. 포커스 시 테두리가 `on-surface`로 진해지고, 오류(`aria-invalid`)면 danger 테두리가 된다.
- **Dialog·Alert·시각 선택 창:** `glass-strong` 중앙 패널(16px). 뒤 화면은 `on-surface` 15% 오버레이와 약한 블러로 물린다. 닫기 버튼 기본 제공.
- **Tabs(`components/ui/tabs`, 출발 안내 맨 위, 이전 Filter chip·세그먼티드 컨트롤):** 추천 / 지하철 우선 / 버스 우선 세 칸이 같은 너비인 밑줄 탭. 줄 아래에 `tab-line` 1px 선이 깔리고, 선택된 탭 아래에서 `primary` 2px 밑줄이 `--motion-duration-base`·`--motion-ease`로 옆 탭으로 미끄러진다. 글자는 선택 시 `on-surface`(세미볼드 표현), 아니면 `placeholder`. 후보가 여럿이면 탭 줄은 화면 좌우 끝까지 여백 없이 닿는다. 후보가 여럿이면 탭 아래 가운데에 페이지 인디게이터를 둔다. 경로가 없는 종류의 탭도 비활성으로 두지 않고 눌리며, 누르면 탭 아래에 빈 상태(`EmptyState`)를 보여 준다. 이때는 "출발할게요" 같은 하단 버튼도 숨긴다.
- **빈 상태(`EmptyState`):** 보여 줄 내용이 없을 때 가운데에 두는 안내. 제목(body-md, Medium) "안내 가능한 경로가 없어요", 그 아래 설명(body, `muted-foreground`) "다른 탭에서 경로를 확인해 보세요"를 가운데 정렬하고, 탭 아래 남는 화면(화면 높이 − 위 헤더·탭·아래 탭바 약 224px)의 세로 가운데에서 20px 위에 둔다.
- **출발·도착 시각 카드:** 인디게이터 아래 `glass-strong` 카드(16px). 가운데 정렬로(안쪽 위아래 각 16px) "출발 / 도착" 작은 글자(caption, `muted-foreground`) 아래에 시각(time, 출발만 accent)을 놓고 둘 사이에 오른쪽 화살표를 둔다. "출발"·"도착" 글자와 시각 사이는 5px 띄운다. "약속 N분 전 도착" 문구는 쓰지 않는다. 추천이 아닌 안에서는 카드 맨 위(안쪽 6px 여백)에 컬러 헤더 띠(`accent-subtle` 배경, accent 글자, 10px 반경, 위아래 안쪽 여백 각 9px, 가운데 정렬)로 "추천보다 N분 일찍 나가야 해요"를 적는다. 약속에 늦으면 같은 자리의 헤더 띠가 빨강(`late` #E1213E 글자 + 같은 색 10% 배경)으로 바뀌어 "N분 늦어요"를 적고, 다른 헤더보다 우선한다. `DepartureTimeCard` 컴포넌트.
- **로드맵 선:** 도착 기록마다 출발지에서 도착지까지 한 줄씩 이어 그린다. 지하철 구간은 역을 따라 실선, 걷기·버스 구간은 앞뒤 지점을 직선으로 이은 점선이다. 같은 `primary` 28% 투명이라 겹칠수록 진해진다.
- **Glass card:** 홈의 출발지·도착지·약속 시각 칸, 이동 중 카드, 안내 내역 항목, 로드맵 통계가 쓴다. `glass`(또는 `glass-strong`) + 16px 반경. 코드에서는 `glass`, `glass-strong` 유틸리티로 쓴다.
- **Tab bar:** 화면 아래에 떠 있는 `glass` 막대(16px). 선택된 탭은 `glass-strong` 알약 위에 `primary` 글자·아이콘이다. 탭을 누르면 이 알약이 `--motion-duration-base` 동안 `--motion-ease`로 옆 탭으로 미끄러지고 글자·아이콘 색도 같이 바뀐다. 모션 줄이기 설정에서는 움직이지 않는다. 선택되지 않은 탭은 `tab-label`(#838B91) 글자에 `tab-icon`(#D2D5D9) 아이콘이다. 막대 뒤에는 `sky-pale`이 아래에서 위로 옅게 번져 유리가 보이게 한다.
- **Status bar:** 화면 맨 위 배경색과 같은 색으로 칠한다(`ThemeColor`). 홈·이동 중 홈은 `sky`, 나머지 화면은 `sky-pale`이라 배경이 상태 표시줄까지 끊김 없이 이어진다. 안내 화면의 위쪽 내비게이션도 흰색 대신 `sky-pale` 80% + 블러로 둬서 같은 이음새를 만든다.
- **Sky backdrop:** 홈과 이동 중 홈의 맨 위에 깔리는 하늘(위 sky → sky-soft → 흰색, 한쪽에 sun 번짐, 흰 뭉게구름 세 점). `SkyBackdrop` 컴포넌트.
- **Landing art:** 광고 랜딩(`/welcome`)의 카드 왼쪽에 놓는 80px 동그라미 일러스트. 위 sky-pale → 아래 surface 원 위에 시계(나갈 시각)·선물 상자(참여 선물)를 sky·sun 토큰 색의 그라데이션으로 입체감 있게 그린다. `LandingArt` 컴포넌트.

## Do's and Don'ts

- Do primary 버튼은 한 화면에 하나만 둔다. 나머지 동작은 outline이나 secondary로 내린다.
- Do 글자와 아이콘은 `on-surface`, `muted-foreground`, `on-primary`, `on-danger`만 쓴다. 강조색 위 글자 대비는 WCAG AA(4.5:1)를 지킨다.
- Don't danger(코랄)를 글자·아이콘·테두리 색으로 쓰지 않는다. 채움(`danger-subtle`)에 `on-danger` 글자로만 쓴다.
- Don't accent(파랑)를 출발 시각과 "자주 이용한 경로" 배지 외의 장식에 쓰지 않는다. 한 화면에 파랑이 많으면 시각이 묻힌다. 하늘색(sky)은 배경으로만 쓰고 글자·버튼 색으로 쓰지 않는다.
- Don't 유리 면을 겹겹이 쌓지 않는다. 유리 위의 유리는 흐려져서 글자가 읽히지 않는다.
- Do 회색은 색상(hue) 205°로 맞춘다. 면·선·아이콘의 회색은 채도 2%, 회색 글자(`muted-foreground`, `placeholder`, `tab-label`)는 채도 6%라서 파란 기운이 조금 더 돈다. 밝기만 달라지고 색조는 같다. 보라 쪽으로 기울거나 파란색이 눈에 띄는 회색, 순수한 무채색 회색(#888, #EEE 같은 값)을 새로 만들지 않는다.
- Do 하늘(sky) 위에 바로 올라가는 글자는 `on-sky`(흰색)를, 유리 위의 글자는 `on-surface`·`muted-foreground`를 쓴다.
- Don't 컴포넌트에서 hex 값을 직접 쓰거나 반경을 새로 만들지 않는다. `globals.css`의 토큰과 `rounded-button`, `rounded-input` 같은 이름만 쓴다.
