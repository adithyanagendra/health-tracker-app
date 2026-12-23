import { useId } from 'react';

export default function FormField({
  label,
  unit,
  hint,
  error,
  as: Control = 'input',
  className,
  ...controlProps
}) {
  const id = useId();
  const unitId = `${id}-unit`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [unit && unitId, hint && hintId, error && errorId].filter(Boolean).join(' ');

  return (
    <div className={className ? `field ${className}` : 'field'}>
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className="control">
        <Control
          id={id}
          className="control-input"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          {...controlProps}
        />
        {unit && (
          <span id={unitId} className="control-unit">
            {unit}
          </span>
        )}
      </div>
      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
