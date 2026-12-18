export default function Radio({ name, options, value, onChange }) {
  return (
    <div>
      {options.map((option) => (
        <label key={option} className="radio">
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={onChange}
          />{' '}
          {option}
        </label>
      ))}
    </div>
  )
}
