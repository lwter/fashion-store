import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { products, heroSlides } from '../data/products'
import clsx from 'clsx'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
}

export default function HomePage() {
  const [slide, setSlide] = useState(0)
  const newArrivals = products.filter(p => p.isNew).slice(0, 4)
  const bestsellers = products.filter(p => p.rating >= 4.7).slice(0, 4)

  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % heroSlides.length), 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      {/* Hero Carousel */}
      <section className="relative h-screen overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={heroSlides[slide].image}
              alt={heroSlides[slide].title}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-screen-xl mx-auto px-4 sm:px-6 w-full">
            <motion.div
              key={slide + '-text'}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-lg"
            >
              <p className="text-xs tracking-[0.3em] uppercase text-white/70 mb-4">
                {heroSlides[slide].subtitle}
              </p>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
                {heroSlides[slide].title}
              </h1>
              <p className="text-base text-white/80 mb-10 leading-relaxed">
                {heroSlides[slide].description}
              </p>
              <Link to="/shop" className="btn-primary inline-flex gap-2 px-8 py-4">
                {heroSlides[slide].cta}
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Slide controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
          <button
            onClick={() => setSlide(s => (s - 1 + heroSlides.length) % heroSlides.length)}
            className="p-2 text-white/70 hover:text-white transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={clsx(
                  'transition-all duration-300',
                  i === slide ? 'w-8 h-1 bg-white' : 'w-1 h-1 rounded-full bg-white/40'
                )}
              />
            ))}
          </div>
          <button
            onClick={() => setSlide(s => (s + 1) % heroSlides.length)}
            className="p-2 text-white/70 hover:text-white transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* Category Banner */}
      <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: '连衣裙', sub: 'Dresses', path: '/shop?category=dresses', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80' },
            { label: '外套', sub: 'Outerwear', path: '/shop?category=outerwear', img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&q=80' },
            { label: '配饰', sub: 'Accessories', path: '/shop?category=accessories', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80' },
          ].map((cat, i) => (
            <motion.div
              key={cat.path}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to={cat.path} className="relative block overflow-hidden group aspect-[4/5]">
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-[10px] tracking-widest uppercase text-white/70 mb-1">{cat.sub}</p>
                  <h3 className="font-display text-2xl font-semibold text-white">{cat.label}</h3>
                </div>
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight size={20} className="text-white" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 pb-20">
        <div className="flex items-end justify-between mb-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs tracking-widest uppercase text-neutral-400 mb-2">Just Landed</p>
            <h2 className="font-display text-3xl md:text-4xl">最新上架</h2>
          </motion.div>
          <Link to="/shop?category=all&tag=新品" className="btn-ghost text-xs tracking-widest uppercase gap-1">
            查看全部 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((p, i) => (
            <motion.div
              key={p.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mid Banner */}
      <section className="relative py-24 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&q=80"
          alt="banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-neutral-900/60" />
        <div className="relative z-10 max-w-screen-xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs tracking-[0.3em] uppercase text-white/60 mb-4">Limited Edition</p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
              限量发售
            </h2>
            <p className="text-base text-white/70 mb-10 max-w-md mx-auto leading-relaxed">
              每一件单品都是限量制作，错过即永不再有。
            </p>
            <Link to="/shop" className="inline-flex items-center gap-2 px-8 py-4 border border-white text-white text-sm tracking-widest uppercase hover:bg-white hover:text-neutral-900 transition-all duration-200">
              立即抢购
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-xs tracking-widest uppercase text-neutral-400 mb-2">Customer Favorites</p>
            <h2 className="font-display text-3xl md:text-4xl">热卖单品</h2>
          </motion.div>
          <Link to="/shop" className="btn-ghost text-xs tracking-widest uppercase gap-1">
            查看全部 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {bestsellers.map((p, i) => (
            <motion.div
              key={p.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-b border-neutral-100 py-12">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '🚚', title: '全国包邮', desc: '满 299 元免运费' },
              { icon: '↩️', title: '30天无忧退换', desc: '七天无理由退货' },
              { icon: '🔒', title: '安全支付', desc: '支持多种支付方式' },
              { icon: '✨', title: '正品保证', desc: '官方直营，品质保障' },
            ].map(f => (
              <div key={f.title} className="flex flex-col items-center gap-3">
                <span className="text-2xl">{f.icon}</span>
                <h4 className="text-sm font-medium text-neutral-800">{f.title}</h4>
                <p className="text-xs text-neutral-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI 导购入口 */}
      <section className="max-w-screen-xl mx-auto px-4 sm:px-6 py-16 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
          <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-xs px-4 py-2 rounded-full mb-6">
            <Sparkles size={14} />
            AI 智能导购
          </div>
          <h2 className="font-display text-3xl md:text-4xl mb-4">找不到心仪单品？</h2>
          <p className="text-neutral-500 mb-8 max-w-md mx-auto leading-relaxed">
            告诉 AI 助手你的场合、偏好和预算，它会为你量身推荐最合适的穿搭方案。
          </p>
          <button
            className="btn-primary gap-2 px-8 py-4"
            onClick={() => document.getElementById('ai-chat')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Sparkles size={16} />
            开始对话
          </button>
        </motion.div>
      </section>
    </main>
  )
}
