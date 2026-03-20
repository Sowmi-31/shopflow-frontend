import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Star, ArrowLeft, Heart } from 'lucide-react'

const DEMO_PRODUCTS = [
  { id: 1, name: 'Nike Air Max 270', price: 8999, category: 'Footwear', brand: 'Nike', rating: 4.8, reviews: 2341, description: 'Experience ultimate comfort with Nike Air Max 270. Featuring the largest heel Air unit yet for all-day comfort.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
  { id: 2, name: 'Zara Linen Dress', price: 3499, category: 'Clothing', brand: 'Zara', rating: 4.6, reviews: 891, description: 'Elegant linen dress perfect for summer. Breathable fabric with a relaxed fit for effortless style.', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600' },
  { id: 3, name: 'Gucci Mini Bag', price: 24999, category: 'Accessories', brand: 'Gucci', rating: 4.9, reviews: 543, description: 'Iconic Gucci mini bag crafted from premium leather. A timeless accessory that elevates any outfit.', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600' },
  { id: 4, name: 'Ray-Ban Aviators', price: 6499, category: 'Accessories', brand: 'Ray-Ban', rating: 4.7, reviews: 1203, description: 'Classic Ray-Ban Aviator sunglasses with UV400 protection. Timeless style that never goes out of fashion.', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600' },
  { id: 5, name: 'Apple Watch Series 9', price: 41900, category: 'Electronics', brand: 'Apple', rating: 4.9, reviews: 5621, description: 'The most advanced Apple Watch yet. Track your health, stay connected and express your personal style.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },
  { id: 6, name: "Levi's 511 Slim", price: 4299, category: 'Clothing', brand: "Levi's", rating: 4.5, reviews: 3421, description: "Levi's 511 Slim fit jeans. The perfect balance of comfort and style for everyday wear.", image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600' },
  { id: 7, name: 'Prada Sunglasses', price: 18999, category: 'Accessories', brand: 'Prada', rating: 4.8, reviews: 342, description: 'Luxury Prada sunglasses with premium acetate frames. Make a bold statement wherever you go.', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600' },
  { id: 8, name: 'Adidas Ultraboost', price: 12999, category: 'Footwear', brand: 'Adidas', rating: 4.7, reviews: 1876, description: 'Adidas Ultraboost with responsive Boost cushioning. Energy-returning comfort for every stride.', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600' },
  { id: 9, name: 'H&M Oversized Tee', price: 999, category: 'Clothing', brand: 'H&M', rating: 4.3, reviews: 2109, description: 'Relaxed oversized t-shirt in soft cotton jersey. A wardrobe essential for effortless casual style.', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600' },
  { id: 10, name: 'Samsung Galaxy Watch', price: 22999, category: 'Electronics', brand: 'Samsung', rating: 4.6, reviews: 987, description: 'Samsung Galaxy Watch with advanced health monitoring. Stay on top of your fitness goals in style.', image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600' },
  { id: 11, name: 'Coach Leather Tote', price: 15999, category: 'Accessories', brand: 'Coach', rating: 4.7, reviews: 432, description: 'Spacious Coach leather tote bag. Premium craftsmanship meets everyday practicality.', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600' },
  { id: 12, name: 'New Balance 550', price: 9499, category: 'Footwear', brand: 'New Balance', rating: 4.8, reviews: 1654, description: 'Retro-inspired New Balance 550 sneakers. Classic basketball style reimagined for modern streetwear.', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600' },
]

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [wishlisted, setWishlisted] = useState(false)

  const product = DEMO_PRODUCTS.find(p => p.id === parseInt(id)) || DEMO_PRODUCTS[0]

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

  const relatedProducts = DEMO_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gray-50"
    >
      <div className="max-w-6xl mx-auto px-6 py-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-pink-500 mb-8 transition font-medium"
        >
          <ArrowLeft size={20} /> Back to products
        </button>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative bg-gray-50"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover min-h-96"
            />
            <button
              onClick={() => setWishlisted(!wishlisted)}
              className="absolute top-4 right-4 bg-white p-2.5 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <Heart size={20} className={wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
            </button>
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white text-sm font-bold px-3 py-1.5 rounded-full">
              {product.brand}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 md:p-10 flex flex-col justify-center"
          >
            <span className="text-sm font-bold text-purple-500 bg-purple-50 px-3 py-1 rounded-full w-fit mb-4 uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-4xl font-black text-gray-900 mb-3 leading-tight">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200'} />
                ))}
              </div>
              <span className="text-gray-500 text-sm font-medium">{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <p className="text-gray-500 mb-6 leading-relaxed">{product.description}</p>

            <div className="text-4xl font-black text-gray-900 mb-2">
              ₹{product.price.toLocaleString()}
            </div>
            <p className="text-green-500 text-sm font-semibold mb-8">✓ Free delivery • In stock</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-gray-700 font-semibold">Quantity:</span>
              <div className="flex items-center border-2 border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-2.5 text-xl hover:bg-gray-50 transition font-bold text-gray-600"
                >-</button>
                <span className="px-5 py-2.5 font-bold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-4 py-2.5 text-xl hover:bg-gray-50 transition font-bold text-gray-600"
                >+</button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={addToCart}
              className={`flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-lg transition-all ${
                added
                  ? 'bg-green-500 text-white'
                  : 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-xl shadow-pink-200'
              }`}
            >
              <ShoppingCart size={22} />
              {added ? '✓ Added to Cart!' : 'Add to Cart'}
            </motion.button>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-black text-gray-900 mb-8">You might also like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <motion.div
                  key={p.id}
                  whileHover={{ y: -4 }}
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
                  <div className="p-3">
                    <p className="font-bold text-gray-900 text-sm">{p.name}</p>
                    <p className="text-pink-500 font-black">₹{p.price.toLocaleString()}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default ProductDetail