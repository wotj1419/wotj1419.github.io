import { localTechnologyIconPaths } from './assets'

export type Project = {
  id: string
  title: string
  badge: string
  period: string
  subtitle: string
  award?: string
  description: string
  heroImage: string
  imageWidth: number
  imageHeight: number
  highlight?: string
  team: string
  role: string
  work: string
  intro: string
  tech: string[]
  features: string[]
  techReasons: { name: string; reason: string }[]
  troubleshootings: { title?: string; problem: string; solution: string }[]
  retrospective: string
}

export const profile = {
  name: '박재서',
  englishName: 'PARK JAESEO',
  role: 'Frontend Developer',
  email: 'swotjoo@gmail.com',
  github: 'https://github.com/wotj1419',
  resume: '/assets/portfolio-jaeseo.pdf',
}

export const techCategories = ['전체', 'Frontend', 'Languages', 'Backend', 'Tools'] as const
export type TechCategory = (typeof techCategories)[number]
type Technology = {
  name: keyof typeof localTechnologyIconPaths
  category: Exclude<TechCategory, '전체'>
  usage: string
  icon: string
}

const tech = (
  name: Technology['name'],
  category: Technology['category'],
  usage: string,
): Technology => ({ name, category, usage, icon: localTechnologyIconPaths[name] })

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

export const experiences = [
  {
    period: '2025.07 - 2026.06',
    title: '삼성청년SW·AI아카데미 수료',
    label: 'SSAFY 14기',
    details: [
      'React·Vue·Android 기반 팀 프로젝트 3건 수행',
      '프론트엔드 3인 팀을 이끌며 기능 범위와 개발 순서 조율',
      '에딘트와 온라인 시험 감독 서비스 개발',
      'SSAFY 공통 프로젝트 최우수상 수상',
    ],
  },
  { period: '2025.12', title: '정보처리기사', label: '한국산업인력공단', details: [] },
  {
    period: '2023.03 - 2025.02',
    title: '조선대학교 전자공학부(전자공학전공)',
    label: '졸업',
    details: [],
  },
]
export const awards = [
  {
    title: 'SSAFY 공통 프로젝트 최우수상',
    date: '2026.02',
    description: 'ITDA — 노드 기반 AI 영상 제작 협업 플랫폼',
  },
]

