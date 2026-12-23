import { GOAL_FIELDS } from '../../constants/profile';
import { useForm } from '../../hooks/useForm';
import { parseNumberFields, toFormValues } from '../../utils/forms';
import { validateGoals } from '../../utils/validation';
import NumberField from '../ui/NumberField';

const GOAL_KEYS = Object.keys(GOAL_FIELDS);

export default function GoalsForm({ goals, onSave }) {
  const { values, errors, handleChange, handleSubmit } = useForm({
    initialValues: () => toFormValues(goals),
    validate: validateGoals,
    onSubmit: (formValues) => onSave(parseNumberFields(formValues, GOAL_KEYS)),
  });

  return (
    <form
      className="card form-card"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="goals-heading"
    >
      <div className="card-header">
        <h2 id="goals-heading" className="card-title">
          Daily goals
        </h2>
        <p className="card-description">Goals drive the progress bars and chart guide lines.</p>
      </div>

      <div className="form-grid">
        {GOAL_KEYS.map((key) => (
          <NumberField
            key={key}
            field={GOAL_FIELDS[key]}
            name={key}
            hint={GOAL_FIELDS[key].required ? undefined : 'Optional'}
            value={values[key]}
            error={errors[key]}
            onChange={handleChange}
          />
        ))}
      </div>

      <div className="form-actions">
        <button type="submit" className="button button-primary">
          Save goals
        </button>
      </div>
    </form>
  );
}
