import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getProduct } from '../services/api'
import { ShoppingCart, Star, ArrowLeft, Heart } from 'lucide-react'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const demoProduct = {
    id, name: 'Trendy Sneakers', price: 2499, category: 'Footwear',
    description: 'Premium quality sneakers with superior comfort and style. Perfect for everyday wear.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'
  }

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProduct(id)
        setProduct(res.data)
      } catch {
        setProduct(demoProduct)
      }
    }
    fetchProduct()
  }, [id])

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      cart.push({ ...product, quantity })
    }
    localStorage.setItem('cart', JSON.stringify(cart))
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center text-gray-400 text-xl">
      Loading...
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-pink-500 mb-8 transition"
        >
          <ArrowLeft size={20} /> Back to products
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <img
              src={product.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'}
              alt={product.name}
              className="w-full h-full object-cover min-h-80"
            />
            <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:text-red-500 transition">
              <Heart size={20} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 flex flex-col justify-center"
          >
            <span className="text-sm font-semibold text-purple-500 bg-purple-50 px-3 py-1 rounded-full w-fit mb-4">
              {product.category || 'Fashion'}
            </span>
            <h1 className="text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>

            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
              ))}
              <span className="text-gray-400 ml-2">(128 reviews)</span>
            </div>

            <p className="text-gray-500 mb-6">{product.description || 'Premium quality product.'}</p>

            <div className="text-4xl font-bold text-pink-500 mb-6">₹{product.price}</div>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-gray-600 font-medium">Quantity:</span>
              <div className="flex items-center border-2 border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-2 text-xl hover:bg-gray-50 transition"
                >-</button>
                <span className="px-4 py-2 font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-4 py-2 text-xl hover:bg-gray-50 transition"
                >+</button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={addToCart}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition"
            >
              <ShoppingCart size={20} />
              {added ? 'Added to Cart! ✅' : 'Add to Cart'}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail