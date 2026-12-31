import type { Project, TechReason, CaseStudy } from '../../types/project'

export const itdaProject: Project = {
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
  technologies: ['Vue 3', 'TypeScript', 'JavaScript', 'Pinia'],
  retrospective:
    '편집기에서 사용자가 보고 있는 영상과 최종 결과에 넣기로 한 영상은 다를 수 있습니다. 두 상태를 분리하면서 어떤 동작이 편집 결과를 바꿔야 하는지 명확해졌습니다. 프로젝트 종료 후에는 Lighthouse와 네트워크 기록으로 초기 전송량의 대부분을 차지한 대표 영상을 찾아 먼저 개선했습니다.',
}

export const techReasons = {
  vueFlow: {
    name: 'Vue 3 + Vue Flow',
    reason:
      '어떤 이미지에서 출발했는지 따라갈 수 있도록 Vue Flow로 원본 이미지와 영상 후보를 선으로 연결했습니다.',
  },
  typeScript: {
    name: 'TypeScript',
    reason:
      '생성 요청에 필요한 값과 서버가 반환하는 작업 ID, 진행 상태, 결과 데이터의 타입을 정의했습니다.',
  },
  pinia: {
    name: 'Pinia',
    reason:
      'Pinia에서 미리보기 중인 노드 ID와 타임라인에 확정한 클립을 따로 관리했습니다. 각 노드는 이 ID를 확인해 다른 후보가 재생되면 기존 영상을 멈춥니다.',
  },
} satisfies Record<string, TechReason>

export const caseStudies = {
  generation: {
    problem:
      '카메라 움직임과 길이를 정하고 생성을 누르면 결과가 나오기까지 시간이 걸립니다. 여러 영상을 만들 때는 어떤 요청이 아직 처리 중인지 구분하기 어렵습니다.',
    solution:
      '서버에서 받은 작업 ID로 진행 상황을 조회해 각 노드에 생성 중·완료·실패 상태를 표시했습니다. 생성 중에는 같은 요청을 다시 보내지 못하도록 했습니다.',
  },
  timeline: {
    problem:
      '영상 후보를 재생할 때마다 타임라인까지 바뀌면 비교를 마친 뒤 기존 클립을 다시 찾아야 합니다.',
    solution: '‘타임라인에 확정’을 누를 때만 해당 장면의 클립을 교체하도록 했습니다.',
  },
  landing: {
    problem:
      '랜딩 페이지에 접속하자마자 화면 밖의 대표 영상과 편집용 협업 코드까지 내려받고 있었습니다.',
    solution:
      'IntersectionObserver로 영상 영역이 화면에 가까워질 때 대표 영상을 불러오고, 협업 코드는 프로젝트 화면에 들어갈 때 불러오도록 바꿨습니다. 애니메이션 초기화 시점과 이미지 용량도 함께 조정했습니다.',
  },
} satisfies Record<string, CaseStudy>

export const timelineSelection =
  '클릭이나 Enter·Space 키로 클립을 선택할 수 있고, 재생 위치에 맞춰 현재 클립이 강조됩니다.'
export const features = [
  '시나리오와 스토리보드를 바탕으로 장면별 AI 이미지·영상 생성',
  '씬 편집기에서 노드별 생성 상태 확인과 영상 후보 미리보기',
  timelineSelection,
  '팀원의 커서 위치와 편집 중인 노드의 잠금 상태를 공유하는 공동 편집',
]
