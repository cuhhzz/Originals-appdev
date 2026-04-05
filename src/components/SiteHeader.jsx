import { useState } from 'react'
import { userAuth } from '../auth/AuthContext'
import { useStore } from '../context/StoreContext'
import { Link } from 'react-router'
import { useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

export default function SiteHeader() {
  const { session, signOut } = userAuth()
  const { cart, clearCart } = useStore()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const handleSignOut = async () => {
    const result = await signOut()
    if (result?.success) {
      clearCart()
    }
    setIsMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-zinc-950/80 backdrop-blur-md border-b border-emerald-500/10">
      <nav className="flex items-center justify-between px-6 md:px-12 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="/images/logo.png"
            alt="ORIGINALS Printing Co. Logo"
            className="h-14 w-14"
          />
          <div className="hidden sm:flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-zinc-50">ORIGINALS</span>
            <span className="text-xl font-extrabold text-emerald-500">Printing Co.</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <Link to="/shop" className="text-zinc-400 hover:text-emerald-400 transition-colors">
            SHOP
          </Link>
          <Link to="/tracking" className="text-zinc-400 hover:text-emerald-400 transition-colors">
            TRACKING
          </Link>
          {session && (
            <Link to="/cart" className="relative text-zinc-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
              CART
              {cartItemCount > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-zinc-950">
                  {cartItemCount}
                </span>
              )}
            </Link>
          )}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {session ? (
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors border border-emerald-500/30"
            >
              <LogOut size={18} />
              <span className="text-sm font-medium">Logout</span>
            </button>
          ) : (
            <>
              <Link
                to="/signin"
                className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-emerald-400 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 rounded-lg font-semibold text-sm transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-zinc-50 hover:text-emerald-400 transition-colors"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-zinc-900 border-b border-emerald-500/10 flex flex-col"
          >
            <nav className="flex flex-col gap-1 p-4">
              <Link
                to="/shop"
                className="px-4 py-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                to="/tracking"
                className="px-4 py-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Tracking
              </Link>
              {session && (
                <>
                  <Link
                    to="/cart"
                    className="px-4 py-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors flex items-center gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Cart
                    {cartItemCount > 0 && (
                      <span className="bg-emerald-500 text-zinc-950 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                        {cartItemCount}
                      </span>
                    )}
                  </Link>
                  <hr className="my-2 border-emerald-500/10" />
                </>
              )}
              {session ? (
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-4 py-2 text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors text-left"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/signin"
                    className="px-4 py-2 text-zinc-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 rounded font-semibold transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </nav>
            <button
              className="md:hidden absolute top-4 right-4 p-2 text-zinc-50 hover:text-emerald-400"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
