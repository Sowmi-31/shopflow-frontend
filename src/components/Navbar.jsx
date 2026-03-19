import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart, LogOut, Store } from 'lucide-react'

function Navbar() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Store className="text-pink-500" size={28} />
          <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            ShopFlow
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {token ? (
            <>
              <Link to="/cart" className="flex items-center gap-1 text-gray-600 hover:text-pink-500 transition">
                <ShoppingCart size={22} />
                <span className="font-medium">Cart</span>
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition"
              >
                <LogOut size={22} />
                <span className="font-medium">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-pink-500 font-medium transition">
                Login
              </Link>
              <Link to="/register" className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full font-medium hover:opacity-90 transition">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar