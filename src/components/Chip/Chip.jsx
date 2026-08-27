import './Chip.css';

/**
 * 여러 개 선택 가능한 칩 그룹
 * @param {{value: string, label: string}[]} options
 * @param {string[]} values 선택된 값 목록
 * @param {(v: string[]) => void} onChange
 * @param {number} [max] 최대 선택 개수
 */
export function ChipGroup({ options, values, onChange, max }) {
  const toggle = (v) => {
    if (values.includes(v)) {
      onChange?.(values.filter((x) => x !== v));
    } else if (!max || values.length < max) {
      onChange?.([...values, v]);
    }
  };

  return (
    <div className="chip-group">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`chip${values.includes(opt.value) ? ' chip--active' : ''}`}
          onClick={() => toggle(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
