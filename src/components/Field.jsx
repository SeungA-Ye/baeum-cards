// 폼 입력 칸 세 종류(Input, Textarea, Select).
// 공통 규칙: label(이름표)과 error(에러 메시지)를 받아 입력 칸 바로 아래에 보여 준다.
// 모두 controlled input — 화면의 값이 항상 부모의 state(value)와 같다.

function FieldShell({ id, label, required, error, hint, children }) {
  return (
    <div className={error ? 'field field-invalid' : 'field'}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="field-required"> *</span>}
      </label>
      {children}
      {hint && !error && <p className="field-hint">{hint}</p>}
      {error && (
        <p className="field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function Input({ id, label, required, error, hint, ...inputProps }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <input
        id={id}
        className="field-control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
    </FieldShell>
  )
}

export function Textarea({ id, label, required, error, hint, ...textareaProps }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <textarea
        id={id}
        className="field-control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...textareaProps}
      />
    </FieldShell>
  )
}

export function Select({ id, label, required, error, hint, options, placeholder, ...selectProps }) {
  return (
    <FieldShell id={id} label={label} required={required} error={error} hint={hint}>
      <select
        id={id}
        className="field-control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...selectProps}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  )
}
