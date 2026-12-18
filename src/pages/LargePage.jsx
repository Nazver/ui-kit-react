import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import Button from '../components/Button'
import Card from '../components/Card'
import Modal from '../components/Modal'
import Alert from '../components/Alert'
import Tabs from '../components/Tabs'
import Accordion from '../components/Accordion'
import Form from '../components/Form'
import Pagination from '../components/Pagination'

const perPage = 4

export default function LargePage() {
  const { users } = useStore()
  const [isOpen, setIsOpen] = useState(false)
  const [showAlert, setShowAlert] = useState(true)
  const [page, setPage] = useState(1)

  const totalPages = Math.ceil(users.length / perPage)
  const visibleUsers = users.slice((page - 1) * perPage, page * perPage)

  return (
    <div>
      <h2>Большие элементы</h2>

      <h3>Card</h3>
      <Card title="Заголовок карточки">
        <p>Текст внутри карточки.</p>
      </Card>

      <h3>Modal</h3>
      <Button onClick={() => setIsOpen(true)}>Открыть окно</Button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Модальное окно">
        <p>Это модальное окно.</p>
      </Modal>

      <h3>Alert</h3>
      {showAlert ? (
        <Alert title="Внимание!" onClose={() => setShowAlert(false)}>
          Домой!.
        </Alert>
      ) : (
        <Button onClick={() => setShowAlert(true)}>Показать снова</Button>
      )}

      <h3>Tabs</h3>
      <Tabs
        tabs={[
          { title: 'Первая', content: 'Содержимое первой вкладки' },
          { title: 'Вторая', content: 'Содержимое второй вкладки' },
          { title: 'Третья', content: 'Содержимое третьей вкладки' },
        ]}
      />

      <h3>Accordion</h3>
      <Accordion
        items={[
          { title: 'Что такое React?', content: 'Библиотека для создания интерфейсов.' },
          { title: 'Что такое компонент?', content: 'Функция, которая возвращает JSX.' },
          { title: 'Зачем react-router?', content: 'Чтобы переключать страницы без перезагрузки.' },
        ]}
      />

      <h3>Список + пагинация</h3>
      <p>Студентов: {users.length}. Страница {page} из {totalPages}.</p>
      {visibleUsers.map((item) => (
        <Card key={item.id} title={item.name}>
          <p>Группа: {item.group}</p>
        </Card>
      ))}
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      <h3>Роутинг</h3>
      <Link to="/404">Проверить страницу 404</Link>

      <h3>Form</h3>
      <Form onSubmit={(data) => alert('Данные формы: ' + JSON.stringify(data))} />
    </div>
  )
}
