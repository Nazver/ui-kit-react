export default function Alert({ title, children, onClose }) {
  return (
    <div className="alert">
      <b>{title}</b>
      <p>{children}</p>
      <button className="button" onClick={onClose}>
        Закрыть
      </button>
    </div>
  )
}
