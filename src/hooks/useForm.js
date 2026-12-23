import { useState } from 'react';

export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(false);
  const errors = submitted ? validate(values) : {};

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(values);
    const [firstInvalidField] = Object.keys(validationErrors);

    if (firstInvalidField) {
      setSubmitted(true);
      const field = event.currentTarget.elements.namedItem(firstInvalidField);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setSubmitted(false);
    onSubmit(values);
  }

  return { values, errors, setValues, handleChange, handleSubmit };
}
