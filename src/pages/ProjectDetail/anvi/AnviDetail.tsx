import { useRef, useState } from 'react'
import type { Project } from '../../../data/portfolio'
import { CodeLink, StateFlow, ProjectHeading, Screenshot } from '../components/ProjectSections'
import './anvi.css'

const assets = '/assets/anvi/'
const source =
  'https://github.com/wotj1419/ANVI/blob/develop/ANDROID/app/src/main/java/com/ssafy/anvi/feature/'
const screens = [
  {
    file: 'device',
    title: '기기 상태 점검',
    caption: '배터리부터 블루투스까지 다섯 항목의 상태를 확인합니다.',
  },
  {
    file: 'guide',
    title: '본인 확인',
    caption: '점선에 맞춰 신분증을 촬영한 뒤 안내에 따라 얼굴을 촬영합니다.',
  },
  {
    file: 'review',
    title: '주변 환경 검토',
    caption: '방향별로 촬영한 사진 12장을 확인하고 재촬영하거나 다음 단계로 넘어갑니다.',
  },
]

function ExamDemoVideo({ file, label }: { file: 'panorama' | 'placement'; label: string }) {
  return (
    <figure>
      <video
        controls
        playsInline
        muted
        preload="none"
        aria-label={label}
        poster={assets + (file === 'placement' ? 'ready' : file) + '.webp'}
        src={assets + file + '.mp4'}
      />
      <figcaption>
        {label} · {file === 'placement' ? '4초' : '8초'}, 무음
      </figcaption>
    </figure>
  )
}

function SaveRequestDemo() {
  const [saveStatus, setSaveStatus] = useState<'ready' | 'saving' | 'blocked' | 'done'>('ready')
  const nextButtonRef = useRef<HTMLButtonElement>(null)
  const isSaving = saveStatus === 'saving' || saveStatus === 'blocked'
  const message = {
    ready: '사진 12장을 검토한 뒤 ‘다음 단계’를 눌러 보세요.',
    saving: '저장 중… 응답이 오기 전에 ‘다음 단계’를 한 번 더 눌러 보세요.',
    blocked: '저장 중이라 추가 요청을 막았습니다. 처음 보낸 요청만 처리합니다.',
    done: '개별 점검에서는 완료를 안내하고, 시험 입장 중에는 다음 단계로 이동합니다.',
  }
  return (
    <div className="save-demo">
      <h4>
        저장 중에 다시 누르면? <small>동작 재현</small>
      </h4>
      <div aria-live="polite" aria-atomic="true">
        <StateFlow
          steps={[
            [
              '버튼 입력',
              saveStatus === 'ready'
                ? '대기'
                : saveStatus === 'blocked'
                  ? '다시 누름'
                  : '다음 단계',
            ],
            ['저장 상태', isSaving ? '저장 중' : saveStatus === 'done' ? '완료' : '검토 중'],
            [
              '요청 처리',
              { ready: '대기', saving: '전송', blocked: '중복 차단', done: '응답 수신' }[
                saveStatus
              ],
            ],
          ]}
        />
        <p>{message[saveStatus]}</p>
      </div>
      <div className="save-actions">
        <button
          ref={nextButtonRef}
          onClick={() => {
            if (saveStatus === 'done') setSaveStatus('ready')
            else setSaveStatus(isSaving ? 'blocked' : 'saving')
          }}
        >
          {saveStatus === 'done' ? '다시 체험하기' : '다음 단계'}
        </button>
        {saveStatus !== 'done' && (
          <button
            disabled={!isSaving}
            onClick={() => {
              setSaveStatus('done')
              nextButtonRef.current?.focus({ preventScroll: true })
            }}
          >
            저장 완료 재현
          </button>
        )}
      </div>
    </div>
  )
}

