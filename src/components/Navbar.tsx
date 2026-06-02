import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react'
import { useCartStore } from '../store'
import clsx from 'clsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const { itemCount, toggleCart } = useCartStore()
  const count = itemCount()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  const isHome = location.pathname === '/'

  const navLinks = [
    { label: '新品', path: '/shop?category=all&tag=新品' },
    { label: '上装', path: '/shop?category=tops' },
    { label: '下装', path: '/shop?category=bottoms' },
    { label: '连衣裙', path: '/shop?category=dresses' },
    { label: '外套', path: '/shop?category=outerwear' },
    { label: '配饰', path: '/shop?category=accessories' },
    { label: '特卖', path: '/shop?category=all&tag=折扣' },
  ]

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled || !isHome
            ? 'bg-white shadow-sm border-b border-neutral-100'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu toggle */}
            <button
              className={clsx(
                'md:hidden p-2 -ml-2',
                scrolled || !isHome ? 'text-neutral-800' : 'text-white'
              )}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className={clsx(
                'font-display font-bold text-xl md:text-2xl tracking-[0.15em] uppercase',
                scrolled || !isHome ? 'text-neutral-900' : 'text-white'
              )}
            >
              LUMIÈRE
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={clsx(
                    'text-xs font-medium tracking-widest uppercase transition-colors duration-150 hover:opacity-60',
                    scrolled || !isHome ? 'text-neutral-700' : 'text-white'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button
                className={clsx(
                  'transition-opacity hover:opacity-60',
                  scrolled || !isHome ? 'text-neutral-800' : 'text-white'
                )}
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search size={20} />
              </button>
              <Link
                to="/wishlist"
                className={clsx(
                  'transition-opacity hover:opacity-60',
                  scrolled || !isHome ? 'text-neutral-800' : 'text-white'
                )}
              >
                <Heart size={20} />
              </Link>
              <button
                className={clsx(
                  'relative transition-opacity hover:opacity-60',
                  scrolled || !isHome ? 'text-neutral-800' : 'text-white'
                )}
                onClick={toggleCart}
              >
                <ShoppingBag size={20} />
                {count > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-neutral-900 text-white text-[10px] rounded-full flex items-center justify-center font-medium">
                    {count}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className={clsx(
            'overflow-hidden transition-all duration-300 bg-white border-t border-neutral-100',
            searchOpen ? 'max-h-16' : 'max-h-0'
          )}
        >
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                placeholder="搜索商品…"
                className="w-full pl-9 pr-4 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-full outline-none focus:border-neutral-400 transition-colors"
                autoFocus={searchOpen}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={clsx(
          'fixed inset-0 z-40 bg-white transition-transform duration-300 md:hidden flex flex-col',
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-neutral-100">
          <span className="font-display font-bold text-xl tracking-[0.15em] uppercase">LUMIÈRE</span>
          <button onClick={() => setMenuOpen(false)}><X size={22} /></button>
        </div>
        <nav className="flex flex-col p-6 gap-6">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium tracking-widest uppercase text-neutral-700 hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
