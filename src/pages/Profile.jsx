import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { User, Mail, ShoppingBag, Heart, Settings, LogOut, Edit3 } from 'lucide-react'
import toast from 'react-hot-toast'

function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState({ name: 'Sowmya K', email: 'sowmyakumar@gmail.com' })
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user.name })
  const cart = JSON.parse(localStorage.getItem('cart') || '[]')

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) navigate('/login')
  }, [])

  const handleSave = () => {
    setUser({ ...user, name: form.name })
    setEditing(false)
    toast.success('Profile updated successfully!')
  }

  const logout = () => {
    localStorage.removeItem('token')
    toast.success('Logged out successfully!')
    setTimeout(() => navigate('/login'), 1000)
  }

  const stats = [
    { label: 'Orders', value: '12', icon: ShoppingBag, color: 'text-purple-500 bg-purple-50' },
    { label: 'Wishlist', value: '8', icon: Heart, color: 'text-red-500 bg-red-50' },
    { label: 'Cart Items', value: cart.length.toString(), icon: ShoppingBag, color: 'text-pink-500 bg-pink-50' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="min-h-screen bg-gray-50 py-10 px-4"
    >
      <div className="max-w-3xl mx-auto space-y-6">

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          {/* Banner */}
          <div className="h-32 bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 relative">
            <div className="absolute inset-0 opacity-20">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="absolute rounded-full bg-white"
                  style={{
                    width: Math.random() * 100 + 20,
                    height: Math.random() * 100 + 20,
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    opacity: 0.3,
                    transform: 'translate(-50%, -50%)'
                  }}
                />
              ))}
            </div>
          </div>

          <div className="px-8 pb-8">
            {/* Avatar */}
            <div className="flex justify-between items-end -mt-12 mb-6">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-rose-500 to-purple-600 flex items-center justify-center shadow-xl border-4 border-white">
                <span className="text-white text-3xl font-black">
                  {user.name.charAt(0)}
                </span>
              </div>
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl text-sm font-semibold transition"
              >
                <Edit3 size={14} />
                Edit Profile
              </button>
            </div>

            {editing ? (
              <div className="flex gap-3 mb-4">
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="flex-1 border-2 border-pink-200 rounded-xl px-4 py-2 focus:outline-none focus:border-pink-400"
                />
                <button
                  onClick={handleSave}
                  className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-5 py-2 rounded-xl font-semibold"
                >
                  Save
                </button>
              </div>
            ) : (
              <h1 className="text-2xl font-black text-gray-900 mb-1">{user.name}</h1>
            )}

            <div className="flex items-center gap-2 text-gray-500">
              <Mail size={16} />
              <span className="text-sm">{user.email}</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl shadow-sm p-6 text-center"
            >
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                <stat.icon size={22} />
              </div>
              <div className="text-3xl font-black text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Menu */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          {[
            { icon: ShoppingBag, label: 'My Orders', sub: 'Track your orders', action: () => toast('Coming soon! 🚀') },
            { icon: Heart, label: 'Wishlist', sub: 'Your saved items', action: () => toast('Coming soon! 🚀') },
            { icon: Settings, label: 'Settings', sub: 'App preferences', action: () => toast('Coming soon! 🚀') },
          ].map((item, index) => (
            <motion.button
              key={item.label}
              whileHover={{ x: 4 }}
              onClick={item.action}
              className={`w-full flex items-center gap-4 px-6 py-5 hover:bg-gray-50 transition ${
                index !== 2 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                <item.icon size={18} className="text-gray-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-semibold text-gray-900">{item.label}</p>
                <p className="text-xs text-gray-400">{item.sub}</p>
              </div>
              <span className="text-gray-300">›</span>
            </motion.button>
          ))}
        </div>

        {/* Logout */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-500 py-4 rounded-2xl font-bold transition"
        >
          <LogOut size={20} />
          Logout
        </motion.button>

      </div>
    </motion.div>
  )
}

export default Profile