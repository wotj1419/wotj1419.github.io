import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { setupPortfolio } from '../../test/setupPortfolio'

describe('home content and motion preferences', () => {
  setupPortfolio()
  it('keeps the full introduction in the Glass Blueprint hero', () => {
    render(<App />)

    const home = screen.getByRole('link', { name: 'JAESEO PARK' })
    expect(home).toHaveAttribute('href', '#home')
    expect(home.querySelector('svg')).toBeNull()
    expect(screen.getByText('안녕하세요. 저는', { exact: false })).toBeVisible()
    expect(screen.getByRole('heading', { name: '박재서입니다.' })).toBeVisible()
    expect(
      screen.getByText(/영상 편집기, 근무 관리 서비스, 온라인 시험 감독 화면을 만들었습니다/),
    ).toHaveTextContent('사용자가 현재 단계와 다음 행동을 한눈에 알 수 있도록 화면을 설계합니다.')
  })

  it('shows the glass illustration without preview controls and allows pausing the motion', () => {
    render(<App />)

    expect(screen.queryByLabelText('개발자 소개 터미널')).not.toBeInTheDocument()
    expect(screen.queryByAltText('메탈릭 그린 3D 브래킷')).not.toBeInTheDocument()
    const hero = screen.getByRole('region', { name: '박재서입니다.' })
    expect(hero.querySelector('[aria-hidden="true"] canvas')).toBeInTheDocument()
    expect(screen.queryByLabelText('모션 시안 비교')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '모션 끄기' }))
    expect(hero.closest('.portfolio')).toHaveClass('still')
    fireEvent.click(screen.getByRole('button', { name: '모션 켜기' }))
    expect(hero.closest('.portfolio')).not.toHaveClass('still')
    expect(screen.queryByTestId('hero-code-window')).not.toBeInTheDocument()
  })

  it('keeps the visitor’s motion preference across reloads', () => {
    const first = render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '모션 끄기' }))
    first.unmount()
    render(<App />)
    expect(screen.getByRole('button', { name: '모션 켜기' })).toBeVisible()
  })

  it('starts with a static hero for visitors who prefer reduced motion', () => {
    const preference = { matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => preference),
    )
    try {
      const { unmount } = render(<App />)
      expect(screen.getByRole('button', { name: '모션 켜기' })).toBeVisible()
      expect(screen.getByRole('main').closest('.portfolio')).toHaveClass('still')
      unmount()
      expect(preference.removeEventListener).toHaveBeenCalledWith('change', expect.any(Function))
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('renders the ITDA award below its project subtitle', () => {
    render(<App />)

    expect(screen.getByText('노드 기반 AI 영상 제작 플랫폼')).toBeVisible()
    expect(screen.getByText('수상 내역 · SSAFY 공통 프로젝트 최우수상')).toBeVisible()
    expect(
      screen.queryByText('노드 기반 AI 영상 제작 플랫폼 · SSAFY 공통 프로젝트 최우수상'),
    ).not.toBeInTheDocument()
  })

  it('shows the purpose of each technology and filters by category', () => {
    render(<App />)
    const stack = within(screen.getByRole('region', { name: '기술 스택과 도구' }))
    expect(stack.getByText('React').closest('li')).toHaveTextContent('웹 화면 구현')
    expect(stack.getByText('Pinia').closest('li')).toHaveTextContent('편집 상태 관리')
    fireEvent.click(stack.getByRole('button', { name: 'Frontend' }))
    expect(stack.getByText('React')).toBeVisible()
    expect(stack.queryByText('Python')).not.toBeInTheDocument()
    fireEvent.click(stack.getByRole('button', { name: '전체' }))
    expect(stack.getByText('Python')).toBeVisible()
  })

  it('separates backend technologies from tools and keeps Java in Languages', () => {
    render(<App />)
    const stack = within(screen.getByRole('region', { name: '기술 스택과 도구' }))
    const select = (name: string) => fireEvent.click(stack.getByRole('button', { name }))
    select('Backend')
    const backend = [
      'Django',
      'Django REST Framework',
      'Spring Boot',
      'Spring Data JPA',
      'PostgreSQL',
      'SQLite',
    ]
    expect(stack.getAllByRole('listitem')).toHaveLength(backend.length)
    for (const name of backend) expect(stack.getByText(name)).toBeVisible()
    select('Tools')
    expect(stack.getByText('Docker').closest('li')).toHaveTextContent('로컬 DB 환경 구성')
    expect(stack.getByText('Git')).toBeVisible()
    expect(stack.queryByText('Django')).not.toBeInTheDocument()
    select('Languages')
    expect(stack.getByText('Java')).toBeVisible()
    expect(stack.queryByText('Docker')).not.toBeInTheDocument()
    select('전체')
    expect(stack.getAllByRole('listitem')).toHaveLength(31)
  })

  it('leads with projects, loads optimized covers and shows the corrected education dates', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: '프로젝트 보기' })).toHaveAttribute('href', '#projects')
    const list = within(screen.getByRole('region', { name: '주요 프로젝트' }))
    expect(list.getAllByRole('heading', { level: 3 }).map((el) => el.textContent)).toEqual([
      'ITDA',
      '알맹이',
      'ANVI',
    ])
    for (const img of list.getAllByAltText(/프로젝트 미리보기/)) {
      expect(img).toHaveAttribute('loading', 'lazy')
      expect(img).toHaveAttribute('src', expect.stringMatching(/\.webp$/))
    }
    expect(list.getByText(/초기 전송량 약 91.8% 감소/)).toBeVisible()
    expect(
      screen.getByText('조선대학교 전자공학부(전자공학전공)').closest('article'),
    ).toHaveTextContent('2023.03 - 2025.02')
  })
})
