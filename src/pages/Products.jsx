import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getProducts } from '../services/api'
import { ShoppingCart, Star, Search } from 'lucide-react'

function Products() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) navigate('/login')
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await getProducts()
      setProducts(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const filtered = products.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  )

  const demoProducts = [
    { id: 1, name: 'Trendy Sneakers', price: 2499, category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
    { id: 2, name: 'Summer Dress', price: 1299, category: 'Clothing', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400' },
    { id: 3, name: 'Leather Bag', price: 3499, category: 'Accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400' },
    { id: 4, name: 'Sunglasses', price: 899, category: 'Accessories', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' },
    { id: 5, name: 'Watch', price: 4999, category: 'Accessories', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
    { id: 6, name: 'Denim Jacket', price: 2199, category: 'Clothing', image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400' },
  ]

  const displayProducts = filtered.length > 0 ? filtered : demoProducts

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white py-16 px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-4"
        >
          Shop The Latest Trends 🛍️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl opacity-90 mb-8"
        >
          Discover amazing products at unbeatable prices
        </motion.p>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-md mx-auto relative"
        >
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-full text-gray-800 focus:outline-none shadow-lg"
          />
        </motion.div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">
          {search ? `Results for "${search}"` : 'Featured Products'}
        </h2>

        {loading ? (
          <div className="text-center py-20 text-gray-400 text-xl">Loading products...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer group"
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'}
                      alt={product.name}
                      className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white rounded-full px-2 py-1 text-xs font-semibold text-purple-600 shadow">
                      {product.category || 'New'}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 text-lg">{product.name}</h3>
                    <div className="flex items-center gap-1 my-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                      ))}
                      <span className="text-xs text-gray-400 ml-1">(4.5)</span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xl font-bold text-pink-500">₹{product.price}</span>
                      <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-2 rounded-full hover:opacity-90 transition">
                        <ShoppingCart size={16} />
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Products