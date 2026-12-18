export default function Textarea({ label, value, onChange, placeholder }) {
  return (
    <label className="textarea">
      {label}
      <textarea value={value} onChange={onChange} placeholder={placeholder} rows={4} />
    </label>
  )
}
