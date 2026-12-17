import { LEVELS } from '../lib/cardRules.js'

const LEVEL_FILTERS = [{ value: 'all', label: '전체' }, ...LEVELS]

// 목록 위의 필터 줄. 상태는 갖지 않고, 부모(목록 페이지)가 준 값과 함수만 쓴다.
// 버튼·입력 이벤트 → 부모의 state 변경 → 목록이 다시 그려진다.
export default function FilterBar({ level, onLevelChange, keyword, onKeywordChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-levels" role="group" aria-label="대상 수준 필터">
        {LEVEL_FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={item.value === level ? 'chip chip-active' : 'chip'}
            aria-pressed={item.value === level}
            onClick={() => onLevelChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <input
        type="search"
        className="field-control filter-search"
        placeholder="제목·주제·내용 검색"
        aria-label="카드 검색"
        value={keyword}
        onChange={(event) => onKeywordChange(event.target.value)}
      />
    </div>
  )
}
