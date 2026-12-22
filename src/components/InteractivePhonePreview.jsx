import React, { useRef, useState } from 'react'
import {
  Bell,
  FileText,
  Home,
  Mic,
  Minus,
  Package,
  Plus,
  Users,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const initialBills = [
  {
    id: '#108',
    party: { en: 'Walk-in Customer', hi: 'काउंटर ग्राहक' },
    mode: { en: 'Cash · Paid', hi: 'नकद · पेड' },
    status: 'paid',
    amount: 1240,
    time: '9:38 AM',
  },
  {
    id: '#107',
    party: { en: 'Ramesh Traders', hi: 'रमेश ट्रेडर्स' },
    mode: { en: 'Udhaar · Pending', hi: 'उधार · बाकी' },
    status: 'unpaid',
    amount: 3500,
    time: '9:14 AM',
  },
  {
    id: '#106',
    party: { en: 'Anjali Verma', hi: 'अंजली वर्मा' },
    mode: { en: 'UPI · Paid', hi: 'UPI · पेड' },
    status: 'paid',
    amount: 860,
    time: '8:52 AM',
  },
  {
    id: '#105',
    party: { en: 'Shree Ganesh Mart', hi: 'श्री गणेश मार्ट' },
    mode: { en: 'Cash · Paid', hi: 'नकद · पेड' },
    status: 'paid',
    amount: 2150,
    time: '8:20 AM',
  },
  {
    id: '#104',
    party: { en: 'Mohan Dairy', hi: 'मोहन डेयरी' },
    mode: { en: 'Udhaar · Pending', hi: 'उधार · बाकी' },
    status: 'unpaid',
    amount: 1420,
    time: 'Yesterday',
  },
]

const initialParties = [
  {
    id: 'ramesh',
    name: { en: 'Ramesh Traders', hi: 'रमेश ट्रेडर्स' },
    note: { en: 'Due since 3 days', hi: '3 दिन से बाकी' },
    amount: 3500,
    type: 'get',
  },
  {
    id: 'sharma',
    name: { en: 'Sharma Medical', hi: 'शर्मा मेडिकल' },
    note: { en: 'Due today', hi: 'आज देय' },
    amount: 2100,
    type: 'get',
  },
  {
    id: 'mohan',
    name: { en: 'Mohan Dairy', hi: 'मोहन डेयरी' },
    note: { en: 'Weekly bill', hi: 'साप्ताहिक बिल' },
    amount: 1420,
    type: 'get',
  },
  {
    id: 'gupta',
    name: { en: 'Gupta Wholesale', hi: 'गुप्ता होलसेल' },
    note: { en: 'Supplier payable', hi: 'सप्लायर को देना है' },
    amount: 4800,
    type: 'give',
  },
  {
    id: 'priya',
    name: { en: 'Priya General', hi: 'प्रिया जनरल' },
    note: { en: 'All settled', hi: 'हिसाब पूरा' },
    amount: 0,
    type: 'settled',
  },
]

const initialItems = [
  {
    id: 'atta',
    name: { en: 'Aashirvaad Atta 5kg', hi: 'आशीर्वाद आटा 5kg' },
    category: 'grocery',
    price: 245,
    stock: 18,
    unit: 'pkt',
  },
  {
    id: 'oil',
    name: { en: 'Fortune Sunlite Oil 1L', hi: 'फॉर्च्यून तेल 1L' },
    category: 'grocery',
    price: 142,
    stock: 4,
    unit: 'btl',
  },
  {
    id: 'milk',
    name: { en: 'Amul Gold Milk 1L', hi: 'अमूल दूध 1L' },
    category: 'dairy',
    price: 66,
    stock: 12,
    unit: 'pkt',
  },
  {
    id: 'salt',
    name: { en: 'Tata Salt 1kg', hi: 'टाटा नमक 1kg' },
    category: 'grocery',
    price: 28,
    stock: 3,
    unit: 'pkt',
  },
  {
    id: 'biscuit',
    name: { en: 'Parle-G Family Pack', hi: 'पारले-जी फैमिली पैक' },
    category: 'grocery',
    price: 85,
    stock: 22,
    unit: 'pkt',
  },
  {
    id: 'paneer',
    name: { en: 'Fresh Paneer 200g', hi: 'ताज़ा पनीर 200g' },
    category: 'dairy',
    price: 92,
    stock: 2,
    unit: 'pkt',
  },
]

function formatINR(num) {
  return `₹${Number(num).toLocaleString('en-IN')}`
}

export function InteractivePhonePreview() {
  const { t } = useLanguage()
  const scrollRef = useRef(null)
  const [tab, setTab] = useState('home')
  const [bills, setBills] = useState(initialBills)
  const [billFilter, setBillFilter] = useState('all')
  const [khataFilter, setKhataFilter] = useState('all')
  const [remindedIds, setRemindedIds] = useState({})
  const [items, setItems] = useState(initialItems)
  const [itemFilter, setItemFilter] = useState('all')
  const [toast, setToast] = useState('')
  const [voiceActive, setVoiceActive] = useState(false)

  const toastTimer = useRef(null)

  const showToast = (msg) => {
    setToast(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
  }

  const switchTab = (nextTab) => {
    setTab(nextTab)
    setVoiceActive(false)
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const addDemoBill = (labelEn, labelHi, amt) => {
    const nextNum = 109 + (bills.length - initialBills.length)
    const newBill = {
      id: `#${nextNum}`,
      party: { en: labelEn, hi: labelHi },
      mode: { en: 'Cash · Draft Demo', hi: 'नकद · डेमो बिल' },
      status: 'paid',
      amount: amt,
      time: 'Just now',
    }
    setBills((prev) => [newBill, ...prev])
    setBillFilter('all')
    setTab('bills')
    setVoiceActive(false)
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' })
    }
    showToast(t({ en: `Demo Bill ${newBill.id} added`, hi: `डेमो बिल ${newBill.id} जुड़ गया` }))
  }

  const toggleReminder = (id, name) => {
    setRemindedIds((prev) => ({ ...prev, [id]: true }))
    showToast(
      t({
        en: `Reminder preview sent to ${name.en}`,
        hi: `${name.hi} को रिमाइंडर प्रीव्यू भेजा`,
      }),
    )
  }

  const adjustStock = (id, delta) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, stock: Math.max(0, it.stock + delta) } : it,
      ),
    )
  }

  const totalSales = 18450 + bills.slice(0, bills.length - initialBills.length).reduce((s, b) => s + b.amount, 0)
  const filteredBills =
    billFilter === 'all' ? bills : bills.filter((b) => b.status === billFilter)
  const filteredParties =
    khataFilter === 'all'
      ? initialParties
      : initialParties.filter((p) => (khataFilter === 'get' ? p.type === 'get' : p.type === 'give'))
  const filteredItems =
    itemFilter === 'all'
      ? items
      : itemFilter === 'low'
        ? items.filter((i) => i.stock <= 4)
        : items.filter((i) => i.category === itemFilter)

  const youWillGet = initialParties
    .filter((p) => p.type === 'get')
    .reduce((sum, p) => sum + p.amount, 0)
  const youWillGive = initialParties
    .filter((p) => p.type === 'give')
    .reduce((sum, p) => sum + p.amount, 0)

  const navTabs = [
    { id: 'home', label: { en: 'Home', hi: 'होम' }, icon: Home },
    { id: 'bills', label: { en: 'Bills', hi: 'बिल' }, icon: FileText },
    { id: 'khata', label: { en: 'Khata', hi: 'खाता' }, icon: Users },
    { id: 'items', label: { en: 'Items', hi: 'आइटम' }, icon: Package },
  ]

  return (
    <div className="hero-phone-wrap">
      <div
        className="hero-phone"
        aria-label={t({
          en: 'Interactive BillBook mobile app preview',
          hi: 'इंटरएक्टिव BillBook मोबाइल ऐप प्रीव्यू',
        })}
      >
        <div className="hero-phone-speaker" />
        <div className="hero-phone-screen interactive">
          <div className="hp-status">
            <span>9:41</span>
            <span className="hp-offline-dot">● {t({ en: 'Offline', hi: 'ऑफलाइन' })}</span>
          </div>

          <div className="hp-scroll-area" ref={scrollRef}>
            {tab === 'home' && (
              <div className="hp-view" key="home">
                <div className="hp-topbar">
                  <div>
                    <div className="hp-shop">{t({ en: 'Shree Kirana Store ▾', hi: 'श्री किराना स्टोर ▾' })}</div>
                    <div className="hp-shop-sub">{t({ en: 'Counter Dashboard', hi: 'काउंटर डैशबोर्ड' })}</div>
                  </div>
                  <span className="hp-avatar">₹</span>
                </div>

                <div className="hp-kpi-card">
                  <div className="hp-kpi-label">{t({ en: "Today's Sales", hi: 'आज की बिक्री' })}</div>
                  <div className="hp-kpi-value">{formatINR(totalSales)}</div>
                  <div className="hp-split">
                    <div className="hp-split-box cash">
                      <span>{t({ en: 'Cash', hi: 'नकद' })}</span>
                      <strong>{formatINR(totalSales - 6250)}</strong>
                    </div>
                    <div className="hp-split-box online">
                      <span>{t({ en: 'Online / UPI', hi: 'ऑनलाइन / UPI' })}</span>
                      <strong>₹6,250</strong>
                    </div>
                  </div>
                  <div className="hp-bars" aria-hidden="true">
                    <span style={{ height: '38%' }} />
                    <span style={{ height: '62%' }} />
                    <span style={{ height: '48%' }} />
                    <span style={{ height: '84%' }} />
                    <span style={{ height: '68%' }} />
                    <span style={{ height: '94%' }} className="active" />
                  </div>
                </div>

                <div className="hp-actions">
                  <button
                    type="button"
                    className="hp-act primary"
                    onClick={() => addDemoBill('Quick Counter Bill', 'नया काउंटर बिल', 540)}
                  >
                    {t({ en: '+ Bill', hi: '+ बिल' })}
                  </button>
                  <button
                    type="button"
                    className={`hp-act${voiceActive ? ' active' : ''}`}
                    onClick={() => setVoiceActive((v) => !v)}
                  >
                    {t({ en: 'Voice', hi: 'बोलकर' })}
                  </button>
                  <button
                    type="button"
                    className="hp-act"
                    onClick={() => switchTab('khata')}
                  >
                    {t({ en: 'Khata', hi: 'खाता' })}
                  </button>
                </div>

                {voiceActive && (
                  <div className="hp-voice-box">
                    <div className="hp-voice-head">
                      <Mic size={13} />
                      <span>{t({ en: 'Voice draft demo', hi: 'वॉइस ड्राफ्ट डेमो' })}</span>
                    </div>
                    <p>{t({ en: '"2 Sugar 1kg, 1 Tata Salt"', hi: '"2 चीनी 1kg, 1 टाटा नमक"' })}</p>
                    <button
                      type="button"
                      className="hp-voice-btn"
                      onClick={() => addDemoBill('Voice Draft Bill', 'वॉइस ड्राफ्ट बिल', 118)}
                    >
                      {t({ en: 'Create Bill · ₹118', hi: 'बिल बनाएं · ₹118' })}
                    </button>
                  </div>
                )}

                <div className="hp-list">
                  <div className="hp-list-head">
                    <div className="hp-list-title">{t({ en: 'Recent Entries', hi: 'हाल की एंट्री' })}</div>
                    <button type="button" className="hp-mini-link" onClick={() => switchTab('bills')}>
                      {t({ en: 'View all', hi: 'सभी देखें' })}
                    </button>
                  </div>

                  <button type="button" className="hp-item hp-item-btn" onClick={() => switchTab('bills')}>
                    <div>
                      <strong>{t({ en: `Sale Bill ${bills[0].id}`, hi: `सेल बिल ${bills[0].id}` })}</strong>
                      <span>{t(bills[0].mode)}</span>
                    </div>
                    <span className="hp-amt green">+{formatINR(bills[0].amount)}</span>
                  </button>

                  <button type="button" className="hp-item hp-item-btn" onClick={() => switchTab('khata')}>
                    <div>
                      <strong>{t({ en: 'Ramesh Traders', hi: 'रमेश ट्रेडर्स' })}</strong>
                      <span>{t({ en: 'Udhaar · Reminder set', hi: 'उधार · रिमाइंडर सेट' })}</span>
                    </div>
                    <span className="hp-amt red">₹3,500</span>
                  </button>

                  <button type="button" className="hp-item hp-item-btn" onClick={() => switchTab('items')}>
                    <div>
                      <strong>{t({ en: 'Low Stock Alert (3)', hi: 'लो स्टॉक अलर्ट (3)' })}</strong>
                      <span>{t({ en: 'Oil, Salt, Paneer running low', hi: 'तेल, नमक, पनीर कम हैं' })}</span>
                    </div>
                    <span className="hp-amt amber">{t({ en: 'Check →', hi: 'देखें →' })}</span>
                  </button>
                </div>
              </div>
            )}

            {tab === 'bills' && (
              <div className="hp-view" key="bills">
                <div className="hp-topbar">
                  <div>
                    <div className="hp-shop">{t({ en: 'Bills & Invoices', hi: 'बिल और इनवॉइस' })}</div>
                    <div className="hp-shop-sub">
                      {bills.length} {t({ en: 'demo records', hi: 'डेमो रिकॉर्ड्स' })}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="hp-top-pill"
                    onClick={() => addDemoBill('New Retail Bill', 'नया रिटेल बिल', 780)}
                  >
                    <Plus size={12} />
                    <span>{t({ en: 'New', hi: 'नया' })}</span>
                  </button>
                </div>

                <div className="hp-chip-row">
                  {[
                    { id: 'all', label: { en: 'All', hi: 'सभी' } },
                    { id: 'paid', label: { en: 'Paid', hi: 'पेड' } },
                    { id: 'unpaid', label: { en: 'Udhaar', hi: 'उधार' } },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`hp-chip${billFilter === f.id ? ' active' : ''}`}
                      onClick={() => setBillFilter(f.id)}
                    >
                      {t(f.label)}
                    </button>
                  ))}
                </div>

                <div className="hp-list">
                  {filteredBills.map((bill) => (
                    <div key={bill.id} className="hp-item">
                      <div>
                        <strong>
                          {bill.id} · {t(bill.party)}
                        </strong>
                        <span>
                          {t(bill.mode)} · {bill.time}
                        </span>
                      </div>
                      <span className={`hp-amt ${bill.status === 'paid' ? 'green' : 'red'}`}>
                        {formatINR(bill.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'khata' && (
              <div className="hp-view" key="khata">
                <div className="hp-topbar">
                  <div>
                    <div className="hp-shop">{t({ en: 'Digital Khata', hi: 'डिजिटल खाता' })}</div>
                    <div className="hp-shop-sub">{t({ en: 'Parties & Udhaar Ledger', hi: 'पार्टी और उधार हिसाब' })}</div>
                  </div>
                  <span className="hp-avatar soft">₹</span>
                </div>

                <div className="hp-split hp-split-lg">
                  <div className="hp-split-box cash">
                    <span>{t({ en: "You'll Get", hi: 'लेना है' })}</span>
                    <strong>{formatINR(youWillGet)}</strong>
                  </div>
                  <div className="hp-split-box due">
                    <span>{t({ en: "You'll Give", hi: 'देना है' })}</span>
                    <strong>{formatINR(youWillGive)}</strong>
                  </div>
                </div>

                <div className="hp-chip-row">
                  {[
                    { id: 'all', label: { en: 'All', hi: 'सभी' } },
                    { id: 'get', label: { en: "You'll Get", hi: 'लेना है' } },
                    { id: 'give', label: { en: "You'll Give", hi: 'देना है' } },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`hp-chip${khataFilter === f.id ? ' active' : ''}`}
                      onClick={() => setKhataFilter(f.id)}
                    >
                      {t(f.label)}
                    </button>
                  ))}
                </div>

                <div className="hp-list">
                  {filteredParties.map((party) => (
                    <div key={party.id} className="hp-item hp-party-row">
                      <div style={{ minWidth: 0 }}>
                        <strong>{t(party.name)}</strong>
                        <span>{t(party.note)}</span>
                      </div>
                      <div className="hp-party-right">
                        <span
                          className={`hp-amt ${
                            party.type === 'get'
                              ? 'green'
                              : party.type === 'give'
                                ? 'red'
                                : ''
                          }`}
                        >
                          {party.amount === 0 ? '₹0' : formatINR(party.amount)}
                        </span>
                        {party.type === 'get' && (
                          <button
                            type="button"
                            className={`hp-remind-btn${remindedIds[party.id] ? ' sent' : ''}`}
                            onClick={() => toggleReminder(party.id, party.name)}
                          >
                            <Bell size={10} />
                            <span>
                              {remindedIds[party.id]
                                ? t({ en: 'Sent', hi: 'भेजा' })
                                : t({ en: 'Remind', hi: 'याद' })}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'items' && (
              <div className="hp-view" key="items">
                <div className="hp-topbar">
                  <div>
                    <div className="hp-shop">{t({ en: 'Stock & Items', hi: 'स्टॉक व आइटम' })}</div>
                    <div className="hp-shop-sub">{t({ en: 'Tap − / + to adjust qty', hi: 'मात्रा बदलने को − / + टैप करें' })}</div>
                  </div>
                  <span className="hp-avatar soft">
                    <Package size={14} />
                  </span>
                </div>

                <div className="hp-chip-row">
                  {[
                    { id: 'all', label: { en: 'All', hi: 'सभी' } },
                    { id: 'grocery', label: { en: 'Grocery', hi: 'किराना' } },
                    { id: 'dairy', label: { en: 'Dairy', hi: 'डेयरी' } },
                    { id: 'low', label: { en: 'Low', hi: 'कम' } },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`hp-chip${itemFilter === f.id ? ' active' : ''}`}
                      onClick={() => setItemFilter(f.id)}
                    >
                      {t(f.label)}
                    </button>
                  ))}
                </div>

                <div className="hp-list">
                  {filteredItems.map((it) => {
                    const isLow = it.stock <= 4
                    return (
                      <div key={it.id} className="hp-item hp-stock-row">
                        <div style={{ minWidth: 0 }}>
                          <strong>{t(it.name)}</strong>
                          <span>
                            {formatINR(it.price)} ·{' '}
                            <em className={isLow ? 'hp-low-tag' : ''}>
                              {it.stock} {it.unit}
                              {isLow ? t({ en: ' (Low)', hi: ' (कम)' }) : ''}
                            </em>
                          </span>
                        </div>
                        <div className="hp-stepper">
                          <button
                            type="button"
                            aria-label={`Decrease ${it.name.en}`}
                            onClick={() => adjustStock(it.id, -1)}
                          >
                            <Minus size={11} />
                          </button>
                          <button
                            type="button"
                            aria-label={`Increase ${it.name.en}`}
                            onClick={() => adjustStock(it.id, 1)}
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {toast && (
            <div className="hp-toast" role="status">
              {toast}
            </div>
          )}

          <nav className="hp-bottom-nav interactive" aria-label={t({ en: 'App preview navigation', hi: 'ऐप प्रीव्यू नेविगेशन' })}>
            {navTabs.map((nav) => {
              const Icon = nav.icon
              const active = tab === nav.id
              return (
                <button
                  key={nav.id}
                  type="button"
                  className={`hp-nav-btn${active ? ' active' : ''}`}
                  aria-pressed={active}
                  onClick={() => switchTab(nav.id)}
                >
                  <Icon size={13} />
                  <span>{t(nav.label)}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      <p className="hp-hint">
        {t({
          en: 'Interactive demo · Tap tabs & scroll inside phone',
          hi: 'इंटरएक्टिव डेमो · फोन के अंदर टैब टैप व स्क्रॉल करें',
        })}
      </p>
    </div>
  )
}
