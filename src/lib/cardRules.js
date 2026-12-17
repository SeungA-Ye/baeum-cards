// 카드 데이터에 관한 규칙(대상 수준, 폼 검증)을 모아 둔 곳.

export const LEVELS = [
  { value: 'elementary', label: '초등' },
  { value: 'beginner', label: '중·고·성인 초보' },
]

export function levelLabel(value) {
  return LEVELS.find((level) => level.value === value)?.label ?? '수준 미정'
}

export const EMPTY_CARD = { title: '', level: '', topic: '', content: '' }

// DB에서 온 카드(id, created_at 포함)에서 폼이 다루는 값만 골라낸다.
export function toFormValues(card) {
  return {
    title: card?.title ?? '',
    level: card?.level ?? '',
    topic: card?.topic ?? '',
    content: card?.content ?? '',
  }
}

// 저장 직전에 앞뒤 공백을 정리한다.
export function cleanValues(values) {
  return {
    title: values.title.trim(),
    level: values.level,
    topic: values.topic.trim(),
    content: values.content.trim(),
  }
}

// 폼 검증. 문제가 있는 칸의 이름 → 에러 메시지. 문제가 없으면 빈 객체 {}.
export function validateCard(values) {
  const errors = {}
  const title = values.title.trim()
  const content = values.content.trim()

  if (!title) errors.title = '제목을 입력해 주세요.'
  else if (title.length > 60) errors.title = '제목은 60자 이내로 적어 주세요.'

  if (!values.level) errors.level = '대상 수준을 골라 주세요.'

  if (values.topic.trim().length > 20) errors.topic = '주제는 20자 이내로 적어 주세요.'

  if (!content) errors.content = '내용을 입력해 주세요.'
  else if (content.length < 10) errors.content = '내용은 10자 이상 적어 주세요.'

  return errors
}

export function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
