import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Trash2, ShoppingBag, ArrowLeft, Plus, Minus } from 'lucide-react'
import toast from 'react-hot-toast'

function Cart() {
  const [cart, setCart] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('cart') || '[]')
    setCart(saved)
  }, [])

  const remove = (id) => {
  const updated = cart.filter(item => item.id !== id)
  setCart(updated)
  localStorage.setItem('cart', JSON.stringify(updated))
  toast.success('Item removed from cart!')
}
  const updateQty = (id, amount) => {
    const updated = cart.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + amount
        if (newQty < 1) return null
        return { ...item, quantity: newQty }
      }
      return item
    }).filter(Boolean)
    setCart(updated)
    localStorage.setItem('cart', JSON.stringify(updated))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-pink-500 mb-8 transition"
        >
          <ArrowLeft size={20} /> Continue Shopping
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Cart 🛒</h1>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <ShoppingBag size={80} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 text-xl mb-6">Your cart is empty!</p>
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition"
            >
              Start Shopping
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4"
                >
                  <img
                    src={item.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200'}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-xs text-purple-500 font-semibold">{item.brand}</p>
                    <p className="text-pink-500 font-bold text-lg">₹{item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <p className="font-bold text-gray-800">₹{(item.price * item.quantity).toLocaleString()}</p>
                    {/* Quantity Controls */}
                    <div className="flex items-center border-2 border-gray-100 rounded-xl overflow-hidden">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="px-3 py-1.5 hover:bg-gray-50 transition text-gray-600"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 py-1.5 font-semibold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="px-3 py-1.5 hover:bg-gray-50 transition text-gray-600"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => remove(item.id)}
                      className="text-red-400 hover:text-red-600 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-sm p-6 h-fit sticky top-24"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className="text-green-500 font-semibold">FREE</span>
                </div>
                <div className="border-t pt-3 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-pink-500">₹{total.toLocaleString()}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition"
              >
                Proceed to Checkout 🎉
              </motion.button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart