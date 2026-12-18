export default function Select({ label, options, value, onChange }) {
  return (
    <label>
      {label}{' '}
      <select value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}
