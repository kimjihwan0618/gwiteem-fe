# Gwiteem Frontend

**생각을 나누고, 좋은 곳을 잇다.** 귀띔(Gwiteem)은 질문 묶음으로 서로의 생각을 알아가는 **속마음**과, 장소를 코스로 엮어 공유하는 **발걸음** 서비스입니다.

초기 데일리 루틴·아침 브리핑 서비스에서 전환했으며 날씨·뉴스·주식·출근 브리핑은 현재 서비스 기능이 아닙니다.

## 현재 서비스

### 속마음

- 일상·관계·직장·소비·취향·여행 6개 카테고리의 질문 묶음을 탐색합니다. 제목 검색, 최신순·참여순 정렬, 15개 단위 더 보기를 지원합니다.
- 로그인 후 1~~12문항의 묶음을 제작합니다. 문항마다 2~~4개의 선택지를 작성하고 전체 공개 또는 링크 공개를 선택합니다. 링크 공개는 링크를 가진 사람이 접근하는 방식이며 초대 전용이 아닙니다.
- 비로그인으로도 모든 문항에 응답할 수 있으며 재제출하면 기존 응답을 갱신합니다. 전체 통계는 참여자와 제작자에게만 제공하고 제작자에게 개별 참여자의 신원·답변을 노출하지 않습니다.
- 참여자가 자신의 답변 공유를 켜면 친구 비교 링크를 발급합니다. 친구는 응답 제출 후 서로의 선택을 비교합니다. 공유 해제·응답 변경 시 기존 비교 토큰은 폐기됩니다.
- 작성자는 묶음을 삭제할 수 있습니다. 게시 후 문항 편집, 대표 이미지 업로드, 유형 점수 계산은 지원하지 않습니다. 이전 단일 질문의 필수 이유·좋아요·댓글은 현재 질문 묶음 기능이 아닙니다.

### 발걸음

- 공개 코스를 제목·지역으로 검색하고 동행 필터, 사진 카드와 커서 기반 추가 조회로 탐색합니다.
- 로그인 후 방문 장소·순서·메모·사진·소개·동행·비용을 작성합니다. 공개 코스에는 2~8곳이 필요하며 임시 저장·수정·삭제를 지원합니다. 임시 저장 코스는 작성자만 조회합니다.
- 상세에서 지도·방문 순서·장소 사진·경로를 확인하고 좋아요·저장·공유·댓글·답글로 소통합니다. 코스와 반응은 실제 백엔드에 저장됩니다.
- 지도·장소 검색·경로는 프론트엔드의 카카오 연동, 장소 사진은 백엔드의 비공개 S3 저장소를 사용합니다.

### 마이와 계정

- 마이에서 내가 만든·참여한 질문 묶음, 내 코스·저장한 코스를 확인합니다.
- 이메일 가입·인증·로그인, 비밀번호 재설정, 카카오·네이버·Google 로그인, 로그아웃·회원 탈퇴를 지원합니다.
- 게스트 참여는 브라우저 식별자로 구분합니다. 로그인 시 현재 브라우저의 응답을 계정에 병합하고 중복 참여는 기존 계정 답변을 유지합니다.

## 화면 구성

| 경로                                 | 역할                                                         |
| ------------------------------------ | ------------------------------------------------------------ |
| `/`                                  | 속마음 질문 묶음 목록                                        |
| `/questions/new`                     | 카테고리 → 제목 → 소개 → 공개 범위 → 문항 → 확인 순서로 제작 |
| `/surveys/[slug]`                    | 응답·전체 통계·친구 비교·작성자 삭제                         |
| `/courses`                           | 발걸음 코스 탐색                                             |
| `/courses/new`, `/courses/[id]/edit` | 코스 작성·수정                                               |
| `/courses/[id]`                      | 코스 상세·반응·댓글                                          |
| `/?view=my`                          | 내 속마음·발걸음 기록                                        |
| `/settings`, `/policies/*`           | 설정·약관·정책                                               |

