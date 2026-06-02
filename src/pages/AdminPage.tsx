import { useState } from 'react'
import { BarChart3, Package, ShoppingBag, Users, TrendingUp, ArrowUp, ArrowDown, Eye } from 'lucide-react'
import { products } from '../data/products'
import clsx from 'clsx'

const stats = [
  { label: '总销售额', value: '¥128,430', change: '+12.5%', up: true, icon: TrendingUp },
  { label: '订单数', value: '847', change: '+8.2%', up: true, icon: ShoppingBag },
  { label: '商品数', value: products.length.toString(), change: '+2', up: true, icon: Package },
  { label: '活跃用户', value: '2,341', change: '-3.1%', up: false, icon: Users },
]

const mockOrders = [
  { id: 'LUM-A1B2C', product: '真丝绉缎衬衫', customer: '张**', amount: 1280, status: 'shipped', date: '2024-10-20' },
  { id: 'LUM-D3E4F', product: '双面呢大衣', customer: '李**', amount: 4980, status: 'paid', date: '2024-10-20' },
  { id: 'LUM-G5H6I', product: '不对称褶皱连衣裙', customer: '王**', amount: 2380, status: 'pending', date: '2024-10-19' },
  { id: 'LUM-J7K8L', product: '镂空针织毛衣 × 2', customer: '赵**', amount: 1960, status: 'delivered', date: '2024-10-19' },
  { id: 'LUM-M9N0O', product: '真皮菱格链条包', customer: '陈**', amount: 3680, status: 'shipped', date: '2024-10-18' },
]

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-50 text-yellow-700',
  paid: 'bg-blue-50 text-blue-700',
  shipped: 'bg-purple-50 text-purple-700',
  delivered: 'bg-green-50 text-green-700',
}
const statusLabels: Record<string, string> = {
  pending: '待支付', paid: '已支付', shipped: '已发货', delivered: '已签收',
}

export default function AdminPage() {
  const [activeNav, setActiveNav] = useState('dashboard')

  return (
    <div className="min-h-screen pt-16 md:pt-20 bg-neutral-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-52 border-r border-neutral-100 bg-white flex-col pt-8 px-4 fixed left-0 top-16 bottom-0 z-10">
        <p className="text-[10px] tracking-widest uppercase text-neutral-400 px-3 mb-3">管理后台</p>
        {[
          { key: 'dashboard', label: '数据概览', icon: BarChart3 },
          { key: 'orders', label: '订单管理', icon: ShoppingBag },
          { key: 'products', label: '商品管理', icon: Package },
          { key: 'customers', label: '用户管理', icon: Users },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveNav(key)}
            className={clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm mb-1 transition-colors',
              activeNav === key ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
            )}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </aside>

      {/* Content */}
      <main className="flex-1 md:ml-52 p-6 max-w-5xl">
        <div className="mb-8">
          <h1 className="font-display text-2xl text-neutral-900">数据概览</h1>
          <p className="text-sm text-neutral-400 mt-1">截至今日 · 2024年10月20日</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map(stat => (
            <div key={stat.label} className="bg-white rounded-xl p-5 border border-neutral-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-neutral-400 tracking-wide">{stat.label}</span>
                <stat.icon size={16} className="text-neutral-300" />
              </div>
              <p className="text-2xl font-semibold text-neutral-900">{stat.value}</p>
              <div className={clsx('flex items-center gap-1 mt-1.5 text-xs', stat.up ? 'text-green-600' : 'text-red-500')}>
                {stat.up ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
                {stat.change} 较上周
              </div>
            </div>
          ))}
        </div>

        {/* Revenue Chart (mock bar) */}
        <div className="bg-white rounded-xl p-6 border border-neutral-100 mb-6">
          <h2 className="text-sm font-medium text-neutral-700 mb-6">近 7 日销售额</h2>
          <div className="flex items-end gap-3 h-32">
            {[65, 80, 45, 90, 70, 95, 85].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-neutral-900 rounded-sm transition-all duration-500 hover:bg-brand-500"
                  style={{ height: `${h}%` }}
                />
                <span className="text-[10px] text-neutral-400">
                  {['周一', '周二', '周三', '周四', '周五', '周六', '周日'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-neutral-100 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-50">
            <h2 className="text-sm font-medium text-neutral-700">最近订单</h2>
            <button className="text-xs text-neutral-400 hover:text-neutral-700 flex items-center gap-1">
              <Eye size={12} /> 全部订单
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-[11px] tracking-widest uppercase text-neutral-400 border-b border-neutral-50">
                  <th className="px-6 py-3 text-left">订单号</th>
                  <th className="px-6 py-3 text-left">商品</th>
                  <th className="px-6 py-3 text-left">客户</th>
                  <th className="px-6 py-3 text-right">金额</th>
                  <th className="px-6 py-3 text-center">状态</th>
                  <th className="px-6 py-3 text-left">日期</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {mockOrders.map(order => (
                  <tr key={order.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4 text-xs font-mono text-neutral-500">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-neutral-800 max-w-[180px] truncate">{order.product}</td>
                    <td className="px-6 py-4 text-sm text-neutral-600">{order.customer}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-right">¥{order.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={clsx('text-xs px-2.5 py-1 rounded-full font-medium', statusColors[order.status])}>
                        {statusLabels[order.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-neutral-400">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-xl border border-neutral-100 mt-6 overflow-hidden">
          <div className="px-6 py-4 border-b border-neutral-50">
            <h2 className="text-sm font-medium text-neutral-700">商品库存</h2>
          </div>
          <div className="divide-y divide-neutral-50">
            {products.slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center gap-4 px-6 py-4 hover:bg-neutral-50 transition-colors">
                <img src={p.images[0]} alt={p.name} className="w-10 h-14 object-cover bg-neutral-100 rounded" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 truncate">{p.name}</p>
                  <p className="text-xs text-neutral-400">{p.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">¥{p.price.toLocaleString()}</p>
                  <p className={clsx('text-xs', p.stock <= 20 ? 'text-red-500' : 'text-green-600')}>
                    库存 {p.stock}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
