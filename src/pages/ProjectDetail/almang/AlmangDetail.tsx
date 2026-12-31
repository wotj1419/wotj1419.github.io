import { Screenshot } from '../../../components/common/Screenshot'
import { almangAssets } from './assets'
import { BidSimulator } from './BidSimulator'
import { ArrowRight, CalendarDays, Hourglass } from 'lucide-react'
import { almangProject as project, caseStudies, techReasons } from '../../../data/projects/almang'
import { CodeLink, ProjectHeading } from '../components/ProjectSections'
import './almang.css'

const source = 'https://github.com/wotj1419/almaengi/blob/develop/fe/src/'
export function AlmangDetail() {
  const { wage, login, approval } = caseStudies
  const { react, zustand, query, axios } = techReasons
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
            poster={almangAssets + 'auction.png'}
            src={almangAssets + 'auction.mp4'}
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
                src={almangAssets + 'home.png'}
                title="점주 홈"
                alt="점주 홈"
                className="alm-home"
              />
              <figcaption>점주 홈 · 매장 근무 현황</figcaption>
            </figure>
            <figure>
              <Screenshot
                src={almangAssets + 'employees.png'}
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
              src={almangAssets + 'pending.png'}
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
              src={almangAssets + 'no-shift.png'}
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
