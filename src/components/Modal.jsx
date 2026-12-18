export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div className="modal-bg" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
