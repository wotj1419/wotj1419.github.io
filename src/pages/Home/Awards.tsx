import { Trophy } from 'lucide-react'
import type { SelectProject } from './ProjectList'

export function Awards({ onSelect }: { onSelect: SelectProject }) {
  return (
    <section id="awards" className="awards" aria-labelledby="awards-title">
      <div className="awards-heading">
        <span>AWARDS</span>
        <h2 id="awards-title">수상 내역</h2>
      </div>
      <div className="award-card">
        <Trophy size={28} aria-hidden="true" />
        <div>
          <h3>
            SSAFY 14기 공통 프로젝트 <strong>최우수상</strong>
          </h3>
          <p>
            <b>2026.02</b>
            <span>|</span>ITDA · 노드 기반 AI 영상 제작 플랫폼
          </p>
        </div>
        <button id="itda-award" onClick={(event) => onSelect('itda', event.currentTarget)}>
          ITDA 상세 보기 →
        </button>
      </div>
    </section>
  )
}
