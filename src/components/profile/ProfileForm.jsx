import { GENDER_OPTIONS, NAME_MAX_LENGTH, PROFILE_FIELDS } from '../../constants/profile';
import { useForm } from '../../hooks/useForm';
import { parseNumberFields, toFormValues } from '../../utils/forms';
import { validateProfile } from '../../utils/validation';
import FormField from '../ui/FormField';
import NumberField from '../ui/NumberField';

const NUMBER_KEYS = Object.keys(PROFILE_FIELDS);

export default function ProfileForm({ profile, onSave }) {
  const { values, errors, handleChange, handleSubmit } = useForm({
    initialValues: () => toFormValues(profile),
    validate: validateProfile,
    onSubmit: (formValues) =>
      onSave({ ...parseNumberFields(formValues, NUMBER_KEYS), name: formValues.name.trim() }),
  });

  return (
    <form
      className="card form-card"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="profile-heading"
    >
      <div className="card-header">
        <h2 id="profile-heading" className="card-title">
          Personal details
        </h2>
        <p className="card-description">Your height is used to calculate BMI.</p>
      </div>

      <div className="form-grid">
        <FormField
          className="field-wide"
          label="Name"
          name="name"
          autoComplete="given-name"
          maxLength={NAME_MAX_LENGTH}
          hint="Used to greet you on the dashboard."
          value={values.name}
          error={errors.name}
          onChange={handleChange}
        />
        {NUMBER_KEYS.map((key) => (
          <NumberField
            key={key}
            field={PROFILE_FIELDS[key]}
            name={key}
            value={values[key]}
            error={errors[key]}
            onChange={handleChange}
          />
        ))}
        <FormField
          as="select"
          label="Gender (optional)"
          name="gender"
          value={values.gender}
          onChange={handleChange}
        >
          {GENDER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </FormField>
      </div>

      <div className="form-actions">
        <button type="submit" className="button button-primary">
          Save details
        </button>
      </div>
    </form>
  );
}
