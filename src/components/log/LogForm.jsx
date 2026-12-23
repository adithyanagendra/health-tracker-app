import { LuInfo } from 'react-icons/lu';
import { METRICS, NOTES_MAX_LENGTH } from '../../constants/metrics';
import { useForm } from '../../hooks/useForm';
import { todayKey } from '../../utils/dates';
import { findEntry } from '../../utils/entries';
import { formatDate } from '../../utils/format';
import { createEntryValues, entryToValues, valuesToEntry } from '../../utils/forms';
import { validateEntry } from '../../utils/validation';
import FormField from '../ui/FormField';
import NumberField from '../ui/NumberField';
import MoodPicker from './MoodPicker';

const BODY_FIELDS = ['weight', 'steps', 'sleep', 'water'];
const HEART_FIELDS = ['heartRate', 'systolic', 'diastolic'];

function getInitialValues(entries, date) {
  const entry = findEntry(entries, date);
  return entry ? entryToValues(entry) : createEntryValues(date);
}

export default function LogForm({ entries, initialDate, onSubmit, onCancel }) {
  const today = todayKey();
  const { values, errors, setValues, handleChange, handleSubmit } = useForm({
    initialValues: () => getInitialValues(entries, initialDate),
    validate: (formValues) => validateEntry(formValues, today),
    onSubmit: (formValues) => onSubmit(valuesToEntry(formValues)),
  });
  const existingEntry = findEntry(entries, values.date);

  function handleDateChange(event) {
    const date = event.target.value;
    const entry = findEntry(entries, date);

    if (entry) {
      setValues(entryToValues(entry));
    } else if (existingEntry) {
      setValues(createEntryValues(date));
    } else {
      setValues((current) => ({ ...current, date }));
    }
  }

  function renderMetricField(key) {
    return (
      <NumberField
        key={key}
        field={METRICS[key]}
        name={key}
        value={values[key]}
        error={errors[key]}
        onChange={handleChange}
      />
    );
  }

  return (
    <form className="card form-card" noValidate onSubmit={handleSubmit}>
      <div className="form-date-row">
        <FormField
          label="Date"
          type="date"
          name="date"
          max={today}
          required
          value={values.date}
          error={errors.date}
          onChange={handleDateChange}
        />
        {existingEntry && (
          <p className="notice">
            <LuInfo aria-hidden="true" />
            <span>
              You already have an entry for {formatDate(values.date)}. Saving will update it.
            </span>
          </p>
        )}
      </div>

      <fieldset className="form-section">
        <legend className="form-section-title">Body and activity</legend>
        <div className="form-grid">{BODY_FIELDS.map(renderMetricField)}</div>
      </fieldset>

      <fieldset className="form-section">
        <legend className="form-section-title">Heart rate and blood pressure</legend>
        <div className="form-grid form-grid-3">{HEART_FIELDS.map(renderMetricField)}</div>
      </fieldset>

      <fieldset className="form-section">
        <legend className="form-section-title">Mood and notes</legend>
        <MoodPicker
          value={values.mood}
          onChange={handleChange}
          onClear={() => setValues((current) => ({ ...current, mood: '' }))}
        />
        <FormField
          as="textarea"
          label="Notes"
          name="notes"
          rows={3}
          maxLength={NOTES_MAX_LENGTH}
          placeholder="Anything worth remembering about today?"
          hint={`${values.notes.length}/${NOTES_MAX_LENGTH} characters`}
          value={values.notes}
          error={errors.notes}
          onChange={handleChange}
        />
      </fieldset>

      {errors.form && (
        <p className="form-error" role="alert">
          {errors.form}
        </p>
      )}

      <div className="form-actions">
        <button type="button" className="button button-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="button button-primary">
          {existingEntry ? 'Update entry' : 'Save entry'}
        </button>
      </div>
    </form>
  );
}
