import { useState } from 'react'
import type { Project } from '../../../data/portfolio'
import { CodeLink, StateFlow, ProjectHeading, Screenshot } from '../components/ProjectSections'
import './itda.css'

const editorImage = '/assets/itda/editor.png'

const areas = [
  { label: '원본 이미지', x: 35, y: 22, centerX: 45 },
  { label: '생성 설정', x: 73, y: 29, centerX: 87 },
  { label: '영상 후보', x: 13, y: 80, centerX: 27 },
  { label: '타임라인', x: 41, y: 94, centerX: 27 },
]

function EditorTour({ project }: { project: Project }) {
  const [activeAreaIndex, setActiveAreaIndex] = useState(0)
  const captions = [
    project.techReasons[0].reason,
    '오른쪽 패널에서 이미지의 스타일과 시간대, 분위기를 고릅니다. 영상 노드를 선택하면 카메라 움직임과 영상 길이를 설정할 수 있습니다.',
    '같은 샷에서 만든 후보를 각각의 노드에 표시합니다. 초록색 테두리와 별표로 타임라인에 넣은 영상을 구분합니다.',
    project.features[2],
  ]
  return (
    <section
      id="itda-tour"
      tabIndex={-1}
      aria-label="씬 편집기 둘러보기"
      className="itda-tour project-tour"
    >
      <div className="itda-row">
        <h3>Vue Flow 씬 편집기</h3>
        <Screenshot title="씬 편집기" src={editorImage} focusArea={areas[activeAreaIndex]} />
      </div>
      <div className="itda-canvas">
        <img
          src={editorImage}
          width="1558"
          height="763"
          alt="원본 이미지에서 여러 샷과 영상으로 이어지는 씬 편집기 전체 화면"
        />
        {areas.map(({ label, x, y }, i) => (
          <button
            key={label}
            className="itda-pin"
            style={{ left: x + '%', top: y + '%' }}
            aria-label={label + ' 위치'}
            aria-pressed={activeAreaIndex === i}
            onClick={() => setActiveAreaIndex(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="itda-areas">
        {areas.map(({ label }, i) => (
          <button
            key={label}
            aria-pressed={activeAreaIndex === i}
            onClick={() => setActiveAreaIndex(i)}
          >
            <span aria-hidden="true">{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite">{captions[activeAreaIndex]}</p>
    </section>
  )
}

const steps = [
  {
    image: 'original',
    label: '기존 클립',
    preview: 1,
    timeline: 1,
    caption: '초록색 테두리와 별표가 있는 첫 번째 영상이 타임라인에 들어 있습니다.',
  },
  {
    image: 'preview',
    label: '후보 미리보기',
    preview: 2,
    timeline: 1,
    caption: '두 번째 영상을 재생해도 타임라인에는 첫 번째 영상이 남아 있습니다.',
  },
  {
    image: 'request',
    label: '확정 전',
    preview: 2,
    timeline: 1,
    caption: '두 번째 영상 아래의 확정 버튼에 마우스를 올리면 버튼이 초록색으로 바뀝니다.',
  },
  {
    image: 'confirmed',
    label: '클립 교체',
    preview: 2,
    timeline: 2,
    caption: '버튼을 누르면 두 번째 영상에 별표가 생기고 해당 장면의 클립이 바뀝니다.',
  },
]

function ClipComparison() {
  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const step = steps[activeStepIndex]
  return (
    <div className="itda-sequence">
      <img
        key={step.image}
        width="612"
        height="508"
        src={'/assets/itda/' + step.image + '.webp'}
        alt={step.label + ' 화면'}
        loading="lazy"
      />
      <div>
        <strong>샘플 영상 두 개로 확인한 동작</strong>
        <div className="itda-steps">
          {steps.map(({ label }, i) => (
            <button
              key={label}
              onClick={() => setActiveStepIndex(i)}
              aria-pressed={activeStepIndex === i}
            >
              <span aria-hidden="true">0{i + 1}</span>
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <StateFlow
            steps={[
              ['미리보기', '영상 ' + step.preview],
              ['확정 여부', step.preview !== step.timeline ? '미확정' : '확정'],
              ['타임라인', '영상 ' + step.timeline],
            ]}
          />
          <p>{step.caption}</p>
        </div>
      </div>
    </div>
  )
}

function Metric({
  label,
  before,
  after,
  unit,
  difference,
}: {
  label: string
  before: number
  after: number
  unit: string
  difference: string
}) {
  return (
    <figure className="itda-metric">
      <figcaption>
        {label}
        <strong>{difference}</strong>
      </figcaption>
      {[before, after].map((value, i) => (
        <div key={value}>
          {i ? '개선 후' : '개선 전'}
          <span>
            <i style={{ width: (value / before) * 100 + '%' }} />
          </span>
          <b>
            {value.toFixed(2)}
            {unit}
          </b>
        </div>
      ))}
    </figure>
  )
}

export function ItdaDetail({ project }: { project: Project }) {
  const [generation, timeline, landing] = project.troubleshootings
  return (
    <>
      <EditorTour project={project} />
      <ProjectHeading title="트러블슈팅" />
      <section className="project-story">
        <h3>어떤 영상이 아직 생성 중일까?</h3>
        <p>{generation.problem}</p>
        <div className="itda-generation">
          <figure>
            <video
              controls
              muted
              playsInline
              preload="none"
              poster="/assets/itda/demo.webp"
              aria-label="카메라 움직임과 길이를 설정하고 영상을 생성하는 시연"
              src="/assets/itda/generation.mp4"
            />
            <figcaption>영상 설정부터 생성 완료까지 · 14초, 무음</figcaption>
          </figure>
          <div>
            {['generating', 'generated'].map((name, i) => (
              <figure key={name}>
                <img
                  width="370"
                  height="283"
                  src={'/assets/itda/' + name + '.png'}
                  loading="lazy"
                  alt={
                    i
                      ? '완성된 영상 아래에 나타난 확정 버튼'
                      : '요청한 영상 노드에 표시된 로딩 상태'
                  }
                />
                <figcaption>{i ? '완료 · 확정 가능' : '생성 중 · 재요청 차단'}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <p className="project-solution">
          {generation.solution} {project.techReasons[1].name}로 {project.techReasons[1].reason}
        </p>
      </section>
      <section
        className="project-story"
        id="itda-case"
        tabIndex={-1}
        aria-labelledby="itda-case-title"
      >
        <h3 id="itda-case-title">다른 후보를 재생해도 기존 편집은 그대로</h3>
        <p>{timeline.problem}</p>
        <ClipComparison />
        <p className="project-solution">
          {project.techReasons[2].reason} {timeline.solution}
        </p>
        <CodeLink
          href="https://github.com/wotj1419/ITDA/blob/develop/itda-frontend/src/components/scene-editor/nodes/VideoNode.vue#L184-L264"
          label="영상 미리보기"
        />
      </section>
      <section className="project-story">
        <small>2026년 7월 · 팀 프로젝트 종료 후 개인 개선</small>
        <h3>첫 화면에 필요한 파일부터 불러오기</h3>
        <p>{landing.problem}</p>
        <div className="itda-performance">
          <figure>
            <img
              src="/assets/itda/landing.webp"
              loading="lazy"
              alt="첫 화면 아래에 대표 영상이 배치된 ITDA 랜딩 페이지"
              width="1540"
              height="1749"
            />
            <figcaption>ITDA 랜딩 페이지</figcaption>
          </figure>
          <div>
            <Metric
              label="초기 전송량"
              before={8.48}
              after={0.7}
              unit=" MiB"
              difference="약 91.8% 감소"
            />
            <Metric
              label="첫 콘텐츠 표시 시간 (FCP)"
              before={4.87}
              after={3.22}
              unit="초"
              difference="1.65초 단축"
            />
            <p className="metric-note">
              가장 큰 콘텐츠가 표시되는 시간(LCP)은 5.11초에서 5.47초로 0.36초 늘었습니다.
            </p>
            <p>Chrome Lighthouse 13.2.0 · 모바일 모드 · 개선 전후 비교</p>
          </div>
        </div>
        <p className="project-solution">{landing.solution}</p>
        <details className="itda-report">
          <summary>측정 조건과 추가 지표 보기</summary>
          <p>
            Vercel에 배포한 기존 랜딩 페이지와 개선한 Preview 페이지의 첫 방문을 Lighthouse 모바일
            모드로 비교했습니다. 로그인과 편집기 진입은 측정에서 제외했습니다.
          </p>
          <dl>
            <div>
              <dt>초기 미디어 전송량</dt>
              <dd>7.80 MiB → 0 MiB</dd>
            </div>
            <div>
              <dt>모바일 성능 점수</dt>
              <dd>69 → 73</dd>
            </div>
            <div>
              <dt>최대 콘텐츠 표시 시간(LCP)</dt>
              <dd>5.11초 → 5.47초</dd>
            </div>
          </dl>
        </details>
      </section>
      <section className="project-reflection">
        <ProjectHeading title="회고" />
        <h3>편집 결과가 바뀌는 순간을 정하는 일</h3>
        <p>{project.retrospective}</p>
      </section>
    </>
  )
}
