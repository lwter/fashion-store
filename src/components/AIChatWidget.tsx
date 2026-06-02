import { useState, useRef, useEffect } from 'react'
import { X, Send, Sparkles, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { Product } from '../types'
import clsx from 'clsx'

interface Message {
  role: 'user' | 'assistant'
  content: string
  products?: Product[]
}

const suggestions = [
  '推荐一套适合工作面试的穿搭',
  '我想要一件秋冬外套，预算 5000',
  '有什么适合约会的连衣裙？',
  '帮我找一套全身黑色的造型',
]

// Mock AI 导购逻辑
function mockAIResponse(input: string): { content: string; products: Product[] } {
  const lower = input.toLowerCase()

  if (lower.includes('外套') || lower.includes('大衣')) {
    const recs = products.filter(p => p.category === 'outerwear')
    return {
      content: `为您推荐 ${recs.length} 款外套，都是当季热门单品。双面呢大衣经典百搭，羽绒夹克则更轻便时尚。请问您更偏向哪种风格？`,
      products: recs,
    }
  }
  if (lower.includes('连衣裙') || lower.includes('裙')) {
    const recs = products.filter(p => p.category === 'dresses')
    return {
      content: '为您精选了几款连衣裙。不对称褶皱连衣裙特别适合正式场合，雾霾蓝色温柔大气。',
      products: recs,
    }
  }
  if (lower.includes('约会') || lower.includes('浪漫')) {
    const recs = products.filter(p => ['dresses', 'tops'].includes(p.category)).slice(0, 3)
    return {
      content: '约会时推荐选择柔软飘逸的面料和温柔的色调。这几款单品颜色温柔，剪裁优雅，会给对方留下深刻印象 ✨',
      products: recs,
    }
  }
  if (lower.includes('工作') || lower.includes('上班') || lower.includes('面试')) {
    const recs = products.filter(p => ['bottoms', 'tops', 'outerwear'].includes(p.category)).slice(0, 3)
    return {
      content: '职场穿搭建议以简洁利落为主。高腰阔腿裤 + 真丝衬衫是经典组合，搭配一件双面呢大衣，专业又不失品位。',
      products: recs,
    }
  }
  if (lower.includes('预算') || lower.includes('价格') || lower.includes('便宜')) {
    const match = input.match(/(\d+)/)
    const budget = match ? parseInt(match[1]) : 2000
    const recs = products.filter(p => p.price <= budget).sort((a, b) => b.rating - a.rating).slice(0, 4)
    return {
      content: `为您筛选出预算 ¥${budget} 以内的高分单品。以下都是高品质之选，性价比很高：`,
      products: recs,
    }
  }
  if (lower.includes('新品') || lower.includes('最新')) {
    const recs = products.filter(p => p.isNew)
    return {
      content: '以下是最新上架的单品，还有您喜欢的周华健听着逛 🎵 先来看看本季新品：',
      products: recs,
    }
  }
  if (lower.includes('打折') || lower.includes('特价') || lower.includes('折扣')) {
    const recs = products.filter(p => p.isSale)
    return {
      content: '当前特价商品如下，折扣力度很大，都是品质好货 👇',
      products: recs,
    }
  }

  return {
    content: '您好！我是 LUMIÈRE 的 AI 导购助手。请告诉我您的穿搭需求，例如场合、偏好风格或预算，我会为您量身推荐 ✨',
    products: [],
  }
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '您好！我是 LUMIÈRE AI 导购助手 ✨\n\n请告诉我您想要什么风格的穿搭，我来帮您搭配！',
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = async (text?: string) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')

    setMessages(m => [...m, { role: 'user', content: msg }])
    setTyping(true)

    await new Promise(r => setTimeout(r, 900 + Math.random() * 600))

    const { content, products: recs } = mockAIResponse(msg)
    setMessages(m => [...m, { role: 'assistant', content, products: recs }])
    setTyping(false)
  }

  return (
    <>
      {/* Float Button */}
      <button
        id="ai-chat"
        onClick={() => setOpen(true)}
        className={clsx(
          'fixed bottom-6 right-6 z-40 w-14 h-14 bg-neutral-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-neutral-700 transition-all duration-200 hover:scale-110',
          open && 'hidden'
        )}
      >
        <Sparkles size={22} />
      </button>

      {/* Chat Window */}
      <div
        className={clsx(
          'fixed bottom-6 right-6 z-40 w-96 max-h-[600px] bg-white shadow-2xl rounded-2xl flex flex-col transition-all duration-300 origin-bottom-right',
          open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-90 pointer-events-none'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-neutral-900 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-brand-300" />
            <span className="font-medium text-white text-sm">AI 导购助手</span>
          </div>
          <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
          {messages.map((m, i) => (
            <div key={i} className={clsx('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div
                className={clsx(
                  'max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  m.role === 'user'
                    ? 'bg-neutral-900 text-white rounded-br-sm'
                    : 'bg-neutral-50 text-neutral-800 rounded-bl-sm'
                )}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
                {m.products && m.products.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {m.products.slice(0, 3).map(p => (
                      <Link
                        key={p.id}
                        to={`/product/${p.id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 p-2 bg-white rounded-xl border border-neutral-100 hover:border-neutral-300 transition-colors"
                      >
                        <img src={p.images[0]} alt={p.name} className="w-12 h-14 object-cover rounded-lg bg-neutral-100" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-neutral-800 truncate">{p.name}</p>
                          <p className="text-xs text-neutral-400 truncate">{p.nameEn}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <span className="text-xs font-semibold text-neutral-900">¥{p.price.toLocaleString()}</span>
                            {p.isNew && <span className="text-[10px] bg-neutral-900 text-white px-1.5 py-0.5 rounded">NEW</span>}
                          </div>
                        </div>
                        <ShoppingBag size={14} className="text-neutral-400 shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="bg-neutral-50 rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map(s => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 bg-neutral-50 border border-neutral-100 text-neutral-600 rounded-full hover:border-neutral-300 hover:text-neutral-800 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="px-4 pb-4 pt-2">
          <div className="flex items-center gap-2 border border-neutral-200 rounded-xl px-4 py-2.5 focus-within:border-neutral-400 transition-colors">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="描述您的穿搭需求…"
              className="flex-1 text-sm outline-none bg-transparent text-neutral-800 placeholder-neutral-400"
            />
            <button
              onClick={() => send()}
              disabled={!input.trim()}
              className="text-neutral-400 hover:text-neutral-900 transition-colors disabled:opacity-30"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
