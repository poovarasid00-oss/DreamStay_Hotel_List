import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Search, Plus, Heart, Hotel as HotelIcon, MapPin, Star, Pencil, Trash2,
  LayoutGrid, List, X, SlidersHorizontal, ArrowUpDown, BedDouble
} from 'lucide-react'
import { addHotel, updateHotel, deleteHotel, toggleWishlist } from './features/hotels/hotelsSlice'

const categories = ['Luxury Hotels', 'Budget Hotels', 'Resorts', 'Beach Hotels', 'Business Hotels', 'Family Hotels']
const emptyForm = { name: '', category: 'Luxury Hotels', location: '', price: '', rating: '4.5', image: '', description: '' }

function App() {
  const dispatch = useDispatch()
  const { items: hotels, wishlist } = useSelector(state => state.hotels)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [location, setLocation] = useState('All')
  const [sort, setSort] = useState('Latest')
  const [view, setView] = useState('list')
  const [page, setPage] = useState('all')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [selected, setSelected] = useState(null)

  const locations = useMemo(() => ['All', ...new Set(hotels.map(h => h.location).filter(Boolean))], [hotels])
  const visibleHotels = useMemo(() => {
    let result = [...hotels]
    if (page === 'wishlist') result = result.filter(h => wishlist.includes(h.id))
    if (page === 'mine') result = result.filter(h => h.owner === 'user')
    if (category !== 'All') result = result.filter(h => h.category === category)
    if (location !== 'All') result = result.filter(h => h.location === location)
    const term = search.toLowerCase().trim()
    if (term) result = result.filter(h => `${h.name} ${h.location} ${h.category}`.toLowerCase().includes(term))
    if (sort === 'Price: Low to High') result.sort((a,b) => Number(a.price)-Number(b.price))
    else if (sort === 'Price: High to Low') result.sort((a,b) => Number(b.price)-Number(a.price))
    else if (sort === 'Top Rated') result.sort((a,b) => Number(b.rating)-Number(a.rating))
    return result
  }, [hotels, wishlist, page, category, location, search, sort])

  const openAdd = () => { setEditing(null); setForm(emptyForm); setModal(true) }
  const openEdit = hotel => {
    setEditing(hotel.id)
    setForm({ ...hotel, price: String(hotel.price), rating: String(hotel.rating) })
    setModal(true)
  }
  const submit = e => {
    e.preventDefault()
    const payload = { ...form, price: Number(form.price), rating: Number(form.rating), image: form.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85' }
    if (editing) dispatch(updateHotel({ ...payload, id: editing }))
    else dispatch(addHotel(payload))
    setModal(false)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={() => { setPage('all'); setSearch('') }}>Stay Dream Haven</a>
        <div className="searchbox">
          <Search size={17} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search hotels, locations..." />
          {search && <button className="clear-search" onClick={() => setSearch('')}><X size={15}/></button>}
        </div>
        <nav className="nav-links">
          <button onClick={openAdd}><Plus size={14}/> Add Hotel</button>
          <button className={page === 'wishlist' ? 'active' : ''} onClick={() => setPage(page === 'wishlist' ? 'all' : 'wishlist')}><Heart size={14}/> Wishlist <span className="nav-count">{wishlist.length}</span></button>
          <button className={page === 'mine' ? 'active' : ''} onClick={() => setPage(page === 'mine' ? 'all' : 'mine')}><HotelIcon size={14}/> My Hotels</button>
        </nav>
      </header>

      <main className="main-wrap">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">WELCOME TO STAYSPHERE</span>
            <h1>Every Great Journey Begins With a Perfect Stay.</h1>
            <p>Discover beautiful destinations, explore exceptional hotels, and experience comfort wherever your journey takes you.</p>
            <button className="hero-btn" onClick={() => document.getElementById('hotel-results')?.scrollIntoView({ behavior: 'smooth' })}>Explore Hotels <span>→</span></button>
          </div>
          <div className="hero-shape shape-one"></div><div className="hero-shape shape-two"></div>
        </section>

        <div className="results-toolbar" id="hotel-results">
          <div className="result-count"><strong>{visibleHotels.length}</strong> hotels found</div>
          <div className="toolbar-actions">
            <label htmlFor="sort"><span>Sort by</span></label>
            <select id="sort" value={sort} onChange={e => setSort(e.target.value)}>
              <option>Latest</option><option>Top Rated</option><option>Price: Low to High</option><option>Price: High to Low</option>
            </select>
            <button className={`icon-btn ${view === 'list' ? 'selected' : ''}`} title="List view" onClick={() => setView('list')}><List size={17}/></button>
            <button className={`icon-btn ${view === 'grid' ? 'selected' : ''}`} title="Grid view" onClick={() => setView('grid')}><LayoutGrid size={17}/></button>
            <button className="add-small" onClick={openAdd}><Plus size={14}/> Add Hotel</button>
          </div>
        </div>

        <div className="content-layout">
          <aside className="sidebar">
            <div className="sidebar-title"><SlidersHorizontal size={16}/> Related items</div>
            <div className="filter-group">
              <h3>Categories</h3>
              <label className="radio-row"><input type="radio" checked={category === 'All'} onChange={() => setCategory('All')}/> All Categories</label>
              {categories.map(c => <label className="radio-row" key={c}><input type="radio" checked={category === c} onChange={() => setCategory(c)}/>{c}</label>)}
            </div>
            <div className="filter-group">
              <h3>Location</h3>
              {locations.map(l => <label className="radio-row" key={l}><input type="radio" checked={location === l} onChange={() => setLocation(l)}/>{l}</label>)}
            </div>
            <button className="reset-btn" onClick={() => { setCategory('All'); setLocation('All'); setSearch(''); setPage('all') }}>Reset filters</button>
            <div className="sidebar-note"><BedDouble size={17}/><span>Find a stay that feels like home.</span></div>
          </aside>

          <section className={view === 'grid' ? 'hotel-list grid-view' : 'hotel-list'}>
            {visibleHotels.map(hotel => (
              <article className="hotel-card" key={hotel.id}>
                <img className="hotel-image" src={hotel.image} alt={hotel.name} onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85' }}/>
                <div className="hotel-info">
                  <div className="hotel-heading">
                    <div><h2>{hotel.name}</h2><span className="category-label">{hotel.category} · {hotel.location}</span></div>
                    <div className="price"><strong>₹{Number(hotel.price).toLocaleString('en-IN')}</strong><small>/ day</small></div>
                  </div>
                  <div className="rating"><span className="stars">{'★'.repeat(Math.max(1, Math.round(Number(hotel.rating))))}</span><span>{Number(hotel.rating).toFixed(1)} / 5</span></div>
                  <p className="description">{hotel.description}</p>
                  <div className="card-actions">
                    <button className="primary-btn" onClick={() => setSelected(hotel)}>View Details</button>
                    {hotel.owner === 'user' && <button className="outline-btn" onClick={() => openEdit(hotel)}><Pencil size={13}/> Edit</button>}
                    {hotel.owner === 'user' && <button className="delete-btn" onClick={() => { if (confirm(`Delete ${hotel.name}?`)) dispatch(deleteHotel(hotel.id)) }}><Trash2 size={13}/> Delete</button>}
                    <button className={`wish-btn ${wishlist.includes(hotel.id) ? 'wished' : ''}`} onClick={() => dispatch(toggleWishlist(hotel.id))}><Heart size={13} fill={wishlist.includes(hotel.id) ? 'currentColor' : 'none'}/> {wishlist.includes(hotel.id) ? 'Saved' : 'Wishlist'}</button>
                  </div>
                </div>
              </article>
            ))}
            {visibleHotels.length === 0 && <div className="empty-state"><div className="empty-icon"><HotelIcon size={26}/></div><h3>No hotels found</h3><p>Try changing your search or filters, or add a new hotel.</p><button className="primary-btn" onClick={openAdd}>Add your first hotel</button></div>}
          </section>
        </div>
      </main>

      {modal && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setModal(false) }}>
        <div className="modal">
          <div className="modal-head"><div><span className="modal-kicker">STAY DREAM HAVEN</span><h2>{editing ? 'Edit Hotel' : 'Add a New Hotel'}</h2></div><button className="close-btn" onClick={() => setModal(false)}><X size={19}/></button></div>
          <form onSubmit={submit} className="hotel-form">
            <label>Hotel Name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Enter hotel name"/></label>
            <div className="form-row">
              <label>Category<select value={form.category} onChange={e => setForm({...form, category:e.target.value})}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
              <label>Location<input required value={form.location} onChange={e => setForm({...form, location:e.target.value})} placeholder="e.g. Chennai"/></label>
            </div>
            <div className="form-row">
              <label>Price per day (₹)<input required type="number" min="1" value={form.price} onChange={e => setForm({...form, price:e.target.value})} placeholder="2500"/></label>
              <label>Rating (out of 5)<input required type="number" min="1" max="5" step="0.1" value={form.rating} onChange={e => setForm({...form, rating:e.target.value})}/></label>
            </div>
            <label>Image URL<input value={form.image} onChange={e => setForm({...form, image:e.target.value})} placeholder="https://..."/></label>
            <label>Description<textarea required rows="3" value={form.description} onChange={e => setForm({...form, description:e.target.value})} placeholder="Write a short description about the hotel"/></label>
            <div className="form-footer"><button type="button" className="cancel-btn" onClick={() => setModal(false)}>Cancel</button><button className="primary-btn" type="submit">{editing ? 'Save Changes' : 'Add Hotel'}</button></div>
          </form>
        </div>
      </div>}

      {selected && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setSelected(null) }}>
        <div className="details-modal">
          <button className="details-close" onClick={() => setSelected(null)}><X size={19}/></button>
          <img src={selected.image} alt={selected.name}/>
          <div className="details-body"><span className="category-label">{selected.category}</span><h2>{selected.name}</h2><p className="detail-location"><MapPin size={15}/>{selected.location}</p><div className="detail-rating"><Star size={15} fill="currentColor"/>{Number(selected.rating).toFixed(1)} / 5</div><p>{selected.description}</p><div className="detail-bottom"><strong>₹{Number(selected.price).toLocaleString('en-IN')} <small>/ day</small></strong><button className="primary-btn" onClick={() => { dispatch(toggleWishlist(selected.id)); }}> <Heart size={14}/> Save to Wishlist</button></div></div>
        </div>
      </div>}
      <footer>© 2026 Stay Dream Haven <span>Discover your next comfortable stay.</span></footer>
    </div>
  )
}

export default App
