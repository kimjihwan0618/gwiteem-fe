# Gwiteem Frontend

**혼자만 궁금했던 것, 함께 알아봐요.** Gwiteem은 질문을 묶어 공유하고, 사람들의 생각과 친구의 속마음을 비교하는 서비스입니다.

일상·관계·직장·소비·취향·여행 여섯 주제에서 질문을 만들고 참여합니다. 이 저장소는 질문 묶음 탐색·제작·공유·응답 결과·친구 비교와 내 기록을 제공하는 Next.js 프론트엔드입니다. 아래 단일 질문·댓글 설명은 남아 있는 레거시 API에 해당합니다.

## 서비스 경험

### 디자인 및 메뉴

- **속마음** (`/`): 카테고리 기본 표지를 갖춘 질문 묶음 목록입니다. 전체 공개와 링크 공개, 비로그인 참여와 친구 비교를 지원합니다.
- **발걸음** (`/courses`): 코스 목록·상세·작성 디자인 미리보기입니다. 예시 자료는 `courses/type/index.ts`에 분리되어 있으며 실제 검색·저장·공유 API는 연결하지 않았습니다. 지도는 방문 순서 설명용 일러스트입니다.
- **마이** (`/?view=my`): 기존 내 활동을 유지하며 `/settings`에서 약관 및 정책으로 이동합니다.
- `/policies/terms`, `/policies/privacy`, `/policies/community`는 비로그인 접근 가능한 이용약관·개인정보 처리방침·서비스 운영정책 검토안입니다. 본문과 운영자 연락처는 `src/app/(page)/policies/type/index.ts`에서 관리합니다. 시행일은 아직 확정하지 않았으며 게시만으로 가입 동의 절차를 대체하지 않습니다. 실제 처리 환경과 공개 전 보완 사항은 [운영·법률 검토](docs/legal-launch-review.md)를 확인하세요.
- 화이트·쿨그레이 배경, 블루 상태 강조, 귀·말풍선 심볼을 사용합니다. Pretendard Variable은 로컬 호스팅하며 라이선스는 `public/licenses/Pretendard-OFL.txt`에 보관합니다.
- 추가된 미리보기 및 정책 페이지는 `noindex`이며 기존 검색 노출 범위는 유지합니다.

1. 오늘의 질문과 질문 목록에서 관심 있는 고민을 찾습니다.
2. 선택지와 해당 선택의 이유를 고르고 참여합니다.
3. 참여 후 선택지별 비율과 이유별 집계를 확인합니다. 기존 선택도 변경할 수 있습니다.
4. 댓글과 답글로 생각을 나누고, 마음에 드는 질문이나 댓글에 좋아요를 남깁니다.
5. 로그인하면 내 선택과 좋아요한 질문을 모아볼 수 있습니다.

비로그인 사용자도 질문·댓글을 조회하고 투표할 수 있습니다. 게스트 선택은 브라우저의 게스트 식별자로 구분하며, 로그인하면 계정의 선택 기록으로 병합합니다. 질문·댓글 좋아요와 댓글·답글 작성에는 로그인이 필요합니다.

## 주요 기능

- **질문 등록**: 메인·내 기록의 ‘질문 만들기’에서 로그인 후 카테고리, 제목, 선택지 2~~4개, 공통 선택 이유 2~~6개를 작성합니다. 미리보기와 입력 검증을 제공하며 게시 후 질문 상세를 엽니다. 임시 저장·수정·삭제는 지원하지 않습니다.
- **질문 탐색**: 직장·소비·관계·일상 다중 카테고리 필터, 참여순·최신순·좋아요순 정렬
- **제목 검색**: 입력창 오른쪽 검색 아이콘 또는 Enter로 검색 실행. 입력만으로는 조회하지 않으며, X 버튼으로 입력값과 적용된 검색어 초기화
- **목록 더 보기**: 15개 단위 커서 페이지네이션, 하단 도달 시 추가 조회 및 실패 시 재시도
- **질문 상세**: 선택지·필수 이유 선택, 투표 결과, 선택 변경, 질문 링크 공유
- **댓글과 답글**: 댓글 최신순 20개씩 조회, 본인 글 수정·삭제, 한 단계 답글, 댓글 좋아요. 답글에는 좋아요가 없으며 원댓글 삭제 시 답글도 삭제
- **내 기록**: 참여한 질문과 좋아요한 질문을 각각 탐색
- **인증**: 이메일 가입·인증·로그인, 비밀번호 재설정, 카카오·네이버·Google 로그인 연동, 로그아웃·회원 탈퇴
- **반응형 UI**: 모바일과 데스크톱에서 질문 목록과 상세 모달 이용

## 기술 스택

