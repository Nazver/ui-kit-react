import { createContext, useContext, useState } from 'react'

const StoreContext = createContext(null)

const initialUsers = [
  { id: 1, name: 'Иван', group: 'ИВТ-21' },
  { id: 2, name: 'Анна', group: 'ИВТ-22' },
  { id: 3, name: 'Олег', group: 'ПИ-21' },
  { id: 4, name: 'Мария', group: 'ИВТ-21' },
  { id: 5, name: 'Дмитрий', group: 'ПИ-22' },
  { id: 6, name: 'Елена', group: 'ИВТ-22' },
  { id: 7, name: 'Павел', group: 'ПИ-21' },
  { id: 8, name: 'Ольга', group: 'ИВТ-21' },
  { id: 9, name: 'Сергей', group: 'ПИ-22' },
  { id: 10, name: 'Наталья', group: 'ИВТ-22' },
  { id: 11, name: 'Артём', group: 'ПИ-21' },
  { id: 12, name: 'Юлия', group: 'ИВТ-21' },
]

export function StoreProvider({ children }) {
  const [users] = useState(initialUsers)

  return <StoreContext.Provider value={{ users }}>{children}</StoreContext.Provider>
}

export function useStore() {
  return useContext(StoreContext)
}
