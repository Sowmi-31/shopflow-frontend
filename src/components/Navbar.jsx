import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ShoppingCart, LogOut, Store } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const token = localStorage.getItem('token')
  const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem('cart') || '[]'))
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCartItems(JSON.parse(localStorage.getItem('cart') || '[]'))
    }, 500)
    return () => clearInterval(interval)
  }, [])

  const logout = () => {
    localStorage.removeItem('token')
    toast.success('Logged out successfully!')
    setTimeout(() => navigate('/login'), 500)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-black/5'
            : 'bg-white/60 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 15 }}
              className="bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-pink-200"
            >
              <Store className="text-white" size={22} />
            </motion.div>
            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              ShopFlow
            </span>
          </Link>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-8">
            {[['/', 'SHOP'], ['/cart', 'CART'], ['/profile', 'PROFILE']].map(([path, label]) => (
              <Link
                key={path}
                to={path}
                className={`text-sm font-semibold tracking-wide transition-colors ${
                  location.pathname === path
                    ? 'text-pink-500'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {token ? (
              <>
                {/* Profile Avatar */}
                <Link to="/profile">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 bg-gradient-to-br from-rose-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-md cursor-pointer"
                  >
                    S
                  </motion.div>
                </Link>

                {/* Cart */}
                <Link to="/cart">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative bg-gray-100 hover:bg-pink-50 p-2.5 rounded-xl transition-colors"
                  >
                    <ShoppingCart size={20} className="text-gray-700" />
                    {cartItems.length > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                      >
                        {cartItems.length}
                      </motion.span>
                    )}
                  </motion.div>
                </Link>

                {/* Logout */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={logout}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-500 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:block">Logout</span>
                </motion.button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-gray-600 hover:text-gray-900 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                  >
                    Login
                  </motion.button>
                </Link>
                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-pink-200 hover:shadow-pink-300 transition-shadow"
                  >
                    Join Free
                  </motion.button>
                </Link>
              </>
            )}
          </div>
        </div>
      </motion.nav>
      <div className="h-16" />
    </>
  )
}

export default Navbar