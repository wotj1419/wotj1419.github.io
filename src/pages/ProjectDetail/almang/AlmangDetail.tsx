import { useState } from 'react'
import { ArrowRight, CalendarDays, Hourglass } from 'lucide-react'
import type { Project } from '../../../data/portfolio'
import { CodeLink, StateFlow, ProjectHeading, Screenshot } from '../components/ProjectSections'
import './almang.css'

const assets = '/assets/almang/'
const source = 'https://github.com/wotj1419/almaengi/blob/develop/fe/src/'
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

function BidSimulator() {
  const [activeBidIndex, setActiveBidIndex] = useState(0)
  const current = bids[activeBidIndex]
  return (
    <div className="alm-demo demo-panel">
      <Screenshot
        key={current.image}
        src={assets + current.image + '.png'}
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

export function AlmangDetail({ project }: { project: Project }) {
  const [wage, login, approval] = project.troubleshootings
  const [react, zustand, query, axios] = project.techReasons
  return (
    <>
      <section id="almang-tour" tabIndex={-1} className="project-tour alm-auction">
        <figure className="demo-panel">
          <div className="alm-labels">
            <strong>점주 · 공고 등록</strong>
            <strong>직원 · 입찰</strong>
          </div>
          <video
            controls
            muted
            playsInline
            preload="none"
            aria-label="점주와 직원의 대타 경매 시연"
            poster={assets + 'auction.png'}
            src={assets + 'auction.mp4'}
          />
          <figcaption>공고 등록부터 입찰 접수까지 · 17초, 무음</figcaption>
        </figure>
        <div>
          <h3>점주와 직원이 함께 쓰는 대타 경매</h3>
          <ol>
            <li>
              <strong>점주가 근무 조건을 정합니다.</strong>
              <p>근무 날짜와 시간, 필요한 인원, 시급 범위를 입력해 공고를 등록합니다.</p>
            </li>
            <li>
              <strong>직원이 희망 시급을 제안합니다.</strong>
              <p>근무할 매장과 시간을 확인하고 공고에 표시된 범위 안에서 입찰합니다.</p>
            </li>
            <li>
              <strong>점주가 근무자를 선택합니다.</strong>
              <p>지원자 목록에서 직원별 제안 금액을 확인하고 대타를 결정합니다.</p>
            </li>
          </ol>
          <p className="alm-note">
            <strong>{react.name}</strong> 역할별로 컴포넌트를 나누고, 공고 조건과 입찰 정보의 타입을
            정의해 경매 API를 연결했습니다.
          </p>
        </div>
      </section>
      <section className="project-story">
        <h3>매장을 바꿔도 근무표가 섞이지 않도록</h3>
        <div className="alm-staff">
          <div className="alm-pair demo-panel">
            <figure>
              <Screenshot
                src={assets + 'home.png'}
                title="점주 홈"
                alt="점주 홈"
                className="alm-home"
              />
              <figcaption>점주 홈 · 매장 근무 현황</figcaption>
            </figure>
            <figure>
              <Screenshot
                src={assets + 'employees.png'}
                title="직원 관리"
                alt="직원 관리"
                className="alm-employees"
              />
              <figcaption>직원 관리 · 초대 직원과 직원 목록</figcaption>
            </figure>
          </div>
          <div>
            <h4>{zustand.name}로 매장 선택 유지</h4>
            <p>{zustand.reason}</p>
            <h4>{query.name}로 근무표 갱신</h4>
            <p>{query.reason}</p>
          </div>
        </div>
      </section>
      <ProjectHeading title="트러블슈팅" />
      <section
        className="project-story"
        id="almang-case"
        tabIndex={-1}
        aria-labelledby="almang-case-title"
      >
        <h3 id="almang-case-title">시급을 입력하는 도중에도 오류를 보여 줘야 할까?</h3>
        <p>{wage.problem}</p>
        <BidSimulator />
        <p className="project-solution">{wage.solution}</p>
        <CodeLink
          href={source + 'features/auction/pages/EmployeeAuctionDetailPage.tsx#L63-L118'}
          label="입력 검증"
        />
      </section>
      <section className="project-story">
        <h3>승인을 기다리는 중일까, 배정된 근무가 없을까?</h3>
        <p>{approval.problem}</p>
        <div className="alm-approval" role="group" aria-label="가입 상태별 직원 화면 비교">
          <figure>
            <figcaption>
              <span>
                <Hourglass size={17} />
                가입 승인 전
              </span>
              <strong>사장님 승인 대기 중</strong>
            </figcaption>
            <Screenshot
              src={assets + 'pending.png'}
              title="가입 승인 대기"
              alt="초대 코드 확인 후 점주의 승인을 기다리는 매장 합류 화면"
            />
            <CodeLink
              href={source + 'features/store/pages/StoreJoinPendingPage.tsx#L61-L75'}
              label="승인 대기"
            />
          </figure>
          <figure>
            <figcaption>
              <span>
                <CalendarDays size={17} />
                승인 후 · 근무 미배정
              </span>
              <strong>해당일은 근무가 없습니다.</strong>
            </figcaption>
            <Screenshot
              src={assets + 'no-shift.png'}
              title="근무 미배정"
              alt="선택한 날짜의 출퇴근 기록에 근무가 없다고 안내하는 직원 스케줄 화면"
            />
            <CodeLink
              href={source + 'features/schedule/pages/SchedulePage.tsx#L354-L363'}
              label="근무 없음"
            />
          </figure>
        </div>
        <small className="alm-capture-note">테스트 데이터로 재현한 직원 화면</small>
        <p className="project-solution">{approval.solution}</p>
      </section>
      <section className="project-story">
        <h3>비밀번호를 바로 고칠 수 있도록</h3>
        <p>{login.problem}</p>
        <div className="alm-flow" aria-label="로그인 실패 처리 전후" role="group">
          {[
            ['개선 전', '로그인 실패', '세션 만료 처리', '로그인 페이지 재이동'],
            ['개선 후', '로그인 실패', '입력란 아래 오류 표시', '같은 화면에서 재시도'],
          ].map(([label, start, middle, end]) => (
            <div key={label}>
              <strong>{label}</strong>
              <span>{start}</span>
              <ArrowRight size={17} />
              <span>{middle}</span>
              <ArrowRight size={17} />
              <span>{end}</span>
            </div>
          ))}
        </div>
        <p className="project-solution">
          {axios.name} 응답 인터셉터에서 {login.solution}
        </p>
        <CodeLink href={source + 'api/instance.ts#L56-L69'} label="로그인 예외 처리" />
      </section>
      <section className="project-reflection">
        <ProjectHeading title="회고" />
        <h3>화면을 나눠 맡기 전에 정한 것</h3>
        <p>{project.retrospective}</p>
      </section>
    </>
  )
}
