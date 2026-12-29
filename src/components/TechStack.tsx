import { useState } from 'react'
import { techCategories, technologies, type TechCategory } from '../data/portfolio'

export function TechStack() {
  const [selected, setSelected] = useState<TechCategory>('전체')
  const visible = technologies.filter(tech => selected === '전체' || selected === tech.category)

  return (
    <section id="tech" className="tech" aria-labelledby="tech-title">
      <div className="tech-heading">
        <span>기술 스택 및 도구</span>
        <h2 id="tech-title">프로젝트에 사용한 기술입니다.</h2>
      </div>
      <div className="tabs" role="group" aria-label="기술 분류">
        {techCategories.map(category =>
          <button key={category} aria-pressed={selected === category} onClick={() => setSelected(category)}>
            {category}
          </button>
        )}
      </div>
      <ul className="tech-grid">
        {visible.map(({ name, icon, usage }) => (
          <li key={name}>
            <span className="tech-item" aria-hidden="true">
              <img src={icon} alt="" loading="lazy" />
            </span>
            <strong>{name}</strong>
            <span>{usage}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
