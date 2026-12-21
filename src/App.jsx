import { useEffect, useState } from 'react'
import Card from './components/Card'
import Input from './components/Input'
import Select from './components/Select'
import Button from './components/Button'
import Pagination from './components/Pagination'
import Modal from './components/Modal'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [gender, setGender] = useState('Любой')
  const [country, setCountry] = useState('Любая')
  const [sortAge, setSortAge] = useState('Без сортировки')
  const [page, setPage] = useState(1)
  const [selectedUser, setSelectedUser] = useState(null)

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=100')
      .then((r) => r.json())
      .then((data) => {
        setUsers(data.results.map((u) => ({
          id: u.login.uuid,
          name: `${u.name.first} ${u.name.last}`,
          gender: u.gender,
          age: u.dob.age,
          email: u.email,
          phone: u.phone,
          cell: u.cell,
          country: u.location.country,
          city: u.location.city,
          address: `${u.location.street.number} ${u.location.street.name}, ${u.location.city}, ${u.location.country}`,
          registered: u.registered.date.slice(0, 10).split('-').reverse().join('.'),
          photo: u.picture.large,
        })))
        setLoading(false)
      })
      .catch(() => {
        setError('Не удалось загрузить пользователей')
        setLoading(false)
      })
  }, [])

  useEffect(() => {
    setPage(1)
  }, [search, gender, country, sortAge])

  if (loading) return <div className="app"><p>Загрузка пользователей...</p></div>
  if (error) return <div className="app"><p className="error">{error}</p></div>

  const countries = [...new Set(users.map((u) => u.country))].sort()
  const query = search.trim().toLowerCase()
  const wantedGender = gender === 'Женщина' ? 'female' : gender === 'Мужчина' ? 'male' : null

  const filtered = users.filter((user) => {
    if (query && !user.name.toLowerCase().includes(query) &&
                !user.email.toLowerCase().includes(query)) return false
    if (wantedGender && user.gender !== wantedGender) return false
    if (country !== 'Любая' && user.country !== country) return false
    return true
  })

  if (sortAge === 'Сначала молодые') filtered.sort((a, b) => a.age - b.age)
  if (sortAge === 'Сначала старшие') filtered.sort((a, b) => b.age - a.age)

  const pageSize = 12
  const pageCount = Math.ceil(filtered.length / pageSize)
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)

  function resetFilters() {
    setSearch('')
    setGender('Любой')
    setCountry('Любая')
    setSortAge('Без сортировки')
  }

  return (
    <div className="app">
      <h1>Пользователи</h1>

      <div className="filters">
        <Input
          value={search}
          placeholder="Поиск по имени или email..."
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          label="Пол"
          options={['Любой', 'Женщина', 'Мужчина']}
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        />
        <Select
          label="Страна"
          options={['Любая', ...countries]}
          value={country}
          onChange={(e) => setCountry(e.target.value)}
        />
        <Select
          label="Возраст"
          options={['Без сортировки', 'Сначала молодые', 'Сначала старшие']}
          value={sortAge}
          onChange={(e) => setSortAge(e.target.value)}
        />
        <Button variant="secondary" onClick={resetFilters}>Сбросить</Button>
      </div>

      <p>Найдено: {filtered.length} из {users.length}</p>

      {filtered.length === 0 && <p>Ничего не найдено</p>}

      <div className="user-grid">
        {visible.map((user) => (
          <div key={user.id} className="card-click" onClick={() => setSelectedUser(user)}>
            <Card title={user.name}>
              <img src={user.photo} alt={user.name} className="avatar" />
              <p>
                {user.gender === 'female' ? 'Женщина' : 'Мужчина'}, {user.age} лет
              </p>
              <p>{user.country}, {user.city}</p>
              <p>{user.email}</p>
            </Card>
          </div>
        ))}
      </div>

      {pageCount > 0 && (
        <div className="pagination-place">
          <p>Страница {page} из {pageCount}</p>
          <Pagination currentPage={page} totalPages={pageCount} onPageChange={setPage} />
        </div>
      )}

      {selectedUser && (
        <Modal
          isOpen
          onClose={() => setSelectedUser(null)}
          title={selectedUser.name}
        >
          <div className="modal-body">
            <div className="modal-info">
              <p><b>Пол:</b> {selectedUser.gender === 'female' ? 'Женщина' : 'Мужчина'}, {selectedUser.age} лет</p>
              <p><b>Email:</b> {selectedUser.email}</p>
              <p><b>Телефон:</b> {selectedUser.phone}</p>
              <p><b>Мобильный:</b> {selectedUser.cell}</p>
              <p><b>Адрес:</b> {selectedUser.address}</p>
              <p><b>Регистрация:</b> {selectedUser.registered}</p>
            </div>
            <img src={selectedUser.photo} alt={selectedUser.name} className="modal-avatar" />
          </div>
        </Modal>
      )}
    </div>
  )
}