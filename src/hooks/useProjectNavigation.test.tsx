import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from '../App'
import { setupPortfolio } from '../test/setupPortfolio'

describe('project navigation and focus', () => {
  setupPortfolio()
  it('opens a shared project URL and returns to projects without leaving the site', () => {
    history.replaceState(null, '', '#projects/almang')
    render(<App />)
    expect(screen.getByRole('dialog', { name: '알맹이 프로젝트 상세' })).toBeVisible()
    fireEvent.click(screen.getByRole('button', { name: '프로젝트 목록으로' }))
    expect(location.hash).toBe('#projects')
    expect(screen.getByRole('heading', { name: '주요 프로젝트' })).toBeVisible()
  })

  it('always returns to the project list from the footer, including award visits', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ITDA 상세 보기 →' }))
    fireEvent.click(screen.getByRole('button', { name: '프로젝트 목록으로' }))
    expect(location.hash).toBe('#projects')
    expect(screen.getByRole('heading', { name: '주요 프로젝트' })).toHaveFocus()
  })

  it('links the award to ITDA and restores focus and filter on browser back', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Backend' }))
    fireEvent.click(screen.getByRole('button', { name: 'ITDA 상세 보기 →' }))
    expect(location.hash).toBe('#projects/itda')
    expect(screen.getByRole('dialog', { name: 'ITDA 프로젝트 상세' })).toBeVisible()
    history.back()
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'ITDA 상세 보기 →' })).toHaveFocus(),
    )
    expect(screen.getByRole('button', { name: 'Backend', pressed: true })).toBeVisible()
  })

  it('keeps the saved snap when the preview is already below the mobile header', async () => {
    const original = HTMLElement.prototype.scrollIntoView
    const scroll = vi.fn()
    HTMLElement.prototype.scrollIntoView = scroll
    try {
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLElement,
      ) {
        if (this.matches('.mast')) return new DOMRect(0, 0, 390, 32)
        return new DOMRect(20, 73, 330, 167)
      })
      render(<App />)
      const button = { name: 'ITDA 프로젝트 미리보기 열기' }
      fireEvent.click(screen.getByRole('button', button))
      fireEvent.click(screen.getByRole('button', { name: '프로젝트 상세 닫기' }))
      await waitFor(() => expect(screen.getByRole('button', button)).toHaveFocus())
      expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 420, behavior: 'instant' })
      expect(scroll).not.toHaveBeenCalled()
    } finally {
      HTMLElement.prototype.scrollIntoView = original
    }
  })

  it('restores the ANVI trigger instead of the portrait scroll position after rotation', async () => {
    const scroll = vi.fn()
    const original = HTMLElement.prototype.scrollIntoView
    HTMLElement.prototype.scrollIntoView = scroll
    try {
      vi.stubGlobal('innerWidth', 390)
      vi.stubGlobal('innerHeight', 844)
      render(<App />)
      const label = 'ANVI 프로젝트 미리보기 열기'
      fireEvent.click(screen.getByRole('button', { name: label }))
      vi.stubGlobal('innerWidth', 844)
      vi.stubGlobal('innerHeight', 390)
      fireEvent.click(screen.getByRole('button', { name: '프로젝트 상세 닫기' }))
      await waitFor(() => expect(screen.getByRole('button', { name: label })).toHaveFocus())
      expect(scroll.mock.contexts).toContain(document.activeElement)
      expect(window.scrollTo).not.toHaveBeenCalledWith({ top: 420, behavior: 'instant' })
    } finally {
      HTMLElement.prototype.scrollIntoView = original
      vi.unstubAllGlobals()
    }
  })

  it('opens the original project overlay and restores the previous scroll position when closed', async () => {
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2])
    expect(screen.getByRole('dialog', { name: /Anvi 프로젝트 상세/i })).toBeVisible()
    for (const title of ['기술 스택', '트러블슈팅', '회고']) {
      expect(screen.getByRole('heading', { name: new RegExp(title) })).toBeVisible()
    }
    expect(
      screen.getByRole('heading', { name: '응시자 앱에서 시험을 준비하는 과정' }),
    ).toBeVisible()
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
    expect(document.activeElement).toBe(
      within(dialog).getByRole('button', { name: '프로젝트 상세 닫기' }),
    )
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

  it('keeps the stack in place on Escape, then allows normal keyboard traversal', async () => {
    render(<App />)
    const label = 'ANVI 프로젝트 미리보기 열기'
    fireEvent.click(screen.getByRole('button', { name: label }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    const trigger = screen.getByRole('button', { name: label })
    expect(trigger).toHaveFocus()
    expect(trigger).toHaveAttribute('data-return-focus')
    await userEvent.tab()
    expect(trigger).not.toHaveAttribute('data-return-focus')
    expect(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2]).toHaveFocus()
  })

  it('pauses the other ANVI demo without restarting it or pausing the new video', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ANVI 프로젝트 미리보기 열기' }))
    const panorama = screen.getByLabelText<HTMLVideoElement>('360° 주변 환경 촬영 시연')
    const placement = screen.getByLabelText<HTMLVideoElement>('카메라 위치 조정과 완료 표시')
    const pausePanorama = vi.spyOn(panorama, 'pause').mockImplementation(() => {})
    const pausePlacement = vi.spyOn(placement, 'pause').mockImplementation(() => {})
    vi.spyOn(panorama, 'paused', 'get').mockReturnValue(false)
    vi.spyOn(placement, 'paused', 'get').mockReturnValue(false)
    panorama.currentTime = 2
    fireEvent.play(placement)
    expect(pausePanorama).toHaveBeenCalledOnce()
    expect(panorama.currentTime).toBe(2)
    expect(pausePlacement).not.toHaveBeenCalled()
    fireEvent.play(panorama)
    expect(pausePlacement).toHaveBeenCalledOnce()
    expect(pausePanorama).toHaveBeenCalledOnce()
  })

  it('returns focus from media controls on playback changes without stealing it from another control', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '알맹이 프로젝트 미리보기 열기' }))
    const video = screen.getByLabelText('점주와 직원의 대타 경매 시연')
    const focus = vi.spyOn(video, 'focus')
    fireEvent.play(video)
    expect(focus).not.toHaveBeenCalled()
    // jsdom doesn't give video[controls] its native browser focusability.
    video.tabIndex = 0
    video.focus()
    expect(video).toHaveFocus()
    focus.mockClear()
    fireEvent.play(video)
    fireEvent.pause(video)
    expect(focus).toHaveBeenCalledTimes(2)
    expect(focus).toHaveBeenCalledWith({ preventScroll: true })
  })

  it('catches Escape before video controls consume it, but respects fullscreen', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '알맹이 프로젝트 미리보기 열기' }))
    const video = screen.getByLabelText('점주와 직원의 대타 경매 시연')
    video.addEventListener('keydown', (event) => event.stopPropagation())
    Object.defineProperty(document, 'fullscreenElement', { configurable: true, value: video })
    try {
      fireEvent.keyDown(video, { key: 'Escape' })
      expect(screen.getByRole('dialog')).toBeVisible()
    } finally {
      Reflect.deleteProperty(document, 'fullscreenElement')
    }
    fireEvent.keyDown(video, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(screen.getByRole('button', { name: '알맹이 프로젝트 미리보기 열기' })).toHaveFocus()
  })

  it('keeps native Tab and Shift+Tab focus inside the project dialog', async () => {
    const user = userEvent.setup()
    render(<App />)

    fireEvent.click(screen.getAllByRole('button', { name: '프로젝트 자세히 보기 →' })[2])

    const dialog = screen.getByRole('dialog')
    const closeButton = within(dialog).getByRole('button', { name: '프로젝트 상세 닫기' })
    expect(screen.queryByRole('link', { name: 'JAESEO PARK' })).not.toBeInTheDocument()
    const cover = within(dialog).getByRole('button', { name: '시험 생성과 응시 준비 둘러보기' })
    await user.tab()
    expect(cover).toHaveFocus()
    await user.tab()
    const shortcut = within(dialog).getByRole('button', { name: '중복 저장 방지 과정' })
    expect(shortcut).toHaveFocus()
    await user.tab()
    expect(document.activeElement).toBe(
      within(dialog).getByRole('button', { name: '감독관 시험 생성 크게 보기' }),
    )

    await user.tab({ shift: true })
    expect(shortcut).toHaveFocus()

    await user.tab({ shift: true })
    expect(cover).toHaveFocus()
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(closeButton)
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(
      within(dialog).getByRole('button', { name: '프로젝트 목록으로' }),
    )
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
})
