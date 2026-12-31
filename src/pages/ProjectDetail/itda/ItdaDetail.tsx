import { EditorTour } from './EditorTour'
import { ClipComparison } from './ClipComparison'
import { itdaProject as project, caseStudies, techReasons } from '../../../data/projects/itda'
import { CodeLink, ProjectHeading } from '../components/ProjectSections'
import './itda.css'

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

export function ItdaDetail() {
  const { generation, timeline, landing } = caseStudies
  return (
    <>
      <EditorTour />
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
          {generation.solution} {techReasons.typeScript.name}로 {techReasons.typeScript.reason}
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
          {techReasons.pinia.reason} {timeline.solution}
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
