import type { Units } from '../types';

type UnitsSelectorProps = {
  value: Units;
  onChange: (units: Units) => void;
};

export function UnitsSelector({ value, onChange }: UnitsSelectorProps) {
  return (
    <fieldset>
      <legend>Units</legend>

      <label>
        <input
          type="radio"
          name="unit"
          checked={value === 'metric'}
          onChange={() => onChange('metric')}
        />{' '}
        Metric (°C)
      </label>
      <label>
        <input
          type="radio"
          name="unit"
          checked={value === 'imperial'}
          onChange={() => onChange('imperial')}
        />{' '}
        Imperial (°F)
      </label>
    </fieldset>
  );
}
