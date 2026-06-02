import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product } from '../types'

interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, size: string, color: string) => void
  removeItem: (productId: string, size: string, color: string) => void
  updateQuantity: (productId: string, size: string, color: string, qty: number) => void
  clearCart: () => void
  toggleCart: () => void
  total: () => number
  itemCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product, size, color) => {
        set(state => {
          const existing = state.items.find(
            i => i.product.id === product.id && i.selectedSize === size && i.selectedColor === color
          )
          if (existing) {
            return {
              items: state.items.map(i =>
                i.product.id === product.id && i.selectedSize === size && i.selectedColor === color
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            }
          }
          return {
            items: [...state.items, { product, quantity: 1, selectedSize: size, selectedColor: color }],
          }
        })
      },
      removeItem: (productId, size, color) => {
        set(state => ({
          items: state.items.filter(
            i => !(i.product.id === productId && i.selectedSize === size && i.selectedColor === color)
          ),
        }))
      },
      updateQuantity: (productId, size, color, qty) => {
        if (qty <= 0) {
          get().removeItem(productId, size, color)
          return
        }
        set(state => ({
          items: state.items.map(i =>
            i.product.id === productId && i.selectedSize === size && i.selectedColor === color
              ? { ...i, quantity: qty }
              : i
          ),
        }))
      },
      clearCart: () => set({ items: [] }),
      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),
      total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
      itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'lumiere-cart' }
  )
)

interface WishlistState {
  ids: string[]
  toggle: (id: string) => void
  has: (id: string) => boolean
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        set(state => ({
          ids: state.ids.includes(id) ? state.ids.filter(i => i !== id) : [...state.ids, id],
        }))
      },
      has: (id) => get().ids.includes(id),
    }),
    { name: 'lumiere-wishlist' }
  )
)
