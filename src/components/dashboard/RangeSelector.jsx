import { RANGE_OPTIONS } from '../../constants/metrics';

export default function RangeSelector({ value, onChange }) {
  return (
    <fieldset className="segmented">
      <legend className="visually-hidden">Time range</legend>
      {RANGE_OPTIONS.map((days) => (
        <label key={days} className="segmented-option">
          <input
            type="radio"
            name="range"
            value={days}
            checked={value === days}
            onChange={() => onChange(days)}
          />
          <span>{days} days</span>
        </label>
      ))}
    </fieldset>
  );
}
