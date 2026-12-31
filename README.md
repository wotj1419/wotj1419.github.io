# 박재서 포트폴리오

React와 TypeScript로 만든 개인 포트폴리오 웹사이트입니다. GitHub Pages로 배포됩니다.

## 개발 환경

- Node.js 22 (프로젝트 루트의 `.nvmrc` 기준)
- npm

Node Version Manager(nvm)를 사용한다면 프로젝트 폴더에서 `nvm use`로 Node 22를 선택할 수 있습니다.

## 시작하기

처음 실행할 때는 잠금 파일 기준으로 의존성을 설치합니다.

```bash
npm ci
```

개발 서버를 실행합니다.

```bash
npm run dev
```

## 소스 구조

`src/main.tsx`가 첫 스크롤 위치를 설정한 뒤 `App`을 렌더링합니다. `App`은 홈과 프로젝트 상세 화면을 전환하고, 상세 화면에 다녀와도 선택한 기술 카테고리를 유지합니다.

| 수정할 내용 | 경로 |
| --- | --- |
| 이름, 연락처, 경력, 기술 설명 | `src/data/profile.ts`, `experiences.ts`, `technologies.ts` |
| 프로젝트 소개, 기술 선택 이유, 문제와 해결 과정 | `src/data/projects/{itda,almang,anvi}.ts` |
| 홈 섹션과 프로젝트 카드 | `src/pages/Home/` |
| 상세 화면 공통 구성과 프로젝트별 체험 | `src/pages/ProjectDetail/` |
| 이미지 확대와 상단 메뉴 | `src/components/common/Screenshot.tsx`, `src/components/layout/Header.tsx` |
| 주소, 뒤로 가기, 포커스 복원 | `src/hooks/useProjectNavigation.ts` |
| 모션 설정과 애니메이션 | `src/hooks/useMotionPreference.ts`, `src/animations/` |
| 새로고침, 스크롤 스냅, 카드 포커스 | `src/hooks/scroll/` |

### 프로젝트 추가

1. `src/types/project.ts`의 `ProjectId`에 주소로 사용할 ID를 추가합니다. 예를 들어 ITDA의 ID는 `itda`이고 공유 주소는 `/#projects/itda`입니다.
2. `src/data/projects/`에 프로젝트 데이터를 만들고 `index.ts`의 `projects` 배열에 카드 노출 순서대로 등록합니다. 기술 아이콘은 `src/data/assets.ts`에서 관리합니다.
3. `src/pages/ProjectDetail/`에 상세 본문과 체험 컴포넌트를 만들고 `ProjectDetailPage.tsx`의 `projectDetailConfig`에 대표 이미지와 이동 버튼, 본문을 연결합니다.
4. 실제 화면은 `public/assets/`에 두고, `ProjectDetailPage.test.tsx`에서 카드 진입과 체험 흐름을 검증합니다.

### 스크롤과 모션

- `initialScroll.ts`는 홈에서 새로고침하면 소개 화면을 보여 줍니다. 프로젝트 상세 링크와 브라우저 기록 이동은 그대로 유지합니다.
- `snapPositions.ts`는 화면 크기와 콘텐츠 높이를 읽어 각 섹션의 시작점과 끝점을 계산합니다. 화면보다 긴 구간에서는 자유롭게 읽을 수 있고 경계에서 다음 구간으로 넘어갑니다.
- `useSectionSnap.ts`가 휠과 터치를 구분합니다. 터치는 기본 스크롤이 끝난 뒤 가까운 경계에서만 위치를 보정합니다. 감도와 시간은 `snapConfig.ts`, 이동 곡선은 `scrollAnimation.ts`에서 조정합니다.
- `usePortfolioMotion.ts`는 한 프레임 안에서 캔버스와 카드 스택, 연락처 위치를 갱신합니다. `sectionReveals.ts`는 화면에 들어온 요소와 기술 필터 변경을 관찰합니다.
- 스타일 적용 순서는 `src/App.tsx`, `src/styles/global.css`, `src/pages/Home/styles/HomePage.css`에서 확인할 수 있습니다. 카드의 높이와 고정 위치를 변경하면 스냅 위치도 함께 확인합니다.

## 검증

변경 사항을 배포하기 전에 아래 명령을 실행합니다.

```bash
npm run format:check
npm run lint
npm test
npm run build
```

브라우저에서는 아래 동작을 데스크톱과 좁은 화면에서 확인합니다.

- 소개 화면부터 연락처까지 양방향으로 이동하고, 기술 필터를 바꾼 뒤에도 마지막 행까지 읽을 수 있는지 확인합니다.
- ITDA의 타임라인과 클립 교체, 알맹이의 시급 수정과 접수, ANVI의 중복 저장 방지를 차례로 실행합니다.
- 이미지 확대를 닫고 상세 화면에서 돌아올 때 원래 카드에 포커스가 복원되는지 확인합니다.
- 모션을 껐을 때 휠로 자유롭게 스크롤할 수 있는지 확인합니다.

## 배포

`main` 브랜치에 변경 사항을 푸시하면 GitHub Actions가 Node.js 22 환경에서 의존성을 설치하고 lint, test, build를 실행한 뒤 GitHub Pages에 배포합니다.

## 로컬 자산 출처와 라이선스

로컬에 복사한 모든 라이선스 전문은 `public/assets/licenses`에 보관합니다.

- Inter 글꼴: [원본](https://github.com/rsms/inter/raw/refs/heads/master/docs/font-files/InterVariable.woff2), SIL Open Font License 1.1 (`Inter-OFL.txt`)
- Pretendard 글꼴: [원본](https://unpkg.com/pretendard@1.3.9/dist/web/variable/woff2/PretendardVariable.woff2), SIL Open Font License 1.1 (`Pretendard-OFL.txt`)
- Devicon 아이콘(기술 스택과 Notion): [원본](https://github.com/devicons/devicon/tree/master/icons), MIT License (`Devicon-MIT.txt`)
- Zustand 아이콘: [원본](https://raw.githubusercontent.com/pmndrs/zustand/main/docs/favicon.ico), MIT License (`Zustand-MIT.txt`)
- Pinia 아이콘: [원본](https://pinia.vuejs.org/logo.svg), MIT License (`Pinia-MIT.txt`)
- [Vue Flow 로고](https://vueflow.dev/icon.svg) · `VueFlow-MIT.txt`
- [TanStack Query 로고](https://github.com/TanStack/query/blob/main/media/emblem-light.svg) · `TanStackQuery-MIT.txt`
- [Axios](https://github.com/devicons/devicon/blob/master/icons/axios/axios-plain.svg) 및 [Jetpack Compose](https://github.com/devicons/devicon/blob/master/icons/jetpackcompose/jetpackcompose-original.svg) 로고 · `Devicon-MIT.txt`
- [Spring Boot](https://spring.io/img/projects/spring-boot.svg)와 [Spring Data JPA](https://spring.io/img/projects/spring-data.svg) 로고는 각 프로젝트의 공식 페이지에서 가져왔습니다.
- [Java](https://github.com/devicons/devicon/blob/master/icons/java/java-original.svg), [Django REST Framework](https://github.com/devicons/devicon/blob/master/icons/djangorest/djangorest-original.svg), [PostgreSQL](https://github.com/devicons/devicon/blob/master/icons/postgresql/postgresql-original.svg), [SQLite](https://github.com/devicons/devicon/blob/master/icons/sqlite/sqlite-original.svg), [Docker](https://github.com/devicons/devicon/blob/master/icons/docker/docker-original.svg) 로고 · `Devicon-MIT.txt`
