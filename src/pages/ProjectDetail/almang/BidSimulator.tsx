import { useState } from 'react'
import { StateFlow } from '../components/ProjectSections'
import { Screenshot } from '../../../components/common/Screenshot'
import { almangAssets } from './assets'

const bids = [
  {
    image: 'typing',
    label: '입력 중',
    status: '입력 중',
    amount: '1,200원',
    text: '네 자리까지 입력한 상태입니다. 경고는 보류하고 입찰 버튼은 비활성화합니다.',
  },
  {
    image: 'limit',
    label: '상한 초과',
    status: '불가',
    amount: '16,000원',
    text: '상한인 12,384원을 넘기면 입력란 아래에 이유를 알리고 입찰을 막습니다.',
  },
  {
    image: 'valid',
    label: '금액 수정',
    status: '가능',
    amount: '12,000원',
    text: '허용 범위에 들어오면 경고가 사라지고 입찰 버튼이 연두색으로 바뀝니다.',
  },
  {
    image: 'received',
    label: '접수 완료',
    status: '접수 완료',
    amount: '12,000원',
    text: '입찰에 성공하면 경매 목록으로 돌아가 화면 아래에 접수 안내를 표시합니다.',
  },
]

export function BidSimulator() {
  const [activeBidIndex, setActiveBidIndex] = useState(0)
  const current = bids[activeBidIndex]
  return (
    <div className="alm-demo demo-panel">
      <Screenshot
        key={current.image}
        src={almangAssets + current.image + '.png'}
        title={current.label}
        className={'alm-' + current.image}
      />
      <div className="alm-demo-content">
        <div className="alm-demo-intro">
          <h4>프로토타입 검증 · 시급 10,320~12,384원</h4>
          <p>16,000원으로 입찰을 시도한 뒤 12,000원으로 수정해 접수까지 확인했습니다.</p>
        </div>
        <div className="alm-steps" role="group" aria-label="희망 시급 입력 단계">
          {bids.map(({ label, amount, image }, index) => (
            <button
              key={label}
              onClick={() => setActiveBidIndex(index)}
              aria-pressed={activeBidIndex === index}
            >
              <span>
                {index + 1}. {label}
              </span>
              <strong>{image === 'received' ? '목록 복귀' : amount}</strong>
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <StateFlow
            steps={[
              ['점주 상한', '12,384원'],
              ['직원 제안', current.amount],
              ['입찰', current.status],
            ]}
          />
          <p className="alm-caption">{current.text}</p>
        </div>
      </div>
    </div>
  )
}
