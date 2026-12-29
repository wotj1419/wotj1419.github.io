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

## 검증

변경 사항을 배포하기 전에 아래 명령을 실행합니다.

```bash
npm run lint
npm test
npm run build
```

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
