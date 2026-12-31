import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { setupPortfolio } from '../../test/setupPortfolio'

describe('project details and interactive demos', () => {
  setupPortfolio()
  it('shows ANVI precheck safeguards and the proctor web work', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'ANVI 프로젝트 미리보기 열기' }))
    const detail = within(screen.getByRole('dialog', { name: 'ANVI 프로젝트 상세' }))

    expect(detail.getByText(/감독관 프로필.*시험 생성 API/)).toBeVisible()
    expect(detail.getByText(/블루투스 연결 권한.*요청.*다시 점검/)).toBeVisible()
    expect(detail.getAllByRole('heading', { level: 3 })[0]).toHaveTextContent(
      '감독관 웹에서 시험 만들기',
    )
    expect(detail.getByText(/‘자세교정 완료’ 배너/)).toBeVisible()
    expect(detail.getByRole('link', { name: '시험 생성 요청 코드 보기' })).toHaveAttribute(
      'href',
      expect.stringContaining('CreateExamPage.tsx'),
    )
    expect(detail.getByText(/isSaving/)).toBeVisible()
    expect(detail.getByText(/1초 뒤.*completeOnce/)).toBeVisible()
    expect(detail.queryByText(/38개 API|SSE client|실시간 상태 연동/)).not.toBeInTheDocument()
    expect(detail.getByAltText('Vite')).toHaveAttribute('src', '/assets/icons/vite.svg')
  })

  it('demonstrates blocking repeated ANVI saves until the response arrives', () => {
    history.replaceState(null, '', '/#projects/anvi')
    render(<App />)
    const next = screen.getByRole('button', { name: '다음 단계' })
    const done = screen.getByRole('button', { name: '저장 완료 재현' })
    expect(done).toBeDisabled()
    fireEvent.click(next)
    expect(done).toBeEnabled()
    fireEvent.click(next)
    expect(screen.getByText('중복 차단')).toBeVisible()
    fireEvent.click(done)
    expect(screen.getByText('응답 수신')).toBeVisible()
    const restart = screen.getByRole('button', { name: '다시 체험하기' })
    expect(restart).toHaveFocus()
    fireEvent.click(restart)
    expect(screen.getByRole('button', { name: '다음 단계' })).toHaveFocus()
    expect(screen.getByRole('button', { name: '저장 완료 재현' })).toBeDisabled()
  })

  it('presents ANVI app and web captures with two on-demand recordings', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ANVI 프로젝트 미리보기 열기' }))
    for (const title of [
      '기기 상태 점검',
      '본인 확인',
      '주변 환경 검토',
      '감독관 시험 생성',
      '보조 카메라 배치 안내',
    ]) {
      expect(screen.getByRole('button', { name: title + ' 크게 보기' })).toHaveAttribute(
        'aria-haspopup',
        'dialog',
      )
      expect(screen.getByAltText(title + ' 화면')).toHaveAttribute(
        'src',
        expect.stringMatching(/^\/assets\/anvi\//),
      )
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
      expect(screen.getByAltText(label + ' 화면')).toHaveAttribute(
        'src',
        '/assets/almang/' + image + '.png',
      )
      expect(screen.getByText(caption, { exact: false })).toBeVisible()
    }
    expect(screen.getByAltText('직원 관리')).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it.each([
    ['ITDA', 'itda', '씬 편집기 둘러보기', ['editor.png']],
    ['알맹이', 'almang', '대타 경매 둘러보기', ['auction.png']],
    ['ANVI', 'anvi', '시험 생성과 응시 준비 둘러보기', ['exam.webp', 'device.webp']],
  ] as const)(
    'connects the %s cover to its implementation and respects the motion setting',
    (title, id, action, images) => {
      const scroll = vi.fn()
      render(<App />)
      fireEvent.click(screen.getByRole('button', { name: '모션 끄기' }))
      fireEvent.click(screen.getByRole('button', { name: title + ' 프로젝트 미리보기 열기' }))

      const dialog = screen.getByRole('dialog', { name: title + ' 프로젝트 상세' })
      const tour = within(dialog).getAllByRole('heading', { level: 3 })[0].closest('section')!
      const cover = within(dialog).getByRole('button', { name: action })
      expect(dialog).not.toHaveAttribute('data-motion', 'on')
      expect(cover).toHaveAttribute('aria-controls', tour.id)
      expect(Array.from(cover.querySelectorAll('img'), (img) => img.getAttribute('src'))).toEqual(
        images.map((file) => '/assets/' + id + '/' + file),
      )
      tour.scrollIntoView = scroll
      fireEvent.click(cover)
      expect(tour).toHaveFocus()
      expect(scroll).toHaveBeenCalledWith({ behavior: 'instant', block: 'start' })
      const shortcut = dialog.querySelector<HTMLButtonElement>('.case-jump')!
      const story = document.getElementById(shortcut.getAttribute('aria-controls')!)!
      story.scrollIntoView = scroll
      fireEvent.click(shortcut)
      expect(story).toHaveFocus()
      expect(scroll).toHaveBeenCalledTimes(2)
      expect(location.hash).toBe('#projects/' + id)
    },
  )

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
    expect(screen.getByRole('button', { name: '타임라인 위치' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.queryByText('실시간 협업 UI')).not.toBeInTheDocument()
    expect(screen.getByText(/2026년 7월.*개인/)).toBeVisible()
    expect(screen.getByText('약 91.8% 감소').closest('figure')).toHaveTextContent(
      /8\.48 MiB.*0\.70 MiB/,
    )
    expect(screen.getByText('1.65초 단축').closest('figure')).toHaveTextContent(
      /FCP.*4\.87초.*3\.22초/,
    )
  })

  it('shows the ITDA demo on demand and switches between real clip screenshots', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'ITDA 프로젝트 미리보기 열기' }))
    const demo = screen.getByLabelText(/카메라 움직임.*시연/)
    expect(demo).toHaveAttribute('controls')
    expect(demo).not.toHaveAttribute('autoplay')
    expect(demo).toHaveAttribute('preload', 'none')
    expect(screen.getByAltText('기존 클립 화면')).toHaveAttribute(
      'src',
      '/assets/itda/original.webp',
    )
    expect(screen.getByRole('button', { name: '기존 클립' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getAllByText('영상 1')).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: '후보 미리보기' }))
    expect(screen.getByText('영상 1')).toBeVisible()
    expect(screen.getByText('영상 2')).toBeVisible()
    expect(screen.getByAltText('후보 미리보기 화면')).toHaveAttribute(
      'src',
      '/assets/itda/preview.webp',
    )
    fireEvent.click(screen.getByRole('button', { name: '클립 교체' }))
    expect(screen.getByAltText('클립 교체 화면')).toHaveAttribute(
      'src',
      '/assets/itda/confirmed.webp',
    )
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
    const showModal = vi.fn(function (this: HTMLDialogElement) {
      this.open = true
    })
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
  ])(
    'uses the same logo for %s technology %s on the main and detail pages',
    (project, tech, asset) => {
      render(<App />)
      const path = '/assets/icons/' + asset + '.svg'
      const stack = within(screen.getByRole('region', { name: '기술 스택과 도구' }))
      expect(stack.getByText(tech).closest('li')?.querySelector('img')).toHaveAttribute('src', path)
      fireEvent.click(screen.getByRole('button', { name: project + ' 프로젝트 미리보기 열기' }))
      expect(screen.getByAltText(tech)).toHaveAttribute('src', path)
    },
  )
})
