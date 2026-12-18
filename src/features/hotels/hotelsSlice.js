import { createSlice } from '@reduxjs/toolkit'

const starterHotels = [
  {
    id: 'hotel-1',
    name: 'The Royal Grand Palace',
    category: 'Luxury Hotels',
    location: 'Chennai',
    price: 7000,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85',
    description: 'Luxury hotel experience with elegant rooms, premium dining options, and exceptional hospitality to make every guest feel special.',
    owner: 'sample'
  },
  {
    id: 'hotel-2',
    name: 'Golden Grove Resort',
    category: 'Resorts',
    location: 'Ooty',
    price: 5000,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85',
    description: 'A refreshing mountain escape surrounded by greenery, peaceful views, and comfortable spaces for a relaxing holiday.',
    owner: 'sample'
  },
  {
    id: 'hotel-3',
    name: 'Seaside Serenity',
    category: 'Beach Hotels',
    location: 'Pondicherry',
    price: 4200,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
    description: 'Wake up close to the sea and enjoy breezy rooms, beautiful coastal views, and a calm beachside atmosphere.',
    owner: 'sample'
  },
  {
    id: 'hotel-4',
    name: 'City Comfort Inn',
    category: 'Budget Hotels',
    location: 'Coimbatore',
    price: 2200,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=85',
    description: 'A clean and convenient stay with friendly service, essential amenities, and easy access to the city.',
    owner: 'sample'
  },
  {
    id: 'hotel-5',
    name: 'Maple Family Suites',
    category: 'Family Hotels',
    location: 'Bengaluru',
    price: 3600,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85',
    description: 'Spacious family-friendly accommodation with thoughtful amenities and comfortable rooms for everyone.',
    owner: 'sample'
  },
  {
    id: 'hotel-6',
    name: 'Metro Business Stay',
    category: 'Business Hotels',
    location: 'Chennai',
    price: 3100,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85',
    description: 'A smart city stay with work-friendly spaces, reliable comfort, and convenient transport connections.',
    owner: 'sample'
  }
]

const loadHotels = () => {
  try {
    const saved = localStorage.getItem('stay-dream-haven-hotels')
    return saved ? JSON.parse(saved) : starterHotels
  } catch {
    return starterHotels
  }
}

const loadWishlist = () => {
  try { return JSON.parse(localStorage.getItem('stay-dream-haven-wishlist') || '[]') }
  catch { return [] }
}

const persist = (hotels, wishlist) => {
  localStorage.setItem('stay-dream-haven-hotels', JSON.stringify(hotels))
  localStorage.setItem('stay-dream-haven-wishlist', JSON.stringify(wishlist))
}

const initialState = {
  items: loadHotels(),
  wishlist: loadWishlist(),
}

const hotelsSlice = createSlice({
  name: 'hotels',
  initialState,
  reducers: {
    addHotel(state, action) {
      state.items.unshift({ ...action.payload, id: `hotel-${Date.now()}`, owner: 'user' })
    },
    updateHotel(state, action) {
      const index = state.items.findIndex(h => h.id === action.payload.id)
      if (index !== -1) state.items[index] = { ...state.items[index], ...action.payload }
    },
    deleteHotel(state, action) {
      state.items = state.items.filter(h => h.id !== action.payload)
      state.wishlist = state.wishlist.filter(id => id !== action.payload)
    },
    toggleWishlist(state, action) {
      const id = action.payload
      state.wishlist = state.wishlist.includes(id)
        ? state.wishlist.filter(item => item !== id)
        : [...state.wishlist, id]
    },
  },
})

export const { addHotel, updateHotel, deleteHotel, toggleWishlist } = hotelsSlice.actions
export default hotelsSlice.reducer