export function AnviDetail({ project }: { project: Project }) {
  const [permission, saving, transition] = project.troubleshootings
  const [compose, camera, web] = project.techReasons

  return (
    <>
      <section id="anvi-tour" tabIndex={-1} className="project-tour anvi-web">
        <h3>감독관 웹에서 시험 만들기</h3>
        <Screenshot src={assets + 'exam.webp'} title="감독관 시험 생성" />
        <div className="anvi-fields">
          <div>
            <h4>01 · 입장 시각 계산</h4>
            <p>
              화면에서 시험 시작을 17시 30분, 입장 허용 시간을 ‘시작 30분 전’으로 설정하면 입장
              시각은 17시가 됩니다.
            </p>
          </div>
          <div>
            <h4>02 · 응시자 정보 정리</h4>
            <p>
              직접 입력하거나 엑셀로 등록한 응시자의 이름과 이메일 앞뒤 공백을 제거하고 이메일은
              소문자로 통일합니다.
            </p>
          </div>
        </div>
        <div className="anvi-request">
          <h4>03 · 시험 생성 API 연동</h4>
          <p>
            <strong>{web.name}</strong> {web.reason}
          </p>
        </div>
        <CodeLink
          href="https://github.com/wotj1419/ANVI/blob/develop/FE/src/pages/create-exam/CreateExamPage.tsx#L494-L557"
          label="시험 생성 요청"
        />
      </section>
      <section className="anvi-app project-story">
        <h3>응시자 앱에서 시험을 준비하는 과정</h3>
        <p>
          응시자는 Android 앱에서 QR 코드로 시험을 등록하고 PIN을 입력한 뒤 기기 상태와 주변 환경을
          점검합니다.
        </p>
        <div className="anvi-phones demo-panel">
          {screens.map(({ file, title, caption }, i) => (
            <figure key={file}>
              <Screenshot src={assets + file + '.webp'} title={title} />
              <figcaption>
                <strong>
                  <span>0{i + 1}</span>
                  {title}
                </strong>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p>
          <strong>{compose.name}</strong> {compose.reason}
        </p>
        <p>
          <strong>{camera.name}</strong> {camera.reason}
        </p>
      </section>

      <ProjectHeading title="트러블슈팅" />
      <section className="project-story">
        <h3>{permission.title}</h3>
        <div className="anvi-permission">
          <figure>
            <img
              src={assets + 'bluetooth.webp'}
              alt="블루투스 상태와 다시 점검하기 버튼"
              width="296"
              height="270"
              loading="lazy"
            />
            <figcaption>점검 통과 화면 · 블루투스 정상</figcaption>
          </figure>
          <div>
            <p>{permission.problem}</p>
            <ol className="anvi-retry" aria-label="블루투스 권한이 없을 때 재점검 순서">
              <li>다시 점검하기</li>
              <li>권한 요청</li>
              <li>응답 후 재점검</li>
            </ol>
            <p className="project-solution">{permission.solution}</p>
            <CodeLink
              label="권한 확인 및 재점검"
              href={source + 'devicecheck/ui/DeviceCheckScreen.kt#L85-L107'}
            />
          </div>
        </div>
      </section>
      <section
        className="project-story"
        id="anvi-case"
        tabIndex={-1}
        aria-labelledby="anvi-case-title"
      >
        <h3 id="anvi-case-title">{saving.title}</h3>
        <p>{saving.problem}</p>
        <div className="anvi-saving demo-panel">
          <ExamDemoVideo file="panorama" label="360° 주변 환경 촬영 시연" />
          <SaveRequestDemo />
        </div>
        <p className="project-solution">{saving.solution}</p>
        <CodeLink
          label="중복 저장 방지"
          href={source + 'surroundings/viewmodel/EnvironmentPrecheckViewModel.kt#L26-L61'}
        />
      </section>
      <section className="project-story">
        <h3>{transition.title}</h3>
        <p>{transition.problem}</p>
        <div className="anvi-camera demo-panel">
          <figure>
            <Screenshot src={assets + 'placement.webp'} title="보조 카메라 배치 안내" />
            <figcaption>응시자와 노트북을 함께 담는 배치 예시</figcaption>
          </figure>
          <ExamDemoVideo file="placement" label="카메라 위치 조정과 완료 표시" />
        </div>
        <div className="anvi-transition" role="group" aria-label="카메라 배치 완료 후 전환 조건">
          <div>
            <span>1초 후 자동 전환</span>
            <span>‘자세교정 완료’ 터치</span>
          </div>
          <b>
            <code>completeOnce()</code>
          </b>
          <strong>첫 요청만 화면 전환</strong>
        </div>
        <p className="project-solution">{transition.solution}</p>
        <CodeLink
          label="화면 전환"
          href={source + 'camerasetting/ui/CameraSettingScreen.kt#L99-L154'}
        />
      </section>
      <section className="project-reflection">
        <ProjectHeading title="회고" />
        <h3>사전 점검과 시험 입장에서 달라지는 다음 단계</h3>
        <p>{project.retrospective}</p>
      </section>
    </>
  )
}
