import { useId } from 'react';
import { TbMoodCry, TbMoodEmpty, TbMoodHappy, TbMoodSad, TbMoodSmile } from 'react-icons/tb';
import { MOODS } from '../../constants/metrics';

const MOOD_ICONS = [TbMoodCry, TbMoodSad, TbMoodEmpty, TbMoodSmile, TbMoodHappy];

const MOOD_OPTIONS = MOODS.map((mood, index) => ({ ...mood, icon: MOOD_ICONS[index] }));

export default function MoodPicker({ value, onChange, onClear }) {
  const labelId = useId();

  return (
    <div className="field">
      <span id={labelId} className="field-label">
        How are you feeling?
      </span>
      <div className="mood-options" role="radiogroup" aria-labelledby={labelId}>
        {MOOD_OPTIONS.map(({ value: moodValue, label, icon: Icon }) => (
          <label key={moodValue} className="mood-option">
            <input
              className="visually-hidden"
              type="radio"
              name="mood"
              value={moodValue}
              checked={value === String(moodValue)}
              onChange={onChange}
            />
            <Icon className="mood-icon" aria-hidden="true" />
            <span>{label}</span>
          </label>
        ))}
      </div>
      {value && (
        <button type="button" className="text-button" onClick={onClear}>
          Clear mood
        </button>
      )}
    </div>
  );
}