- Next.js 16 App Router, React 19, TypeScript
- TanStack Query 5: 서버 상태·조회 캐시·mutation 관리
- Zod 4: API 응답 검증
- Tailwind CSS 4, CVA, clsx, tailwind-merge: 디자인 토큰과 컴포넌트 스타일
- Lucide React: 아이콘
- ESLint, Prettier 및 Tailwind CSS plugin

## 로컬 실행

```bash
npm install
```

저장소 루트에 `.env.local`을 만들고 실행 중인 백엔드 주소를 설정합니다.

```env
API_BASE_URL=http://localhost:8000
```

```bash
npm run dev
```

[로컬 화면](http://localhost:3000)을 엽니다. API 주소에는 `/api/v1`을 붙이지 않습니다. Next.js Route Handler가 백엔드 경로를 조립합니다. `NEXT_PUBLIC_API_BASE_URL`도 대체 설정으로 지원하지만, 서버 프록시용 `API_BASE_URL`을 우선 사용합니다.

질문·인증 기능은 실제 FastAPI와 연결됩니다. 백엔드 주소가 없을 때 자동으로 mock 서비스로 전환하지 않습니다. 소셜 로그인과 이메일 인증은 백엔드의 제공사 설정이 필요합니다.

## 주요 디렉터리

```text
src/
  app/
    (page)/
      (home)/
        page.tsx          # 질문 목록·내 기록·상세 모달 조립
        hooks/            # 질문·투표·좋아요·댓글 API hook, 검색 상태
        type/             # 질문·댓글 타입과 응답 스키마
      hooks/              # 공통 인증 세션 hook
      type/               # 공통 인증 타입과 스키마
      login/              # 로그인
      register/           # 회원가입
      password-reset/     # 비밀번호 재설정
    api/
      choices/            # 질문·투표·좋아요·댓글 백엔드 프록시
      auth/               # 인증 프록시와 쿠키 처리
    providers/            # QueryProvider 등 전역 provider
    globals.css           # 디자인 토큰과 공통 스타일
  components/
    domain/choices/       # 질문 카드·상세·댓글·검색·내 기록 UI
    domain/auth/          # 인증 UI와 AuthProvider
    layout/               # 헤더·푸터·프로필 메뉴
    ui/                   # Button·Skeleton·Toast 등 공통 UI
  lib/
    api/                  # HTTP client, 응답 검증, ApiError
    query-keys.ts         # TanStack Query key 관리
```

## 데이터와 상태 흐름

### 카테고리 관리

카테고리 코드·표시명·순서·신규 등록 허용 여부의 원본은 **백엔드 `app/choice_categories.toml`**입니다. `GET /api/v1/choices/categories`를 프록시하여 조회 필터와 작성 화면에서 함께 사용합니다. 프론트엔드에 카테고리 목록을 별도로 추가하지 않습니다.

설정 변경 후 백엔드를 재시작하면 적용됩니다. `enabled = false`는 신규 등록만 막으며 기존 질문 조회·필터는 유지합니다. 기존 데이터에 사용한 코드는 삭제하거나 변경하지 않습니다. 질문 응답의 `category_label`로 표시명을 출력합니다.

이번 변경은 **백엔드를 먼저 배포한 뒤 프론트엔드를 배포**해야 합니다. DB 마이그레이션은 필요 없습니다. 작성 페이지 `/questions/new`는 `noindex`이며 사이트맵에 포함하지 않습니다. 비로그인 사용자는 로그인 후 작성 화면으로 돌아옵니다.

```text
화면 컴포넌트
  → 페이지 hooks의 useQuery / useMutation
  → lib/api/client.ts
  → Next.js /api/choices 또는 /api/auth
  → FastAPI /api/v1/choices 또는 /api/v1/auth
```

서버 데이터는 TanStack Query, 인증 사용자 정보는 `AuthProvider`, 검색 입력·탭·임시 작성 내용은 UI 상태로 관리합니다. 인증 토큰은 Next.js 서버의 HTTP-only 쿠키로 처리합니다. 게스트 식별자는 브라우저에 저장되며 인증 토큰과 구분합니다.

좋아요·투표는 해당 질문의 캐시를 갱신하고, 댓글 좋아요는 해당 댓글 상태를 반영합니다. 댓글 작성·수정·삭제는 해당 질문의 댓글을 다시 조회합니다. 백그라운드 갱신 중에는 기존 목록을 유지합니다.

## 검색 노출과 SNS 공유

- 검색 노출 대상은 메인(`/`)과 로그인(`/login`)이며 `sitemap.xml`에도 두 주소만 포함합니다.
- 회원가입·비밀번호 재설정·인증 콜백과 질문 모달·내 기록·필터 query URL에는 `noindex`를 적용합니다. UTM 등 허용된 유입 추적 query는 메인과 같은 대표 URL을 사용합니다.
- `robots.txt`는 `/api/`를 제외한 크롤링을 허용해 검색 로봇이 각 페이지의 `noindex`를 읽도록 합니다.
- 운영 대표 도메인과 공통 메타데이터는 `src/lib/seo.ts`에서 관리하며 기본값은 `https://gwiteem.com`입니다.
- 메인·로그인의 제목, 설명, canonical, Open Graph, Twitter Card를 서버에서 출력합니다. 메인에는 서비스명과 설명을 담은 `WebSite` 구조화 데이터를 제공합니다.
- SNS 공유 이미지는 `public/brand/gwiteem-share.png`(1200×630)이며 SVG 원본도 같은 폴더에 보관합니다. 플랫폼이 링크 미리보기를 지원하는 위치에서 사용됩니다.
- `src/app/favicon.ico`, `icon.svg`, `apple-icon.png`는 메인 워드마크의 남색과 이탤릭 `G`를 사용한 탭·홈 화면 아이콘입니다.

운영 배포 후 Search Console에 `https://gwiteem.com/sitemap.xml`을 제출하고 메인·로그인 URL을 검사합니다. SNS 미리보기는 운영 주소와 이미지에 외부에서 접근할 수 있어야 확인할 수 있습니다.

## 방문자 집계 (GA4)

- 루트 레이아웃의 `GoogleAnalytics`가 Gwiteem 웹 스트림 `G-PKNK0FCF19`를 한 번 설치합니다. 기존 GitHub Pages 속성과는 별개입니다.
- production 빌드에서 `gwiteem.com`, `www.gwiteem.com`으로 접속할 때만 수집합니다. 개발 서버·localhost·미리보기 도메인에서는 Google 스크립트를 불러오지 않습니다.
- 측정 ID를 변경하려면 빌드 환경에 `NEXT_PUBLIC_GA_MEASUREMENT_ID`를 설정하고 다시 빌드합니다. 빈 값으로 설정하면 수집을 끕니다. 설정이 없으면 위 Gwiteem ID를 사용합니다.
- 초기 페이지뷰는 Google 태그가 전송합니다. 클라이언트 페이지 이동은 GA4 웹 스트림의 **향상된 측정 → 페이지 조회 → 고급 설정 → 브라우저 기록 이벤트 기반 페이지 변경**을 켜서 집계합니다. 수동 `page_view`는 추가하지 않습니다. 질문 모달처럼 URL을 변경하는 동작도 페이지뷰에 포함될 수 있습니다.
- 배포 후 운영 사이트를 열고 GA4 **보고서 → 실시간**에서 방문을 확인합니다. 광고 차단 확장 프로그램은 수집을 막을 수 있습니다. 로그인·투표·좋아요 등의 별도 맞춤 이벤트는 아직 설정하지 않았습니다.

## 검증

발걸음 코스 게시글의 DB 마이그레이션, 지도 키 설정과 기능 범위는 [발걸음 운영 안내](docs/courses.md)를 참고하세요. 백엔드 마이그레이션을 적용한 뒤 프런트엔드를 배포해야 합니다.

```bash
npm run lint
npm run build
npm run format:check
```

화면 확인 시 검색 아이콘·Enter·X 초기화, 로그인 여부에 따른 참여 권한, mutation 중 중복 클릭 방지, 오류 안내, 모바일 레이아웃을 점검합니다.

## 배포

```bash
npm run build
npm run start
```

NAS 배포에는 저장소의 최신 `package.json`이 포함됩니다. 이름·버전·의존성·기존 스크립트는 유지하고 `start`만 standalone 실행용 `HOSTNAME=0.0.0.0 PORT=2057 node server.js`로 설정합니다. NAS 파일 교체 시 `package.json`도 백업 후 갱신합니다. 빌드·린트용 소스와 도구가 모두 포함되는 패키지는 아니므로 해당 명령은 개발 환경이나 CI에서 실행합니다.

# 속마음 질문 묶음

속마음 홈은 기존 목록·사이드바 구성을 유지하면서 일상·관계·직장·소비·취향·여행 기본 표지를 표시합니다. `/questions/new`는 카테고리 → 제목 → 소개(선택) → 공개 범위 → 문항 → 확인 순서로 진행합니다. 각 단계의 입력을 유지하며 문항은 하나씩 편집합니다. 1~12문항과 전체 공개/링크 공개를 설정하고, `/surveys/[slug]`에서 비로그인 참여·전체 응답 통계·동의 기반 친구 비교를 제공합니다. 대표 이미지 업로드와 유형 점수 계산은 포함하지 않습니다.

페이지 구현과 API hook/schema는 `src/app/(page)/surveys`, 표지는 `src/components/domain/surveys/CategoryCover`, 서버 프록시는 `src/app/api/surveys`에 있습니다. 마이 페이지에서 직접 만든 묶음과 참여한 묶음을 조회합니다. 상세 페이지는 noindex이며 기존 검색 노출 정책과 사이트맵을 유지합니다.
