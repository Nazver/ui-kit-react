import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import SmallPage from './pages/SmallPage'
import LargePage from './pages/LargePage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <div className="app">
      <h1>UI Kit</h1>

      <nav className="tabs">
        <NavLink to="/small">Маленькие элементы</NavLink>
        <NavLink to="/large">Большие элементы</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/small" replace />} />
        <Route path="/small" element={<SmallPage />} />
        <Route path="/large" element={<LargePage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </div>
  )
}
