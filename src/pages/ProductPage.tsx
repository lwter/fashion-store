import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Heart, ShoppingBag, Star, Minus, Plus, Truck, RotateCcw, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { products } from '../data/products'
import { useCartStore, useWishlistStore } from '../store'
import ProductCard from '../components/ProductCard'
import clsx from 'clsx'

export default function ProductPage() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [added, setAdded] = useState(false)

  const { addItem } = useCartStore()
  const { toggle, has } = useWishlistStore()

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-neutral-400 mb-4">商品不存在</p>
          <Link to="/shop" className="btn-primary">返回选购</Link>
        </div>
      </div>
    )
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const wishlisted = has(product.id)

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return
    for (let i = 0; i < qty; i++) addItem(product, selectedSize, selectedColor)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-neutral-400 mb-8">
          <Link to="/" className="hover:text-neutral-700">首页</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-neutral-700">商品</Link>
          <span>/</span>
          <span className="text-neutral-700">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <div className="space-y-3">
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
              <motion.img
                key={activeImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.isNew && (
                <span className="absolute top-4 left-4 tag bg-neutral-900 text-white text-xs">NEW</span>
              )}
              {product.isSale && (
                <span className="absolute top-4 left-4 tag bg-brand-500 text-white text-xs">SALE</span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={clsx(
                      'w-20 aspect-[3/4] overflow-hidden border-2 transition-colors',
                      activeImg === i ? 'border-neutral-900' : 'border-transparent hover:border-neutral-300'
                    )}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-neutral-400 mb-2">{product.brand}</p>
              <h1 className="font-display text-3xl md:text-4xl font-semibold mb-1">{product.name}</h1>
              <p className="text-neutral-400 text-sm">{product.nameEn}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'fill-brand-500 text-brand-500' : 'text-neutral-200'} />
                ))}
              </div>
              <span className="text-sm text-neutral-600">{product.rating}</span>
              <span className="text-sm text-neutral-400">({product.reviewCount} 条评价)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-neutral-900">¥{product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-neutral-400 line-through">¥{product.originalPrice.toLocaleString()}</span>
                  <span className="text-sm text-brand-500 font-medium">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Color */}
            <div>
              <p className="text-xs tracking-widest uppercase text-neutral-500 mb-3">
                颜色 {selectedColor && <span className="text-neutral-800 normal-case tracking-normal">— {selectedColor}</span>}
              </p>
              <div className="flex gap-2">
                {product.colors.map(c => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c.name)}
                    className={clsx(
                      'w-9 h-9 rounded-full border-2 transition-all duration-150',
                      selectedColor === c.name ? 'border-neutral-900 ring-2 ring-offset-2 ring-neutral-400' : 'border-neutral-200 hover:border-neutral-400'
                    )}
                    style={{ background: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-widest uppercase text-neutral-500">尺码</p>
                <button className="text-xs text-neutral-400 underline hover:text-neutral-700">尺码指南</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={clsx(
                      'min-w-[52px] h-11 px-3 text-sm border transition-all duration-150',
                      selectedSize === size
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'border-neutral-200 text-neutral-700 hover:border-neutral-400'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4">
              <p className="text-xs tracking-widest uppercase text-neutral-500">数量</p>
              <div className="flex items-center border border-neutral-200">
                <button
                  className="w-10 h-10 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 transition-colors"
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-sm font-medium">{qty}</span>
                <button
                  className="w-10 h-10 flex items-center justify-center text-neutral-600 hover:bg-neutral-50 transition-colors"
                  onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="text-xs text-neutral-400">库存 {product.stock} 件</span>
            </div>

            {/* CTA */}
            <div className="flex gap-3 pt-2">
              <button
                className={clsx(
                  'flex-1 btn-primary py-4 gap-2 transition-all',
                  (!selectedSize || !selectedColor) && 'opacity-50 cursor-not-allowed',
                  added && '!bg-green-600'
                )}
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor}
              >
                <ShoppingBag size={18} />
                {added ? '已加入购物袋 ✓' : '加入购物袋'}
              </button>
              <button
                className={clsx(
                  'w-14 h-14 border border-neutral-200 flex items-center justify-center hover:border-neutral-400 transition-colors',
                  wishlisted && 'border-neutral-900'
                )}
                onClick={() => toggle(product.id)}
              >
                <Heart size={18} className={clsx(wishlisted && 'fill-neutral-900')} />
              </button>
            </div>

            {(!selectedSize || !selectedColor) && (
              <p className="text-xs text-neutral-400">请选择颜色和尺码</p>
            )}

            {/* Features */}
            <div className="border-t border-neutral-100 pt-6 space-y-4">
              {[
                { icon: Truck, text: '满 299 元全国包邮，预计 3-5 个工作日送达' },
                { icon: RotateCcw, text: '30天无忧退换，退换货免运费' },
                { icon: Shield, text: '官方直营，100% 正品保证' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm text-neutral-600">
                  <Icon size={16} className="text-neutral-400 shrink-0" />
                  {text}
                </div>
              ))}
            </div>

            {/* Desc */}
            <div className="border-t border-neutral-100 pt-6">
              <h3 className="text-xs tracking-widest uppercase text-neutral-500 mb-3">商品详情</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{product.description}</p>
              <p className="text-sm text-neutral-500 mt-3">材质：{product.material}</p>
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20 pt-16 border-t border-neutral-100">
            <h2 className="font-display text-2xl md:text-3xl mb-10">相关商品</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
