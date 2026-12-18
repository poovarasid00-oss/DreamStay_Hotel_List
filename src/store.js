import { configureStore } from '@reduxjs/toolkit'
import hotelsReducer from './features/hotels/hotelsSlice'

export const store = configureStore({
  reducer: { hotels: hotelsReducer },
})

// Persist Redux state outside reducers so reducers remain pure.
store.subscribe(() => {
  const { items, wishlist } = store.getState().hotels
  try {
    localStorage.setItem('stay-dream-haven-hotels', JSON.stringify(items))
    localStorage.setItem('stay-dream-haven-wishlist', JSON.stringify(wishlist))
  } catch (error) {
    console.warn('Could not save hotel data to LocalStorage:', error)
  }
})
