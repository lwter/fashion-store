import { Instagram, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-display text-white text-xl tracking-[0.15em] uppercase mb-4">LUMIÈRE</h3>
            <p className="text-sm leading-relaxed mb-6">
              以光之名，探索时尚与优雅的极致表达。每一件作品都是对美的沉思。
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="hover:text-white transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase mb-4">购物</h4>
            <ul className="space-y-3 text-sm">
              {['新品上市', '热卖单品', '当季折扣', '限量发售'].map(i => (
                <li key={i}><a href="#" className="hover:text-white transition-colors">{i}</a></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase mb-4">帮助</h4>
            <ul className="space-y-3 text-sm">
              {['尺码指南', '配送说明', '退换货政策', '联系客服'].map(i => (
                <li key={i}><a href="#" className="hover:text-white transition-colors">{i}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-xs tracking-widest uppercase mb-4">订阅新品</h4>
            <p className="text-sm mb-4">第一时间获取新品发布与专属优惠。</p>
            <div className="flex">
              <input
                type="email"
                placeholder="您的邮箱"
                className="flex-1 px-4 py-2.5 bg-neutral-800 text-white text-sm placeholder-neutral-500 outline-none border border-neutral-700 focus:border-neutral-500 transition-colors"
              />
              <button className="px-4 py-2.5 bg-white text-neutral-900 text-sm font-medium hover:bg-neutral-100 transition-colors whitespace-nowrap">
                订阅
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2024 LUMIÈRE. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">隐私政策</a>
            <a href="#" className="hover:text-white transition-colors">服务条款</a>
            <a href="#" className="hover:text-white transition-colors">Cookie 设置</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
