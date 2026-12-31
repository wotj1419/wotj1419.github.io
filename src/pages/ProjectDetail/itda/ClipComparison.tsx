import { useState } from 'react'
import { StateFlow } from '../components/ProjectSections'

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

export function ClipComparison() {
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
