import FormField from './FormField';

export default function NumberField({ field, ...props }) {
  const { label, unit, min, max, decimals } = field;

  return (
    <FormField
      label={label}
      unit={unit}
      type="number"
      inputMode={decimals > 0 ? 'decimal' : 'numeric'}
      step={decimals > 0 ? 0.1 : 1}
      min={min}
      max={max}
      {...props}
    />
  );
}