정책 본문은 `src/app/(page)/policies/type/index.ts`, 공개 전 검토 사항은 [운영·법률 검토](docs/legal-launch-review.md)에서 관리합니다. 모바일·데스크톱에 대응하며 로컬 Pretendard Variable 라이선스는 `public/licenses/Pretendard-OFL.txt`에 있습니다.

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
src/app/(page)/
  (home)/          # 속마음·마이 진입점
  surveys/         # 질문 묶음 목록·제작·상세, hook/schema
  questions/new/   # 질문 묶음 작성 진입점
  courses/         # 코스 목록·작성·상세·수정, hook/schema
  hooks/           # 공통 인증·카테고리 hook
  login/           # 로그인
  register/        # 회원가입
  password-reset/  # 비밀번호 재설정
  settings/        # 설정
  policies/        # 약관·정책
src/app/api/
  surveys/         # 질문 묶음 백엔드 프록시
  courses/         # 코스 프록시·지도 설정·경로 조회
  choices/         # 공통 카테고리 및 레거시 단일 질문 프록시
  auth/            # 인증 프록시·쿠키 처리
src/app/providers/ # 전역 provider
src/components/
  domain/surveys/  # 질문 묶음 카테고리 표지
  domain/choices/  # 재사용 레이아웃 및 레거시 단일 질문 UI
  domain/auth/     # 인증 UI·AuthProvider
  layout/          # 공통 레이아웃
  ui/              # 공통 UI
src/lib/           # HTTP client·응답 검증·query key·SEO
```

## 데이터와 상태 흐름

카테고리 원본은 백엔드 `app/choice_categories.toml`이며 `GET /api/v1/choices/categories`로 조회합니다. 코드·표시명·순서·등록 허용 여부를 여기서 관리하고 변경 후 백엔드를 재시작합니다. 기존 콘텐츠가 참조하는 코드는 삭제·변경하지 않습니다.

```text
화면 → 페이지 hooks → lib/api/client.ts
     → Next.js /api/surveys·/api/courses·/api/auth
     → FastAPI /api/v1/surveys·/api/v1/courses·/api/v1/auth
```

서버 데이터는 TanStack Query, 인증 정보는 `AuthProvider`, 검색·탭·작성 중 입력은 UI 상태로 관리합니다. 인증 토큰은 Next.js 서버의 HTTP-only 쿠키, 게스트 식별자는 브라우저 저장소로 관리합니다. 속마음은 offset 기반, 발걸음은 cursor 기반으로 목록을 추가 조회합니다.

백엔드 스키마를 준비한 뒤 프론트엔드를 배포합니다. 질문 묶음 전환에는 기존 단일 질문 콘텐츠 초기화가 포함되므로 백엔드 `docs/surveys.md`의 백업·적용 절차를 먼저 확인합니다. `/choices` 단일 질문 API와 관련 UI는 레거시이며 현재 속마음은 `/surveys` 구현을 사용합니다.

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

화면 확인 시 질문 묶음 검색·제작·게스트 참여·결과·친구 비교, 코스 작성·저장·댓글, 마이 조회, 중복 제출 방지와 오류 안내를 점검합니다.

## 배포

```bash
npm run build
npm run start
```

NAS 배포에는 저장소의 최신 `package.json`이 포함됩니다. 이름·버전·의존성·기존 스크립트는 유지하고 `start`만 standalone 실행용 `HOSTNAME=0.0.0.0 PORT=2057 node server.js`로 설정합니다. NAS 파일 교체 시 `package.json`도 백업 후 갱신합니다. 빌드·린트용 소스와 도구가 모두 포함되는 패키지는 아니므로 해당 명령은 개발 환경이나 CI에서 실행합니다.

## 속마음 AI 초안

`/questions/new`에서 카테고리 선택 후 제목 단계의 **AI로 초안 만들기**를 사용합니다. 주제와 문항 수(1~12)를 입력하면 제목·소개·선택형 문항을 미리 보여줍니다. **초안 적용** 전에는 기존 입력을 바꾸지 않으며 기존 내용이 있으면 교체 여부를 확인합니다. 적용 후 공개 범위·문항·최종 확인 단계를 거쳐 사용자가 게시합니다.

`POST /api/surveys/ai-draft`는 로그인 필수이며 FastAPI의 동일 경로(`/api/v1` prefix)로 프록시합니다. OpenAI 키와 모델 설정은 백엔드에만 둡니다. 설정 방법은 백엔드 `docs/survey-ai.md`를 참고하세요. 키 미설정·호출 제한·시간 초과 시 오류를 표시하고 수동 작성은 유지합니다. 입력 주제·카테고리·문항 수만 외부 API로 전송하며 참여 답변이나 친구 비교 데이터는 전송하지 않습니다.
