import { technologyIcons, type TechnologyName } from './assets'

export const techCategories = ['전체', 'Frontend', 'Languages', 'Backend', 'Tools'] as const
export type TechCategory = (typeof techCategories)[number]
type Technology = {
  name: TechnologyName
  category: Exclude<TechCategory, '전체'>
  usage: string
  icon: string
}

const tech = (
  name: Technology['name'],
  category: Technology['category'],
  usage: string,
): Technology => ({ name, category, usage, icon: technologyIcons[name] })

export const technologies = [
  tech('React', 'Frontend', '웹 화면 구현'),
  tech('Vue 3', 'Frontend', '편집 화면 구현'),
  tech('TypeScript', 'Languages', 'API 타입 정의'),
  tech('JavaScript', 'Languages', '사용자 입력 처리'),
  tech('HTML5', 'Languages', '웹 문서 구조 설계'),
  tech('CSS', 'Languages', '반응형 레이아웃'),
  tech('Vue Flow', 'Frontend', '노드 편집기 구현'),
  tech('Pinia', 'Frontend', '편집 상태 관리'),
  tech('Zustand', 'Frontend', '전역 상태 관리'),
  tech('TanStack Query', 'Frontend', '서버 데이터 캐싱'),
  tech('Axios', 'Frontend', 'API 요청·오류 처리'),
  tech('Tailwind CSS', 'Frontend', '컴포넌트 스타일링'),
  tech('Android', 'Frontend', '모바일 앱 개발'),
  tech('Kotlin', 'Languages', '기기 상태 점검'),
  tech('Jetpack Compose', 'Frontend', '앱 화면 구현'),
  tech('Vite', 'Frontend', '개발 서버·빌드'),
  tech('Python', 'Languages', '데이터 처리'),
  tech('Java', 'Languages', '게임 세션 관리'),
  tech('Django', 'Backend', '웹 서버 개발'),
  tech('Django REST Framework', 'Backend', '영화 검색·좋아요 API'),
  tech('Spring Boot', 'Backend', '게임 기록 API 구현'),
  tech('Spring Data JPA', 'Backend', '데이터 저장·조회'),
  tech('PostgreSQL', 'Backend', '게임 기록 테이블 설계'),
  tech('SQLite', 'Backend', '영화·사용자 정보 저장'),
  tech('Docker', 'Tools', '로컬 DB 환경 구성'),
  tech('Git', 'Tools', '코드 버전 관리'),
  tech('GitHub', 'Tools', '코드 공유·리뷰'),
  tech('GitLab', 'Tools', '브랜치 병합 관리'),
  tech('Jira', 'Tools', '개발 일정 관리'),
  tech('Figma', 'Tools', '와이어프레임 설계'),
  tech('Notion', 'Tools', '기획·개발 문서화'),
]
