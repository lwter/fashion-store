import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CreditCard, Lock, CheckCircle } from 'lucide-react'
import { useCartStore } from '../store'

type Step = 'info' | 'payment' | 'done'

export default function CheckoutPage() {
  const [step, setStep] = useState<Step>('info')
  const [loading, setLoading] = useState(false)
  const { items, total, clearCart } = useCartStore()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '', phone: '', address: '', city: '', zip: '',
    cardNumber: '', cardExpiry: '', cardCvc: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handlePayment = async () => {
    setLoading(true)
    // Mock payment delay
    await new Promise(r => setTimeout(r, 2000))
    clearCart()
    setStep('done')
    setLoading(false)
  }

  if (step === 'done') {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center max-w-sm mx-auto px-4">
          <CheckCircle size={64} className="text-green-500 mx-auto mb-6" strokeWidth={1.5} />
          <h1 className="font-display text-3xl mb-3">订单确认</h1>
          <p className="text-neutral-500 mb-8 leading-relaxed">
            感谢您的购买！我们已收到您的订单，将在 1-2 个工作日内安排发货。
          </p>
          <p className="text-xs text-neutral-400 mb-8">订单号：LUM-{Date.now().toString(36).toUpperCase()}</p>
          <button onClick={() => navigate('/')} className="btn-primary w-full">
            继续购物
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 bg-neutral-50">
      <div className="max-w-screen-lg mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center gap-4 mb-10">
          <button onClick={() => step === 'payment' ? setStep('info') : navigate(-1)} className="p-2 hover:bg-white rounded-full transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-display text-2xl">结账</h1>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-10">
          {(['info', 'payment'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${step === s || (s === 'info' && step === 'payment') ? 'bg-neutral-900 text-white' : 'bg-neutral-200 text-neutral-400'}`}>
                {i + 1}
              </div>
              <span className={`text-sm ${step === s ? 'text-neutral-900 font-medium' : 'text-neutral-400'}`}>
                {s === 'info' ? '配送信息' : '支付'}
              </span>
              {i < 1 && <div className="w-8 h-px bg-neutral-200" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {step === 'info' ? (
              <div className="bg-white p-6 space-y-4">
                <h2 className="font-medium text-neutral-800 mb-4">配送信息</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-neutral-500 mb-1 block">姓名</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="张三" className="input-field w-full" />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 mb-1 block">手机号</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="138 0000 0000" className="input-field w-full" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-neutral-500 mb-1 block">详细地址</label>
                  <input name="address" value={form.address} onChange={handleChange} placeholder="街道、门牌号" className="input-field w-full" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-neutral-500 mb-1 block">城市</label>
                    <input name="city" value={form.city} onChange={handleChange} placeholder="上海市" className="input-field w-full" />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 mb-1 block">邮编</label>
                    <input name="zip" value={form.zip} onChange={handleChange} placeholder="200000" className="input-field w-full" />
                  </div>
                </div>
                <button
                  className="btn-primary w-full mt-2"
                  onClick={() => setStep('payment')}
                  disabled={!form.name || !form.phone || !form.address}
                >
                  继续支付
                </button>
              </div>
            ) : (
              <div className="bg-white p-6 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Lock size={14} className="text-neutral-400" />
                  <h2 className="font-medium text-neutral-800">安全支付</h2>
                  <span className="text-xs text-neutral-400">(Mock — 不会扣款)</span>
                </div>
                <div>
                  <label className="text-xs text-neutral-500 mb-1 block">卡号</label>
                  <div className="relative">
                    <CreditCard size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                    <input name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="4242 4242 4242 4242" className="input-field w-full pl-10" maxLength={19} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-neutral-500 mb-1 block">有效期</label>
                    <input name="cardExpiry" value={form.cardExpiry} onChange={handleChange} placeholder="MM / YY" className="input-field w-full" maxLength={7} />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-500 mb-1 block">CVC</label>
                    <input name="cardCvc" value={form.cardCvc} onChange={handleChange} placeholder="123" className="input-field w-full" maxLength={3} />
                  </div>
                </div>
                <button
                  className="btn-primary w-full mt-2 gap-2"
                  onClick={handlePayment}
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10" strokeWidth="2" opacity="0.3" /><path d="M12 2a10 10 0 0 1 10 10" strokeWidth="2" /></svg>
                      处理中…
                    </span>
                  ) : (
                    <>
                      <Lock size={16} />
                      确认支付 ¥{total().toLocaleString()}
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-white p-6 h-fit">
            <h2 className="font-medium mb-4 text-sm tracking-widest uppercase">订单摘要</h2>
            <ul className="space-y-4 mb-6">
              {items.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <div className="relative">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-20 object-cover bg-neutral-50" />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-neutral-700 text-white text-[10px] rounded-full flex items-center justify-center">{item.quantity}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-xs text-neutral-400">{item.selectedSize} · {item.selectedColor}</p>
                    <p className="text-sm font-semibold mt-1">¥{(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-neutral-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-500">小计</span>
                <span>¥{total().toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-500">运费</span>
                <span className="text-green-600">免运费</span>
              </div>
              <div className="flex justify-between font-semibold text-base border-t border-neutral-100 pt-3 mt-3">
                <span>合计</span>
                <span>¥{total().toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
