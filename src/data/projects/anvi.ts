import type { Project, TechReason, CaseStudy } from '../../types/project'

export const anviProject: Project = {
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
  technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Android', 'Kotlin'],
  retrospective:
    '미리 기기를 점검하는 응시자에게는 완료 안내가 필요했고, 시험에 입장하는 응시자에게는 다음 단계로 넘어가는 버튼이 필요했습니다. 같은 화면을 여러 곳에서 사용할 때는 사용자가 어떤 목적으로 들어왔는지에 따라 완료 후 동작까지 정해야 한다는 점을 배웠습니다.',
}

export const techReasons = {
  compose: {
    name: 'Kotlin + Jetpack Compose',
    reason:
      '점검 결과와 저장 상태에 맞춰 안내 문구와 버튼을 함께 갱신할 수 있도록 ViewModel의 상태를 Compose 화면에 연결했습니다.',
  },
  camera: {
    name: 'CameraX',
    reason:
      '응시자가 촬영 범위와 진행 상황을 확인할 수 있도록 CameraX 미리보기 화면에 촬영 가이드를 표시했습니다. 촬영 후에는 사진을 검토하고 다음 단계로 이동할 수 있게 했습니다.',
  },
  web: {
    name: 'React + TypeScript',
    reason:
      '감독관 프로필 조회와 시험 생성 API의 요청·응답 타입을 정의했습니다. 계산한 입장 시각과 형식을 통일한 응시자 목록을 하나의 시험 생성 요청으로 묶어 서버에 전달했습니다.',
  },
} satisfies Record<string, TechReason>

export const caseStudies = {
  permission: {
    title: '블루투스 권한을 요청한 뒤 다시 점검하기',
    problem:
      '블루투스 연결 권한이 없으면 기기 상태를 확인할 수 없어 같은 점검을 반복해도 통과하기 어렵습니다.',
    solution:
      '점검에 실패한 항목을 확인해 블루투스 연결 권한이 필요할 때만 요청하고, 응시자가 응답하면 기기 상태를 다시 점검하도록 했습니다.',
  },
  saving: {
    title: '점검 결과의 중복 저장 방지',
    problem:
      '주변 환경 사진을 검토한 뒤 저장이 끝나기 전에 ‘다음 단계’를 다시 누르면 같은 결과가 여러 번 전송될 수 있었습니다.',
    solution:
      'ViewModel의 isSaving 값으로 저장 진행 여부를 관리했습니다. 저장이 끝나기 전까지 같은 요청을 차단하고 화면에 진행 상태를 표시했습니다.',
  },
  transition: {
    title: '자동 전환과 터치가 겹칠 때',
    problem:
      '카메라 배치를 마치면 ‘자세교정 완료’ 배너가 나타납니다. 응시자가 배너를 누르는 순간 자동 전환이 시작되면 다음 화면이 두 번 열릴 수 있었습니다.',
    solution:
      '배치 완료 1초 뒤의 자동 전환과 배너 터치를 하나의 completeOnce 함수로 처리했습니다. 첫 요청에만 화면을 전환하고, 점검을 다시 시작하면 전환 여부를 초기화했습니다.',
  },
} satisfies Record<string, CaseStudy>

export const features = [
  '배터리, 네트워크, 저장 공간, 무음 모드, 블루투스 상태 확인 및 재점검',
  '신분증과 얼굴 촬영 안내, 본인 확인 결과 표시 및 재촬영',
  '주변 환경 촬영과 사진 검토, 예시 이미지에 맞춘 보조 카메라 배치',
  '감독관 웹에서 시험 생성, 응시자별 감지 이력 조회 및 판정',
]
