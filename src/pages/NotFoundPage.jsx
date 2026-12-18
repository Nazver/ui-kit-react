import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div>
      <h2>Страница не найдена</h2>
      <p>Такой страницы нет.</p>
      <Link to="/small">На главную</Link>
    </div>
  )
}
