import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button.jsx'
import CardItem from './CardItem.jsx'
import { Input, Select, Textarea } from './Field.jsx'
import { EMPTY_CARD, LEVELS, cleanValues, validateCard } from '../lib/cardRules.js'

// 등록·수정 화면이 함께 쓰는 폼.
//   initialValues: 처음 채워 둘 값 (수정일 때 기존 카드)
//   onSubmit: 검증을 통과한 값을 받아 저장하는 함수 (부모가 등록/수정 중 무엇을 할지 정한다)
//   submitLabel: 버튼 글자,  cancelTo: 취소 시 돌아갈 주소
export default function CardForm({
  initialValues = EMPTY_CARD,
  onSubmit,
  submitLabel = '저장',
  cancelTo = '/cards',
}) {
  // 폼 입력 상태: 입력 칸 4개의 값을 객체 하나로 관리한다.
  const [values, setValues] = useState(initialValues)
  const [triedSubmit, setTriedSubmit] = useState(false) // 제출을 한 번이라도 눌렀는가
  const [submitting, setSubmitting] = useState(false) // 저장 요청이 진행 중인가
  const [submitError, setSubmitError] = useState(null) // 서버 요청 실패 메시지

  // 에러는 state로 따로 두지 않고 values에서 매번 계산한다(파생 값).
  // 제출을 한 번 누른 뒤부터는 글자를 칠 때마다 에러가 바로 갱신된다.
  const errors = triedSubmit ? validateCard(values) : {}

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault() // 폼의 기본 동작(페이지 새로고침)을 막는다
    setTriedSubmit(true)

    if (Object.keys(validateCard(values)).length > 0) return // 필수값이 비면 제출 불가

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit(cleanValues(values)) // 성공하면 부모가 다른 페이지로 이동시킨다
    } catch (err) {
      setSubmitError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <div className="form-layout">
      <form className="form" onSubmit={handleSubmit} noValidate>
        {submitError && (
          <div className="form-alert" role="alert">
            저장에 실패했습니다. 다시 시도하세요. ({submitError})
          </div>
        )}

        <Input
          id="title"
          name="title"
          label="제목"
          required
          placeholder="예: CSS 변수로 색 한 번에 바꾸기"
          value={values.title}
          onChange={handleChange}
          error={errors.title}
        />
        <Select
          id="level"
          name="level"
          label="대상 수준"
          required
          placeholder="수준을 고르세요"
          options={LEVELS}
          value={values.level}
          onChange={handleChange}
          error={errors.level}
        />
        <Input
          id="topic"
          name="topic"
          label="주제"
          placeholder="예: HTML, CSS, React"
          hint="비워 두어도 됩니다."
          value={values.topic}
          onChange={handleChange}
          error={errors.topic}
        />
        <Textarea
          id="content"
          name="content"
          label="내용"
          required
          rows={8}
          placeholder="수업에서 설명할 내용을 적어 주세요."
          value={values.content}
          onChange={handleChange}
          error={errors.content}
        />

        <div className="form-actions">
          <Button type="submit" loading={submitting}>
            {submitting ? '저장 중…' : submitLabel}
          </Button>
          <Link to={cancelTo} className="btn btn-secondary">
            취소
          </Link>
        </div>
      </form>

      {/* 입력값(state)이 바뀔 때마다 미리보기가 다시 그려진다 */}
      <aside className="form-preview" aria-label="미리보기">
        <p className="form-preview-label">미리보기</p>
        <CardItem card={values} preview />
      </aside>
    </div>
  )
}
