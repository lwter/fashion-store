export interface Product {
  id: string
  name: string
  nameEn: string
  brand: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  tags: string[]
  sizes: string[]
  colors: { name: string; hex: string }[]
  description: string
  material: string
  isNew?: boolean
  isSale?: boolean
  rating: number
  reviewCount: number
  stock: number
}

export interface CartItem {
  product: Product
  quantity: number
  selectedSize: string
  selectedColor: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'pending' | 'paid' | 'shipped' | 'delivered'
  createdAt: string
  address: string
}

export type Category = 'all' | 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'accessories'
