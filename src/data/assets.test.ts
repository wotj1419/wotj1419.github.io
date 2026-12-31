import { describe, expect, it } from 'vitest'
import { technologyIcons } from './assets'
import { projects } from './projects'
import { technologies } from './technologies'

describe('local asset paths', () => {
  it('uses local files for every technology icon', () => {
    expect(technologies).not.toHaveLength(0)
    expect(technologies.every((technology) => technology.icon.startsWith('/assets/icons/'))).toBe(
      true,
    )
  })

  it.each(projects)('resolves every icon on the $title card', ({ technologies }) => {
    for (const tech of technologies) expect(technologyIcons[tech]).toMatch(/^\/assets\/icons\//)
  })

  it('provides local icons for each project technology', () => {
    expect(technologyIcons.Vite).toBe('/assets/icons/vite.svg')
    expect(technologyIcons.Zustand).toBe('/assets/icons/zustand.ico')
    expect(technologyIcons.Pinia).toBe('/assets/icons/pinia.svg')
    expect(technologyIcons.Notion).toBe('/assets/icons/notion.svg')
  })
})
