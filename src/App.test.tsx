import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

describe('portfolio interactions', () => {
  afterEach(cleanup)

  beforeEach(() => {
    history.replaceState(null, '', '/')
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 420 })
    window.scrollTo = vi.fn()
  })

  it('renders the original centered hero introduction', () => {
    render(<App />)

    expect(screen.getByText('안녕하세요. 저는', { exact: false })).toBeVisible()
    expect(screen.getByRole('heading', { name: '박재서입니다.' })).toBeVisible()
  })

  it('renders the hero bracket image without the terminal', () => {
    render(<App />)

    expect(screen.queryByLabelText('개발자 소개 터미널')).not.toBeInTheDocument()
    expect(screen.queryByAltText('메탈릭 그린 3D 브래킷')).not.toBeInTheDocument()
    expect(screen.getByTestId('hero-visual')).toHaveAttribute('data-layout', 'centered-overlap')
    expect(screen.queryByTestId('hero-code-window')).not.toBeInTheDocument()
  })

  it('renders the ITDA award below its project subtitle', () => {
    render(<App />)

    expect(screen.getByText('노드 기반 AI 영상 제작 플랫폼')).toBeVisible()
    expect(screen.getByText('수상 내역 · SSAFY 공통 프로젝트 최우수상')).toBeVisible()
    expect(screen.queryByText('노드 기반 AI 영상 제작 플랫폼 · SSAFY 공통 프로젝트 최우수상')).not.toBeInTheDocument()
  })

  it('shows the purpose of each technology and filters by category', () => {
    render(<App />)
    const stack = within(screen.getByRole('region', { name: '프로젝트에 사용한 기술입니다.' }))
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
    const stack = within(screen.getByRole('region', { name: '프로젝트에 사용한 기술입니다.' }))
    const select = (name: string) => fireEvent.click(stack.getByRole('button', { name }))
    select('Backend')
    const backend = ['Django', 'Django REST Framework', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'SQLite']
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
    expect(list.getAllByRole('heading', { level: 3 }).map(el => el.textContent)).toEqual(['ITDA', '알맹이', 'ANVI'])
    for (const img of list.getAllByAltText(/프로젝트 미리보기/)) {
      expect(img).toHaveAttribute('loading', 'lazy')
      expect(img).toHaveAttribute('src', expect.stringMatching(/\.webp$/))
    }
    expect(list.getByText(/초기 전송량 약 91.8% 감소/)).toBeVisible()
    expect(screen.getByText('조선대학교 전자공학부(전자공학전공)').closest('article')).toHaveTextContent('2023.03 - 2025.02')
  })

  it('opens a shared project URL and returns to projects without leaving the site', () => {
    history.replaceState(null, '', '#projects/almang')
    render(<App />)
    expect(screen.getByRole('dialog', { name: '알맹이 프로젝트 상세' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '프로젝트 목록으로' }))
    expect(location.hash).toBe('#projects')
    expect(screen.getByRole('heading', { name: '주요 프로젝트' })).toBeVisible()
  })

  it('links the award to ITDA and restores focus on browser back', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ITDA 상세 보기 →' }))
    expect(location.hash).toBe('#projects/itda')
    expect(screen.getByRole('dialog', { name: 'ITDA 프로젝트 상세' })).toBeVisible()
    history.back()
    await waitFor(() => expect(screen.getByRole('button', { name: 'ITDA 상세 보기 →' })).toHaveFocus())
  })

  it('opens the original project overlay and restores the previous scroll position when closed', async () => {
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2])
    expect(screen.getByRole('dialog', { name: /Anvi 프로젝트 상세/i })).toBeVisible()
    for (const title of ['기술 스택', '트러블슈팅', '회고']) {
      expect(screen.getByRole('heading', { name: new RegExp(title) })).toBeVisible()
    }
    expect(screen.getByRole('heading', { name: '응시자 앱에서 시험을 준비하는 과정' })).toBeVisible()
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' })

    fireEvent.click(screen.getByRole('button', { name: '프로젝트 상세 닫기' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 420, behavior: 'instant' })
  })

  it.each([
    ['ANVI', 'CameraX'],
    ['알맹이', 'TanStack Query'],
    ['ITDA', 'Vue Flow'],
  ])('groups the %s detail under five ordered headings', (project, library) => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: project + ' 프로젝트 미리보기 열기' }))
    const detail = within(screen.getByRole('dialog'))
    const headings = detail.getAllByRole('heading', { level: 2 })
    const titles = ['프로젝트 개요', '기술 스택', '주요 구현', '트러블슈팅', '회고']
    expect(headings).toHaveLength(titles.length)
    titles.forEach((title, i) => expect(headings[i]).toHaveAccessibleName(title))
    const stack = within(detail.getByRole('list', { name: '사용 기술' }))
    expect(stack.getByText(library)).toBeVisible()
  })

  it('focuses the close button when a project dialog opens', () => {
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2])

    const dialog = screen.getByRole('dialog')
    expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: '프로젝트 상세 닫기' }))
  })

  it('closes the project dialog with Escape and returns focus to its trigger', async () => {
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2])
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    await waitFor(() => {
      expect(document.activeElement).toBe(
        screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2],
      )
    })
  })

  it('keeps native Tab and Shift+Tab focus inside the project dialog', async () => {
    const user = userEvent.setup()
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2])

    const dialog = screen.getByRole('dialog')
    const closeButton = within(dialog).getByRole('button', { name: '프로젝트 상세 닫기' })
    expect(screen.queryByRole('link', { name: 'PJS' })).not.toBeInTheDocument()
    await user.tab()
    expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: '감독관 시험 생성 크게 보기' }))

    await user.tab({ shift: true })
    expect(document.activeElement).toBe(closeButton)
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(within(dialog).getByRole('button', { name: '프로젝트 목록으로' }))
    await user.tab()
    expect(document.activeElement).toBe(closeButton)
  })

  it('locks body scrolling while the project dialog is open and restores it when closed', async () => {
    render(<App />)

    const trigger = screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2]
    fireEvent.click(trigger)
    expect(document.body.style.overflow).toBe('hidden')

    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(document.body.style.overflow).toBe(''))
  })

  it('shows ANVI precheck safeguards and the proctor web work', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'ANVI 프로젝트 미리보기 열기' }))
    const detail = within(screen.getByRole('dialog', { name: 'ANVI 프로젝트 상세' }))

    expect(detail.getByText(/감독관 프로필.*시험 생성 API/)).toBeVisible()
    expect(detail.getByText(/블루투스 연결 권한.*요청.*다시 점검/)).toBeVisible()
    expect(detail.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent('감독관 웹에서 시험 만들기')
    expect(detail.getByText(/‘자세교정 완료’ 배너/)).toBeVisible()
    expect(detail.getByRole('link', { name: '시험 생성 요청 코드 보기' })).toHaveAttribute('href', expect.stringContaining('CreateExamPage.tsx'))
    expect(detail.getByText(/isSaving/)).toBeVisible()
    expect(detail.getByText(/1초 뒤.*completeOnce/)).toBeVisible()
    expect(detail.queryByText(/38개 API|SSE client|실시간 상태 연동/)).not.toBeInTheDocument()
    expect(detail.getByAltText('Vite')).toHaveAttribute('src', '/assets/icons/vite.svg')
  })

  it('presents ANVI app and web captures with two on-demand recordings', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ANVI 프로젝트 미리보기 열기' }))
    for (const title of ['기기 상태 점검', '본인 확인', '주변 환경 검토', '감독관 시험 생성', '보조 카메라 배치 안내']) {
      expect(screen.getByRole('button', { name: title + ' 크게 보기' })).toHaveAttribute('aria-haspopup', 'dialog')
      expect(screen.getByAltText(title + ' 화면')).toHaveAttribute('src', expect.stringMatching(/^\/assets\/anvi\//))
    }
    for (const label of ['360° 주변 환경 촬영 시연', '카메라 위치 조정과 완료 표시']) {
      const video = screen.getByLabelText(label)
      expect(video).toHaveAttribute('controls')
      expect(video).toHaveAttribute('preload', 'none')
      expect(video).not.toHaveAttribute('autoplay')
    }
  })

  it('shows the Almaengi frontend role, bidding prototype and login fix', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: '알맹이 프로젝트 미리보기 열기' }))
    const detail = within(screen.getByRole('dialog', { name: '알맹이 프로젝트 상세' }))
    expect(detail.getByText(/6명.*프론트엔드 3명/)).toBeVisible()
    expect(detail.getByText('프론트엔드 파트 팀장')).toBeVisible()
    const states = within(detail.getByRole('group', { name: '가입 상태별 직원 화면 비교' }))
    const [pending, noShift] = states.getAllByRole('figure')
    expect(within(pending).getByText('사장님 승인 대기 중')).toBeVisible()
    expect(within(pending).getByRole('img')).toHaveAttribute('src', '/assets/almang/pending.png')
    expect(within(noShift).getByText('해당일은 근무가 없습니다.')).toBeVisible()
    expect(within(noShift).getByRole('img')).toHaveAttribute('src', '/assets/almang/no-shift.png')
    expect(detail.getByText(/매장과 요일.*매장과 사용자/)).toBeVisible()
    expect(detail.getByText(/다섯 자리.*오류.*입찰 버튼/)).toBeVisible()
    expect(detail.getByText(/프로토타입.*10,320~12,384원/)).toBeVisible()
    expect(detail.getByText(/16,000원.*12,000원/)).toBeVisible()
    expect(detail.getByText(/로그인 요청.*401.*세션 만료/)).toBeVisible()
    expect(detail.queryByText(/token sync|messageId 기준|재발급 대기열/)).not.toBeInTheDocument()
  })

  it('shows both roles in the Almaengi demo and follows the four bidding captures', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '알맹이 프로젝트 미리보기 열기' }))
    const demo = screen.getByLabelText('점주와 직원의 대타 경매 시연')
    expect(demo).toHaveAttribute('controls')
    expect(demo).toHaveAttribute('preload', 'none')
    expect(demo).not.toHaveAttribute('autoplay')
    expect(screen.getByAltText('입력 중 화면')).toHaveAttribute('src', '/assets/almang/typing.png')
    const steps = within(screen.getByRole('group', { name: '희망 시급 입력 단계' }))
    for (const [label, image, caption] of [
      ['상한 초과', 'limit', '입찰을 막습니다'],
      ['금액 수정', 'valid', '연두색으로 바뀝니다'],
      ['접수 완료', 'received', '접수 안내를 표시합니다'],
    ]) {
      const button = steps.getByRole('button', { name: new RegExp(label) })
      fireEvent.click(button)
      expect(steps.getAllByRole('button', { pressed: true })).toEqual([button])
      expect(screen.getByAltText(label + ' 화면')).toHaveAttribute('src', '/assets/almang/' + image + '.png')
      expect(screen.getByText(caption, { exact: false })).toBeVisible()
    }
    expect(screen.getByAltText('직원 관리')).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('distinguishes ITDA editor work from the later landing page measurements', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'ITDA 프로젝트 미리보기 열기' }))

    expect(screen.getByText('Vue Flow 씬 편집기')).toBeVisible()
    expect(screen.getByText(/생성 중·완료·실패/)).toBeVisible()
    expect(screen.getByText(/‘타임라인에 확정’/)).toBeVisible()
    expect(screen.getByText(/원본 이미지.*영상 후보/)).toBeVisible()
    expect(screen.queryByText(/영상 1에|영상 2를|나란히 비교/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '타임라인' }))
    expect(screen.getByText(/Enter·Space/)).toBeVisible()
    expect(screen.getByRole('button', { name: '타임라인 위치' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.queryByText('실시간 협업 UI')).not.toBeInTheDocument()
    expect(screen.getByText(/2026년 7월.*개인/)).toBeVisible()
    expect(screen.getByText('약 91.8% 감소').closest('figure')).toHaveTextContent(/8\.48 MiB.*0\.70 MiB/)
    expect(screen.getByText('1.65초 단축').closest('figure')).toHaveTextContent(/FCP.*4\.87초.*3\.22초/)
  })

  it('shows the ITDA demo on demand and switches between real clip screenshots', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ITDA 프로젝트 미리보기 열기' }))
    const demo = screen.getByLabelText(/카메라 움직임.*시연/)
    expect(demo).toHaveAttribute('controls')
    expect(demo).not.toHaveAttribute('autoplay')
    expect(demo).toHaveAttribute('preload', 'none')
    expect(screen.getByAltText('기존 클립 화면')).toHaveAttribute('src', '/assets/itda/original.webp')
    expect(screen.getByRole('button', { name: '기존 클립' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getAllByText('영상 1')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: '후보 미리보기' }))
    expect(screen.getByText('영상 1')).toBeVisible()
    expect(screen.getByText('영상 2')).toBeVisible()
    expect(screen.getByAltText('후보 미리보기 화면')).toHaveAttribute('src', '/assets/itda/preview.webp')
    fireEvent.click(screen.getByRole('button', { name: '클립 교체' }))
    expect(screen.getByAltText('클립 교체 화면')).toHaveAttribute('src', '/assets/itda/confirmed.webp')
    expect(screen.getAllByText('영상 2')).toHaveLength(2)
    expect(screen.getByText(/두 번째 영상에 별표/)).toBeVisible()
  })

  it.each([
    ['ITDA', '씬 편집기'],
    ['ANVI', '감독관 시험 생성'],
    ['알맹이', '직원 관리'],
    ['알맹이', '가입 승인 대기'],
    ['알맹이', '근무 미배정'],
  ])('keeps %s open when closing a zoomed image', (project, title) => {
    const showModal = vi.fn(function (this: HTMLDialogElement) { this.open = true })
    const original = HTMLDialogElement.prototype.showModal
    HTMLDialogElement.prototype.showModal = showModal
    try {
      render(<App />)
      fireEvent.click(screen.getByRole('button', { name: project + ' 프로젝트 미리보기 열기' }))
      fireEvent.click(screen.getByRole('button', { name: title + ' 크게 보기' }))
      const viewer = screen.getByRole('dialog', { name: title + ' 크게 보기' })
      fireEvent.click(within(viewer).getByRole('button', { name: '확대하기' }))
      expect(within(viewer).getByRole('button', { name: '화면에 맞추기' })).toBeVisible()
      fireEvent.keyDown(viewer, { key: 'Escape' })
      fireEvent(viewer, new Event('close'))
      expect(viewer).not.toBeInTheDocument()
      expect(screen.getByRole('dialog', { name: project + ' 프로젝트 상세' })).toBeVisible()
    } finally {
      HTMLDialogElement.prototype.showModal = original
    }
  })

  it('renders user-flow intros with representative service features', async () => {
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2])
    expect(screen.getByText(/QR 코드.*PIN.*기기 상태/)).toBeVisible()
    expect(screen.getByText(/의심 상황.*감독관이.*판정/)).toBeVisible()
    expect(screen.queryByText(/저는 응시자 앱/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '프로젝트 상세 닫기' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[1])
    expect(screen.getByText(/점주가.*대타.*직원은.*희망 시급/)).toBeVisible()
    expect(screen.getByText(/급여명세서.*근로계약서/)).toBeVisible()
    expect(screen.queryByText(/저는 로그인\/세션 처리/)).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '프로젝트 상세 닫기' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())

    fireEvent.click(screen.getByRole('button', { name: 'ITDA 프로젝트 미리보기 열기' }))
    expect(screen.getByText(/같은 장면.*영상 후보/)).toBeVisible()
    expect(screen.getByText(/타임라인.*하나의 영상으로/)).toBeVisible()
    expect(screen.queryByText(/흐름을 설계했습니다/)).not.toBeInTheDocument()
  })

  it.each([
    ['ITDA', 'Vue Flow', 'vue-flow'],
    ['알맹이', 'TanStack Query', 'tanstack-query'],
    ['알맹이', 'Axios', 'axios'],
    ['ANVI', 'Jetpack Compose', 'jetpack-compose'],
  ])('uses the same logo for %s technology %s on the main and detail pages', (project, tech, asset) => {
    render(<App />)
    const path = '/assets/icons/' + asset + '.svg'
    const stack = within(screen.getByRole('region', { name: '프로젝트에 사용한 기술입니다.' }))
    expect(stack.getByText(tech).closest('li')?.querySelector('img')).toHaveAttribute('src', path)
    fireEvent.click(screen.getByRole('button', { name: project + ' 프로젝트 미리보기 열기' }))
    expect(screen.getByAltText(tech)).toHaveAttribute('src', path)
  })
})
