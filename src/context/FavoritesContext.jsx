import { createContext, useContext, useState } from 'react'

const FavoritesContext = createContext()
const KEY = 'favs'

export function FavoritesProvider({ children }) {
  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem(KEY) || '[]'))

  const toggleFavorite = (id) => {
    setFavs(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    })
  }

  const isFavorite = (id) => favs.includes(id)

  return (
    <FavoritesContext.Provider value={{ favs, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export const useFavorites = () => useContext(FavoritesContext)
