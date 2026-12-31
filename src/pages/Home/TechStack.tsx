import { techCategories, technologies, type TechCategory } from '../../data/technologies'

type TechStackProps = { selected: TechCategory; onSelect: (category: TechCategory) => void }

export function TechStack({ selected, onSelect }: TechStackProps) {
  const filteredTechnologies = technologies.filter(
    (tech) => selected === '전체' || selected === tech.category,
  )

  return (
    <section id="tech" className="tech" aria-labelledby="tech-title">
      <div className="tech-heading">
        <span>TECH STACK & TOOLS</span>
        <h2 id="tech-title">기술 스택과 도구</h2>
      </div>
      <div className="tabs" role="group" aria-label="기술 분류">
        {techCategories.map((category) => (
          <button
            key={category}
            aria-pressed={selected === category}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <ul className="tech-grid">
        {filteredTechnologies.map(({ name, icon, usage }) => (
          <li key={selected + name}>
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
