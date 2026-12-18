import { useState } from 'react'
import Input from './Input'
import Button from './Button'

const defaultFields = [
  { name: 'login', label: 'Логин', type: 'text', placeholder: 'Введите логин' },
  { name: 'password', label: 'Пароль', type: 'password', placeholder: 'Введите пароль' },
]

function emptyValues(fields) {
  const values = {}
  fields.forEach((field) => {
    values[field.name] = ''
  })
  return values
}

export default function Form({
  fields = defaultFields,
  submitText = 'Отправить',
  onSubmit,
  isLoading = false,
}) {
  const [values, setValues] = useState(() => emptyValues(fields))
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}
    fields.forEach((field) => {
      const value = values[field.name].trim()
      if (!value) {
        newErrors[field.name] = 'Заполните поле'
      } else if (field.type === 'email' && !value.includes('@')) {
        newErrors[field.name] = 'Введите корректный email'
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    if (onSubmit) onSubmit(values)
    setValues(emptyValues(fields))
    setErrors({})
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      {fields.map((field) => (
        <Input
          key={field.name}
          name={field.name}
          label={field.label}
          type={field.type}
          placeholder={field.placeholder}
          value={values[field.name]}
          onChange={handleChange}
          error={errors[field.name]}
        />
      ))}
      <Button type="submit" isLoading={isLoading}>
        {submitText}
      </Button>
    </form>
  )
}
