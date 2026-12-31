import { useRef, useState } from 'react'
import { StateFlow } from '../components/ProjectSections'

export function SaveRequestDemo() {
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
