import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import Checkbox from '../components/Checkbox'
import Select from '../components/Select'
import Radio from '../components/Radio'
import Textarea from '../components/Textarea'

export default function SmallPage() {
  const [name, setName] = useState('')
  const [checked, setChecked] = useState(false)
  const [city, setCity] = useState('Москва')
  const [course, setCourse] = useState('1 курс')
  const [text, setText] = useState('')

  return (
    <div>
      <h2>Маленькие элементы</h2>

      <h3>Button</h3>
      <Button onClick={() => alert('Клик!')}>Основная</Button>
      <Button variant="secondary">Вторичная</Button>
      <Button variant="danger">Опасная</Button>
      <Button size="sm">Маленькая</Button>
      <Button size="lg">Большая</Button>
      <Button isLoading>Загрузка</Button>
      <Button disabled>Неактивная</Button>

      <h3>Input</h3>
      <Input label="Имя" placeholder="Введите имя" value={name} onChange={(e) => setName(e.target.value)} />
      <Input label="С ошибкой" value="" error="Заполните поле" disabled />
      <Input label="Неактивное" value="Нельзя менять" disabled />
      <p>Вы ввели: {name}</p>

      <h3>Checkbox</h3>
      <Checkbox label="Согласен" checked={checked} onChange={(e) => setChecked(e.target.checked)} />

      <h3>Select</h3>
      <Select
        label="Город"
        options={['Москва', 'Казань', 'Самара']}
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <p>Выбран город: {city}</p>

      <h3>Radio</h3>
      <Radio
        name="course"
        options={['1 курс', '2 курс', '3 курс']}
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <h3>Textarea</h3>
      <Textarea label="Комментарий" placeholder="Напишите что-нибудь" value={text} onChange={(e) => setText(e.target.value)} />
      <p>Символов: {text.length}</p>

      <Link to="/large">Перейти к большим элементам</Link>
    </div>
  )
}
