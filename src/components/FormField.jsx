import './FormField.scss';

function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  maxLength,
  autoComplete,
  children,
  inputAction,
}) {
  return (
    <div className="form-field">
      <div className="form-field__label-row">
        <label htmlFor={id}>{label}</label>
        {children}
      </div>

      <div
        className={`form-field__input-wrapper${
          inputAction ? ' form-field__input-wrapper--has-action' : ''
        }`}
      >
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          maxLength={maxLength}
          autoComplete={autoComplete}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />

        {inputAction}
      </div>

      {error && (
        <span
          id={`${id}-error`}
          className="form-field__error"
          aria-live="polite"
        >
          {error}
        </span>
      )}
    </div>
  );
}

export default FormField;