import { useState } from 'react'
import { Screenshot } from '../../../components/common/Screenshot'
import { techReasons, timelineSelection } from '../../../data/projects/itda'

const editorImage = '/assets/itda/editor.png'

const areas = [
  { label: '원본 이미지', x: 35, y: 22, centerX: 45 },
  { label: '생성 설정', x: 73, y: 29, centerX: 87 },
  { label: '영상 후보', x: 13, y: 80, centerX: 27 },
  { label: '타임라인', x: 41, y: 94, centerX: 27 },
]

export function EditorTour() {
  const [activeAreaIndex, setActiveAreaIndex] = useState(0)
  const captions = [
    techReasons.vueFlow.reason,
    '오른쪽 패널에서 이미지의 스타일과 시간대, 분위기를 고릅니다. 영상 노드를 선택하면 카메라 움직임과 영상 길이를 설정할 수 있습니다.',
    '같은 샷에서 만든 후보를 각각의 노드에 표시합니다. 초록색 테두리와 별표로 타임라인에 넣은 영상을 구분합니다.',
    timelineSelection,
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
