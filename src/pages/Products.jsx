import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getProducts } from '../services/api'
import { ShoppingCart, Star, Search, Heart, TrendingUp, Zap , Store } from 'lucide-react'
import toast from 'react-hot-toast'

const DEMO_PRODUCTS = [
  { id: 1, name: 'Nike Air Max 270', price: 8999, category: 'Footwear', brand: 'Nike', rating: 4.8, reviews: 2341, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' },
  { id: 2, name: 'Zara Linen Dress', price: 3499, category: 'Clothing', brand: 'Zara', rating: 4.6, reviews: 891, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500' },
  { id: 3, name: 'Gucci Mini Bag', price: 24999, category: 'Accessories', brand: 'Gucci', rating: 4.9, reviews: 543, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500' },
  { id: 4, name: 'Ray-Ban Aviators', price: 6499, category: 'Accessories', brand: 'Ray-Ban', rating: 4.7, reviews: 1203, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500' },
  { id: 5, name: 'Apple Watch Series 9', price: 41900, category: 'Electronics', brand: 'Apple', rating: 4.9, reviews: 5621, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { id: 6, name: 'Levi\'s 511 Slim', price: 4299, category: 'Clothing', brand: 'Levi\'s', rating: 4.5, reviews: 3421, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500' },
  { id: 7, name: 'Prada Sunglasses', price: 18999, category: 'Accessories', brand: 'Prada', rating: 4.8, reviews: 342, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500' },
  { id: 8, name: 'Adidas Ultraboost', price: 12999, category: 'Footwear', brand: 'Adidas', rating: 4.7, reviews: 1876, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500' },
  { id: 9, name: 'H&M Oversized Tee', price: 999, category: 'Clothing', brand: 'H&M', rating: 4.3, reviews: 2109, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500' },
  { id: 10, name: 'Samsung Galaxy Watch', price: 22999, category: 'Electronics', brand: 'Samsung', rating: 4.6, reviews: 987, image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500' },
  { id: 11, name: 'Coach Leather Tote', price: 15999, category: 'Accessories', brand: 'Coach', rating: 4.7, reviews: 432, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500' },
  { id: 12, name: 'New Balance 550', price: 9499, category: 'Footwear', brand: 'New Balance', rating: 4.8, reviews: 1654, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500' },
]

const CATEGORIES = ['All', 'Footwear', 'Clothing', 'Accessories', 'Electronics']

function Products() {
  const [products, setProducts] = useState(DEMO_PRODUCTS)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [wishlist, setWishlist] = useState([])
  const [addedToCart, setAddedToCart] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) navigate('/login')
  }, [])

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'All' || p.category === category
    return matchSearch && matchCategory
  })

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const addToCart = (e, product) => {
  e.preventDefault()
  e.stopPropagation()
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')
  const existing = cart.find(i => i.id === product.id)
  if (existing) existing.quantity += 1
  else cart.push({ ...product, quantity: 1 })
  localStorage.setItem('cart', JSON.stringify(cart))
  setAddedToCart(product.id)
  toast.success(`${product.name} added to cart! 🛒`)
  setTimeout(() => setAddedToCart(null), 1500)
}

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50"
    >
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 300 + 50,
                height: Math.random() * 300 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.3,
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6"
          >
            <Zap size={14} className="text-yellow-300" />
            New Arrivals Just Dropped
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-7xl font-black tracking-tight mb-4 leading-none"
          >
            Shop The
            <br />
            <span className="text-yellow-300">Latest Trends</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl opacity-80 mb-10 max-w-lg mx-auto"
          >
            Premium brands. Unbeatable prices. Delivered to your door.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-lg mx-auto relative"
          >
            <Search className="absolute left-5 top-4 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search Nike, Gucci, Apple..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-2xl text-gray-800 text-lg focus:outline-none shadow-2xl font-medium"
            />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-12 mt-12"
          >
            {[['50K+', 'Happy Customers'], ['200+', 'Premium Brands'], ['Free', 'Delivery']].map(([val, label]) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-black">{val}</div>
                <div className="text-sm opacity-70">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border-b sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3 overflow-x-auto scrollbar-hide">
          <TrendingUp size={18} className="text-pink-500 shrink-0" />
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-lg shadow-pink-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </motion.button>
          ))}
          <span className="ml-auto text-sm text-gray-400 shrink-0">{filtered.length} products</span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={category + search}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {filtered.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Wishlist */}
                    <button
                      onClick={(e) => { e.preventDefault(); toggleWishlist(product.id) }}
                      className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:scale-110 transition-transform"
                    >
                      <Heart
                        size={16}
                        className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                      />
                    </button>
                    {/* Brand Badge */}
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                      {product.brand}
                    </div>
                  </div>

                  <div className="p-4">
                    <span className="text-xs font-semibold text-purple-500 uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="font-bold text-gray-900 mt-1 mb-2 text-base leading-tight">
                      {product.name}
                    </h3>

                    <div className="flex items-center gap-1 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={12}
                            className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200 fill-gray-200'}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-400">({product.reviews.toLocaleString()})</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xl font-black text-gray-900">₹{product.price.toLocaleString()}</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => addToCart(e, product)}
                        className={`p-2.5 rounded-xl transition-all ${
                          addedToCart === product.id
                            ? 'bg-green-500 text-white'
                            : 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-md shadow-pink-200'
                        }`}
                      >
                        {addedToCart === product.id
                          ? <span className="text-xs font-bold px-1">✓</span>
                          : <ShoppingCart size={16} />
                        }
                      </motion.button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-rose-500 to-purple-600 p-2 rounded-xl">
                <Store size={20} className="text-white" />
              </div>
              <span className="text-xl font-black">ShopFlow</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium ecommerce experience with the latest trends from top brands worldwide.
            </p>
          </div>

          {[
            { title: 'Shop', links: ['New Arrivals', 'Best Sellers', 'Sale', 'Brands'] },
            { title: 'Support', links: ['Help Center', 'Returns', 'Track Order', 'Contact Us'] },
            { title: 'Company', links: ['About', 'Careers', 'Press', 'Sustainability'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-4 text-gray-300">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2026 ShopFlow. Built with ❤️ by Sowmya K</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <a key={item} href="#" className="text-gray-500 hover:text-white text-sm transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </footer>
    </motion.div>
  )
}

export default Products