export const projects: Project[] = [
  {
    id: 'itda',
    title: 'ITDA',
    badge: 'Frontend · UI 기획',
    period: '2026.01 ~ 2026.02',
    subtitle: '노드 기반 AI 영상 제작 플랫폼',
    award: 'SSAFY 공통 프로젝트 최우수상',
    heroImage: '/assets/project-itda.webp',
    imageWidth: 2005,
    imageHeight: 1040,
    team: '총 6명 · 프론트엔드 2명',
    description:
      'Vue Flow로 장면별 영상 생성 상태를 보여 주는 편집기를 구현했습니다. 여러 후보를 미리 봐도 사용자가 확정할 때까지 타임라인의 기존 클립이 유지됩니다.',
    highlight: '모바일 랜딩 페이지 초기 전송량 약 91.8% 감소',
    role: '프론트엔드 개발 · UI 기획',
    work: '영상 제작 화면을 기획하고 Vue 3와 Vue Flow로 씬 편집기를 구현했습니다. 영상별 생성 상태를 표시하고 미리보기와 타임라인을 연동했습니다.',
    intro:
      '팀원과 함께 시나리오와 스토리보드를 만들고, AI로 같은 장면의 영상 후보를 여러 개 생성합니다. 원하는 클립을 골라 타임라인에 배치하면 하나의 영상으로 합쳐 내려받을 수 있습니다.',
    tech: ['VueJS', 'TypeScript', 'JavaScript', 'Pinia'],
    features: [
      '시나리오와 스토리보드를 바탕으로 장면별 AI 이미지·영상 생성',
      '씬 편집기에서 노드별 생성 상태 확인과 영상 후보 미리보기',
      '클릭이나 Enter·Space 키로 클립을 선택할 수 있고, 재생 위치에 맞춰 현재 클립이 강조됩니다.',
      '팀원의 커서 위치와 편집 중인 노드의 잠금 상태를 공유하는 공동 편집',
    ],
    techReasons: [
      {
        name: 'Vue 3 + Vue Flow',
        reason:
          '어떤 이미지에서 출발했는지 따라갈 수 있도록 Vue Flow로 원본 이미지와 영상 후보를 선으로 연결했습니다.',
      },
      {
        name: 'TypeScript',
        reason:
          '생성 요청에 필요한 값과 서버가 반환하는 작업 ID, 진행 상태, 결과 데이터의 타입을 정의했습니다.',
      },
      {
        name: 'Pinia',
        reason:
          'Pinia에서 미리보기 중인 노드 ID와 타임라인에 확정한 클립을 따로 관리했습니다. 각 노드는 이 ID를 확인해 다른 후보가 재생되면 기존 영상을 멈춥니다.',
      },
    ],
    troubleshootings: [
      {
        problem:
          '카메라 움직임과 길이를 정하고 생성을 누르면 결과가 나오기까지 시간이 걸립니다. 여러 영상을 만들 때는 어떤 요청이 아직 처리 중인지 구분하기 어렵습니다.',
        solution:
          '서버에서 받은 작업 ID로 진행 상황을 조회해 각 노드에 생성 중·완료·실패 상태를 표시했습니다. 생성 중에는 같은 요청을 다시 보내지 못하도록 했습니다.',
      },
      {
        problem:
          '영상 후보를 재생할 때마다 타임라인까지 바뀌면 비교를 마친 뒤 기존 클립을 다시 찾아야 합니다.',
        solution: '‘타임라인에 확정’을 누를 때만 해당 장면의 클립을 교체하도록 했습니다.',
      },
      {
        problem:
          '랜딩 페이지에 접속하자마자 화면 밖의 대표 영상과 편집용 협업 코드까지 내려받고 있었습니다.',
        solution:
          'IntersectionObserver로 영상 영역이 화면에 가까워질 때 대표 영상을 불러오고, 협업 코드는 프로젝트 화면에 들어갈 때 불러오도록 바꿨습니다. 애니메이션 초기화 시점과 이미지 용량도 함께 조정했습니다.',
      },
    ],
    retrospective:
      '편집기에서 사용자가 보고 있는 영상과 최종 결과에 넣기로 한 영상은 다를 수 있습니다. 두 상태를 분리하면서 어떤 동작이 편집 결과를 바꿔야 하는지 명확해졌습니다. 프로젝트 종료 후에는 Lighthouse와 네트워크 기록으로 초기 전송량의 대부분을 차지한 대표 영상을 찾아 먼저 개선했습니다.',
  },
  {
    id: 'almang',
    title: '알맹이',
    badge: 'Frontend Lead',
    period: '2026.02 ~ 2026.03',
    subtitle: '소상공인 근태·급여 관리 서비스',
    heroImage: '/assets/project-almang.webp',
    imageWidth: 2880,
    imageHeight: 1601,
    team: '총 6명 · 프론트엔드 3명',
    description:
      '프론트엔드 3인 팀을 이끌며 첫 버전의 기능 범위와 개발 순서를 정했습니다. 점주가 정한 시급 범위 안에서 직원이 입찰하는 대타 경매와 근무 일정 화면을 구현했습니다.',
    role: '프론트엔드 파트 팀장',
    work: '프론트엔드 3인 팀을 이끌며 와이어프레임에서 첫 버전에 필요한 기능을 추렸습니다. 기능 간 의존성에 따라 개발 순서를 정하고, 팀원들이 다루고 싶은 기술을 고려해 역할을 나눴습니다. 저는 대타 경매와 직원·근무 일정 관리 화면을 구현했습니다.',
    intro:
      '매장에 결원이 생기면 점주가 근무 시간과 시급 범위를 정해 대타를 모집하고, 직원은 희망 시급을 제안합니다. 같은 앱에서 QR 코드로 출퇴근을 기록하고 급여명세서와 전자 근로계약서도 확인할 수 있습니다.',
    tech: ['ReactJS', 'Zustand', 'TailwindCSS', 'TypeScript'],
    features: [
      '로그인한 사용자의 역할과 매장 가입 상태에 따라 매장 등록, 초대 코드 입력, 승인 대기 화면으로 안내',
      '직원 초대와 매장 가입 승인, 요일별 근무자 조회 및 일정 변경',
      '점주의 대타 공고 등록·수정과 지원자 선정, 직원의 희망 시급 입찰',
      '급여명세서 조회와 문서함의 전자 근로계약서 확인',
    ],
    techReasons: [
      {
        name: 'React + TypeScript',
        reason:
          '같은 공고에서 점주는 지원자 목록을, 직원은 입찰 양식을 확인합니다. 역할별로 컴포넌트를 나누고 각 화면에 필요한 데이터 타입을 정의했습니다.',
      },
      {
        name: 'Zustand',
        reason:
          '여러 화면에서 사용하는 로그인 정보와 역할, 선택한 매장을 저장해 새로고침 후에도 같은 매장에서 작업을 이어갈 수 있게 했습니다.',
      },
      {
        name: 'TanStack Query',
        reason:
          '근무표는 매장과 요일, 개인 일정은 매장과 사용자 ID를 기준으로 쿼리 키를 구분했습니다. 일정을 변경하면 관련 캐시를 무효화해 최신 정보를 다시 불러오도록 했습니다.',
      },
      {
        name: 'Axios',
        reason:
          '인증 오류를 공통으로 처리하면서도 로그인 실패는 입력 화면에서 안내할 수 있도록 응답 인터셉터에서 요청을 구분했습니다.',
      },
    ],
    troubleshootings: [
      {
        problem:
          '희망 시급을 한 자리씩 입력하는 동안에도 최저 금액과 비교하면, 금액을 다 쓰기 전에 오류가 뜹니다.',
        solution:
          '다섯 자리 미만일 때는 금액 범위 오류를 표시하지 않고, 입찰 버튼은 입력값이 허용 범위에 있을 때만 활성화했습니다. 제출할 때도 빈 값과 상·하한을 다시 검사했습니다.',
      },
      {
        problem:
          '비밀번호를 잘못 입력하면 로그인 페이지가 다시 열려 오류 메시지를 확인하기 어려웠습니다. 공통 인터셉터가 모든 401 응답을 세션 만료로 처리하고 있었습니다.',
        solution:
          '로그인 요청에서 발생한 401 응답을 공통 세션 만료 처리에서 제외했습니다. 로그인 화면을 유지한 채 입력란 아래에 오류를 표시해 바로 다시 시도할 수 있게 했습니다.',
      },
      {
        problem:
          '매장 가입을 승인받기 전에 빈 일정표가 보이면 직원은 승인 대기 중인지, 배정된 근무가 없는지 구분하기 어렵습니다.',
        solution:
          '초대 코드를 입력한 직원은 점주가 승인할 때까지 매장 합류 화면에서 대기하도록 했습니다. 승인 후에는 스케줄을 열 수 있고, 선택한 날짜에 근무 기록이 없으면 달력을 유지한 채 출퇴근 기록 영역에 안내를 표시했습니다.',
      },
    ],
    retrospective:
      '대타 경매에서는 점주가 정한 시급 범위가 직원의 입찰 조건이 되고, 직원이 제안한 금액은 다시 점주의 선택 기준이 됩니다. 역할을 나눌 때 각 화면에서 주고받는 정보까지 함께 정하는 일이 중요하다는 점을 배웠습니다.',
  },
  {
    id: 'anvi',
    title: 'ANVI',
    badge: 'Frontend / Android',
    period: '2026.04 ~ 2026.05',
    subtitle: '온디바이스 AI 온라인 시험 감독 서비스',
    heroImage: '/assets/project-anvi.webp',
    imageWidth: 1920,
    imageHeight: 1080,
    team: '총 6명 · 프론트엔드·Android 2명',
    description:
      '에딘트와 함께 개발한 서비스입니다. React와 TypeScript로 감독관의 시험 생성 화면과 API를 연동했습니다. 응시자용 Android 앱에서는 사전 점검 결과가 중복 저장되지 않도록 했습니다.',
    role: '프론트엔드 · Android 개발',
    work: '웹·앱 와이어프레임을 설계하고, React로 만든 감독관 웹에서 프로필 조회와 시험 생성 API를 연동했습니다. 응시자 앱에서는 시험 입장과 사전 점검 화면을 구현했습니다.',
    intro:
      '에딘트와 함께 개발한 온라인 시험 감독 서비스입니다. 스마트폰 AI가 의심 상황을 감지하면 감독관이 웹에서 비식별 이미지와 기록을 검토해 부정행위 여부를 판정합니다.',
    tech: ['ReactJS', 'TypeScript', 'Vite', 'TailwindCSS', 'Android', 'Kotlin'],
    features: [
      '배터리, 네트워크, 저장 공간, 무음 모드, 블루투스 상태 확인 및 재점검',
      '신분증과 얼굴 촬영 안내, 본인 확인 결과 표시 및 재촬영',
      '주변 환경 촬영과 사진 검토, 예시 이미지에 맞춘 보조 카메라 배치',
      '감독관 웹에서 시험 생성, 응시자별 감지 이력 조회 및 판정',
    ],
    techReasons: [
      {
        name: 'Kotlin + Jetpack Compose',
        reason:
          '점검 결과와 저장 상태에 맞춰 안내 문구와 버튼을 함께 갱신할 수 있도록 ViewModel의 상태를 Compose 화면에 연결했습니다.',
      },
      {
        name: 'CameraX',
        reason:
          '응시자가 촬영 범위와 진행 상황을 확인할 수 있도록 CameraX 미리보기 화면에 촬영 가이드를 표시했습니다. 촬영 후에는 사진을 검토하고 다음 단계로 이동할 수 있게 했습니다.',
      },
      {
        name: 'React + TypeScript',
        reason:
          '감독관 프로필 조회와 시험 생성 API의 요청·응답 타입을 정의했습니다. 계산한 입장 시각과 형식을 통일한 응시자 목록을 하나의 시험 생성 요청으로 묶어 서버에 전달했습니다.',
      },
    ],
    troubleshootings: [
      {
        title: '블루투스 권한을 요청한 뒤 다시 점검하기',
        problem:
          '블루투스 연결 권한이 없으면 기기 상태를 확인할 수 없어 같은 점검을 반복해도 통과하기 어렵습니다.',
        solution:
          '점검에 실패한 항목을 확인해 블루투스 연결 권한이 필요할 때만 요청하고, 응시자가 응답하면 기기 상태를 다시 점검하도록 했습니다.',
      },
      {
        title: '점검 결과의 중복 저장 방지',
        problem:
          '주변 환경 사진을 검토한 뒤 저장이 끝나기 전에 ‘다음 단계’를 다시 누르면 같은 결과가 여러 번 전송될 수 있었습니다.',
        solution:
          'ViewModel의 isSaving 값으로 저장 진행 여부를 관리했습니다. 저장이 끝나기 전까지 같은 요청을 차단하고 화면에 진행 상태를 표시했습니다.',
      },
      {
        title: '자동 전환과 터치가 겹칠 때',
        problem:
          '카메라 배치를 마치면 ‘자세교정 완료’ 배너가 나타납니다. 응시자가 배너를 누르는 순간 자동 전환이 시작되면 다음 화면이 두 번 열릴 수 있었습니다.',
        solution:
          '배치 완료 1초 뒤의 자동 전환과 배너 터치를 하나의 completeOnce 함수로 처리했습니다. 첫 요청에만 화면을 전환하고, 점검을 다시 시작하면 전환 여부를 초기화했습니다.',
      },
    ],
    retrospective:
      '미리 기기를 점검하는 응시자에게는 완료 안내가 필요했고, 시험에 입장하는 응시자에게는 다음 단계로 넘어가는 버튼이 필요했습니다. 같은 화면을 여러 곳에서 사용할 때는 사용자가 어떤 목적으로 들어왔는지에 따라 완료 후 동작까지 정해야 한다는 점을 배웠습니다.',
  },
]
