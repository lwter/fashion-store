import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWishlistStore } from '../store'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function WishlistPage() {
  const { ids } = useWishlistStore()
  const wishlistItems = products.filter(p => ids.includes(p.id))

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="font-display text-4xl mb-2">我的收藏</h1>
        <p className="text-neutral-400 text-sm mb-10">{wishlistItems.length} 件商品</p>

        {wishlistItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-neutral-400 gap-4">
            <Heart size={56} strokeWidth={1} />
            <p>收藏夹还是空的</p>
            <Link to="/shop" className="btn-primary mt-2">去选购</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {wishlistItems.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}
