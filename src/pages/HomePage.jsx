import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  GripVertical,
  Info,
  Lock,
  Mail,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WifiOff,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { TiltCard } from '../components/TiltCard'
import { DraggableCard } from '../components/DraggableCard'
import { Reveal } from '../components/Reveal'
import { InteractivePhonePreview } from '../components/InteractivePhonePreview'
import { CountUp } from '../components/CountUp'
import { BillCalculatorDemo } from '../components/BillCalculatorDemo'
import { HomeSectionNav } from '../components/HomeSectionNav'

const moduleLinks = [
  {
    num: '01',
    id: 'parties-khata',
    accent: 'green',
    label: { en: 'Parties & Khata', hi: 'पार्टी और खाता' },
    summary: {
      en: 'Manage customer & supplier ledgers, track udhaar balances, payment modes, and instant statements.',
      hi: 'ग्राहक व सप्लायर खाता, उधार बैलेंस, पेमेंट मोड और तुरंत स्टेटमेंट मैनेज करें।',
    },
  },
  {
    num: '02',
    id: 'collection-reminders',
    accent: 'amber',
    label: { en: 'Reminders', hi: 'रिमाइंडर' },
    summary: {
      en: 'Set due dates and send polite WhatsApp/SMS payment reminders to recover pending balances faster.',
      hi: 'ड्यू डेट सेट करें और बाकी रकम जल्दी वसूलने के लिए WhatsApp/SMS रिमाइंडर भेजें।',
    },
  },
  {
    num: '03',
    id: 'billing-invoicing',
    accent: 'green',
    label: { en: 'Billing & GST', hi: 'बिलिंग व GST' },
    summary: {
      en: 'Create GST & Non-GST bills, discounts, sale returns, 2-inch Bluetooth thermal print & PDF sharing.',
      hi: 'GST व Non-GST बिल, डिस्काउंट, सेल रिटर्न, 2-इंच ब्लूटूथ थर्मल प्रिंट और PDF शेयर।',
    },
  },
  {
    num: '04',
    id: 'cashbook',
    accent: 'amber',
    label: { en: 'Cashbook', hi: 'कैशबुक' },
    summary: {
      en: 'Daily Cash In / Cash Out entries with automatic Day-Close balance separated by Cash & Online/UPI.',
      hi: 'रोज़ की नकद आवक/जावक एंट्री और Cash व Online/UPI के साथ ऑटो डे-क्लोज़ बैलेंस।',
    },
  },
  {
    num: '05',
    id: 'inventory-services',
    accent: 'green',
    label: { en: 'Inventory', hi: 'इन्वेंटरी' },
    summary: {
      en: 'Auto-deduct stock on every sale, manage units, HSN codes, purchase bills & low-stock alerts.',
      hi: 'हर बिल पर ऑटो स्टॉक कम, यूनिट, HSN कोड, खरीद बिल और लो-स्टॉक अलर्ट।',
    },
  },
  {
    num: '06',
    id: 'reports-gst',
    accent: 'amber',
    label: { en: 'Reports', hi: 'रिपोर्ट्स' },
    summary: {
      en: 'CA-ready GSTR JSON, CSV exports, monthly sales summaries, profit tracking & party statements.',
      hi: 'CA-रेडी GSTR JSON, CSV एक्सपोर्ट, मासिक बिक्री, प्रॉफ़िट व पार्टी स्टेटमेंट।',
    },
  },
  {
    num: '07',
    id: 'staff-profile-security',
    accent: 'green',
    label: { en: 'Staff & Security', hi: 'स्टाफ व सुरक्षा' },
    summary: {
      en: 'Protect ledgers with a 4-digit App Lock PIN, Recycle Bin recovery, and full JSON backups.',
      hi: '4-अंकों के PIN लॉक, रीसायकल बिन रिकवरी और पूरे JSON बैकअप से खाता सुरक्षित रखें।',
    },
  },
  {
    num: '08',
    id: 'addons-ecosystem',
    accent: 'amber',
    label: { en: 'Add-Ons', hi: 'ऐड-ऑन' },
    summary: {
      en: 'Voice bill drafting, OCR supplier bill review, business card & multi-language Hinglish support.',
      hi: 'बोलकर बिल ड्राफ्ट, OCR खरीद बिल रिव्यू, बिज़नेस कार्ड और बहुभाषी Hinglish सपोर्ट।',
    },
  },
]

const practicalTabs = [
  {
    id: 'offline',
    tabLabel: { en: 'Offline', hi: 'ऑफलाइन' },
    eyebrow: { en: 'Zero-Network Ready', hi: 'बिना इंटरनेट तैयार' },
    accent: 'green',
    icon: WifiOff,
    stat: '100%',
    statLabel: { en: 'Local-first database on device', hi: 'डेटा सीधे आपके फोन में' },
    title: { en: 'Works Offline Without Slowing Down', hi: 'बिना इंटरनेट के भी सुपर-फास्ट काम' },
    text: {
      en: 'Keep creating bills, updating party ledgers, and checking cashbook balances even inside basements, crowded markets, or weak-network areas.',
      hi: 'कमज़ोर नेटवर्क या बिना सिग्नल वाले इलाकों में भी बिल बनाएं, पार्टी खाता अपडेट करें और कैशबुक बैलेंस तुरंत देखें।',
    },
    points: [
      { en: 'Instant bill saves with local storage', hi: 'लोकल स्टोरेज से तुरंत बिल सेव' },
      { en: 'Zero loading spinners at the counter', hi: 'काउंटर पर कोई लोडिंग इंतज़ार नहीं' },
      { en: 'Works smoothly during power or net cuts', hi: 'नेट बंद होने पर भी काम जारी' },
    ],
    ctaTo: '/about',
    ctaLabel: { en: 'How offline storage works', hi: 'ऑफलाइन स्टोरेज कैसे काम करता है' },
  },
  {
    id: 'gst',
    tabLabel: { en: 'GST', hi: 'GST' },
    eyebrow: { en: 'Flexible Billing', hi: 'लचीली बिलिंग' },
    accent: 'amber',
    icon: FileText,
    stat: '2-in',
    statLabel: { en: 'Bluetooth thermal & PDF invoices', hi: 'ब्लूटूथ थर्मल व PDF बिल' },
    title: { en: 'Switch Between GST & Non-GST Effortlessly', hi: 'GST और Non-GST बिल एक टैप में बदलें' },
    text: {
      en: 'Generate clean tax invoices or simple retail estimates, print 2-inch Bluetooth thermal receipts, and prepare CA-ready GSTR JSON exports anytime.',
      hi: 'GST टैक्स इनवॉइस या सामान्य बिल बनाएं, 2-इंच ब्लूटूथ थर्मल प्रिंट निकालें और CA के लिए GSTR JSON एक्सपोर्ट करें।',
    },
    points: [
      { en: '3 invoice formats: Basic, Thermal & Premium', hi: '3 इनवॉइस फॉर्मेट: Basic, Thermal व Premium' },
      { en: 'Item & bill discounts plus extra charges', hi: 'आइटम/बिल डिस्काउंट व अतिरिक्त चार्ज' },
      { en: 'One-tap PDF download & WhatsApp share', hi: 'एक टैप में PDF व WhatsApp शेयर' },
    ],
    ctaTo: '/features#billing-invoicing',
    ctaLabel: { en: 'Explore Billing & GST', hi: 'बिलिंग व GST देखें' },
  },
  {
    id: 'security',
    tabLabel: { en: 'Security', hi: 'सुरक्षा' },
    eyebrow: { en: 'Complete Control', hi: 'पूरा नियंत्रण' },
    accent: 'green',
    icon: ShieldCheck,
    stat: '4-PIN',
    statLabel: { en: 'App Lock + full JSON backups', hi: 'ऐप लॉक व पूरा JSON बैकअप' },
    title: { en: 'Your Business Data Stays Strictly Yours', hi: 'आपका बिज़नेस डेटा सिर्फ आपका रहता है' },
    text: {
      en: 'Protect your daily ledger with a 4-digit App Lock PIN, recover accidental deletes via the Recycle Bin, and export complete JSON backups whenever you like.',
      hi: '4-अंकों के PIN लॉक से खाता सुरक्षित रखें, रीसायकल बिन से डिलीट रिकॉर्ड वापस पाएं और कभी भी JSON बैकअप लें।',
    },
    points: [
      { en: 'On-device storage by default for privacy', hi: 'प्राइवेसी के लिए फोन में सुरक्षित डेटा' },
      { en: 'Built-in Recycle Bin for safe recovery', hi: 'गलती से डिलीट डेटा के लिए रीसायकल बिन' },
      { en: 'Full JSON export & restore anytime', hi: 'कभी भी पूरा JSON बैकअप व रिस्टोर' },
    ],
    ctaTo: '/privacy-policy',
    ctaLabel: { en: 'Read Privacy Policy', hi: 'प्राइवेसी पॉलिसी पढ़ें' },
  },
  {
    id: 'voice-ocr',
    tabLabel: { en: 'Voice & OCR', hi: 'बोलकर व OCR' },
    eyebrow: { en: 'Faster Counter Entry', hi: 'तेज़ काउंटर एंट्री' },
    accent: 'amber',
    icon: Sparkles,
    stat: 'AI+',
    statLabel: { en: 'Voice draft & purchase bill scan', hi: 'बोलकर बिल व खरीद बिल स्कैन' },
    title: { en: 'Draft Bills by Voice or Scan Supplier Bills', hi: 'बोलकर बिल बनाएं या खरीद बिल स्कैन करें' },
    text: {
      en: 'Speed up peak-hour queues by speaking item names to draft a bill, or scan supplier purchase bills with OCR review before adding stock.',
      hi: 'भीड़ के समय बोलकर आइटम जोड़ें और बिल ड्राफ्ट करें, या सप्लायर का खरीद बिल OCR से स्कैन करके स्टॉक अपडेट करें।',
    },
    points: [
      { en: 'Hands-free voice draft during rush hours', hi: 'भीड़ के समय बोलकर तेज़ एंट्री' },
      { en: 'OCR review step before saving purchases', hi: 'खरीद बिल सेव करने से पहले जांच' },
      { en: 'Supports Hinglish & Indian shop habits', hi: 'Hinglish और भारतीय दुकानों के अनुकूल' },
    ],
    ctaTo: '/screens',
    ctaLabel: { en: 'See App Screens', hi: 'ऐप स्क्रीन्स देखें' },
  },
]

export function HomePage() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState(0)
  const [activeModuleId, setActiveModuleId] = useState(moduleLinks[0].id)
  const [moduleQuery, setModuleQuery] = useState('')
  const activeItem = practicalTabs[activeTab]
  const ActiveIcon = activeItem.icon

  const filteredModules = moduleLinks.filter((m) => {
    const q = moduleQuery.trim().toLowerCase()
    if (!q) return true
    return (
      m.label.en.toLowerCase().includes(q) ||
      m.label.hi.toLowerCase().includes(q) ||
      m.summary.en.toLowerCase().includes(q) ||
      m.num.includes(q)
    )
  })
  const activeModule =
    filteredModules.find((m) => m.id === activeModuleId) || filteredModules[0] || moduleLinks[0]

  return (
    <>
      <HomeSectionNav />

      {/* Flagship Fresh Light Editorial Gradient Hero */}
      <section id="hero" className="hero">
        <div className="container hero-grid">
          <div>
            <h1>
              {t({ en: 'Built for modern ', hi: 'भारतीय दुकानों का ' })}
              <span className="hero-gradient-text">
                {t({ en: 'Indian merchants.', hi: 'आधुनिक बिलिंग साथी।' })}
              </span>
            </h1>
            <p className="hero-subtitle">
              {t({
                en: 'BillBook / KhataX combines GST invoicing, digital bahi-khata, cashbook, inventory, and CA-ready reports inside one fast offline-first Android app. Explore every feature, screen, privacy commitment, and official contact detail here.',
                hi: 'BillBook / KhataX एक तेज़ ऑफलाइन-फर्स्ट Android ऐप में GST इनवॉइसिंग, डिजिटल बही-खाता, कैशबुक, इन्वेंटरी और CA-रेडी रिपोर्ट्स लाता है। यहाँ हर फीचर, स्क्रीन, प्राइवेसी पॉलिसी और आधिकारिक संपर्क की पूरी जानकारी पढ़ें।',
              })}
            </p>
            <div className="btn-row">
              <Link to="/features" className="btn btn-glow">
                {t({ en: 'Explore Features', hi: 'फीचर्स देखें' })}
                <ArrowRight size={17} />
              </Link>
              <Link to="/screens" className="btn btn-ghost-dark">
                {t({ en: 'Screens Guide', hi: 'स्क्रीन्स गाइड' })}
              </Link>
              <Link to="/privacy-policy" className="btn btn-ghost-dark">
                {t({ en: 'Privacy Policy', hi: 'प्राइवेसी पॉलिसी' })}
              </Link>
            </div>
            <div className="info-banner dark">
              <Info size={18} style={{ flexShrink: 0, marginTop: 2, color: '#6ee7b7' }} />
              <span>
                {t({
                  en: 'Official Information Portal: No billing, ledger, or payment service runs on this website. All merchant tools operate strictly inside the BillBook / KhataX Android app.',
                  hi: 'आधिकारिक जानकारी पोर्टल: इस वेबसाइट पर कोई बिलिंग, खाता या पेमेंट सेवा नहीं चलती। सभी सेवाएं केवल BillBook / KhataX Android ऐप के अंदर उपलब्ध हैं।',
                })}
              </span>
            </div>
          </div>

          <div className="hero-3d-stage hero-device-stage">
            <div className="hero-device-static">
              <InteractivePhonePreview />

              {/* Draggable card: GST Invoice preview */}
              <DraggableCard
                className="hero-float-card hero-float-invoice"
                bounds={{ minX: -90, maxX: 90, minY: -70, maxY: 110 }}
                title={t({
                  en: 'Drag to move · Double-click to reset',
                  hi: 'खिसकाने के लिए ड्रैग करें · रीसेट के लिए डबल-क्लिक करें',
                })}
                ariaLabel={t({
                  en: 'Draggable GST Invoice #108 preview card',
                  hi: 'ड्रैग करने योग्य GST बिल #108 कार्ड',
                })}
              >
                <div className="hfc-head" style={{ justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <span className="hfc-dot green" />
                    <span>{t({ en: 'GST Invoice #108', hi: 'GST बिल #108' })}</span>
                  </span>
                  <GripVertical
                    size={13}
                    aria-hidden="true"
                    style={{ opacity: 0.45, flexShrink: 0 }}
                  />
                </div>
                <div className="hfc-row">
                  <span>{t({ en: 'Subtotal', hi: 'कुल राशि' })}</span>
                  <strong>₹1,050</strong>
                </div>
                <div className="hfc-row muted">
                  <span>{t({ en: 'GST (18%)', hi: 'GST (18%)' })}</span>
                  <span>₹190</span>
                </div>
                <div className="hfc-total">
                  <span>{t({ en: 'Total', hi: 'टोटल' })}</span>
                  <strong>₹1,240</strong>
                </div>
              </DraggableCard>

              {/* Draggable card: Payment Synced toast */}
              <DraggableCard
                className="hero-float-card hero-float-toast"
                bounds={{ minX: -110, maxX: 80, minY: -110, maxY: 80 }}
                title={t({
                  en: 'Drag to move · Double-click to reset',
                  hi: 'खिसकाने के लिए ड्रैग करें · रीसेट के लिए डबल-क्लिक करें',
                })}
                ariaLabel={t({
                  en: 'Draggable Payment Synced status card',
                  hi: 'ड्रैग करने योग्य पेमेंट सिंक कार्ड',
                })}
              >
                <span className="hft-check">✓</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <strong>{t({ en: 'Payment Synced', hi: 'पेमेंट सिंक हो गया' })}</strong>
                  <span>{t({ en: 'Cashbook & Stock updated', hi: 'कैशबुक व स्टॉक अपडेट' })}</span>
                </div>
                <GripVertical
                  size={13}
                  aria-hidden="true"
                  style={{ opacity: 0.45, flexShrink: 0, alignSelf: 'center' }}
                />
              </DraggableCard>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Flagship KPI Strip */}
      <div className="container kpi-strip-wrap">
        <div className="kpi-strip">
          <div className="kpi-item">
            <div className="stat-value">
              <CountUp target={8} />
            </div>
            <div className="stat-label">{t({ en: 'Core Feature Modules', hi: 'मुख्य फीचर मॉड्यूल' })}</div>
          </div>
          <div className="kpi-item">
            <div className="stat-value">
              <CountUp target={13} suffix="+" />
            </div>
            <div className="stat-label">{t({ en: 'Documented App Screens', hi: 'डॉक्यूमेंटेड ऐप स्क्रीन्स' })}</div>
          </div>
          <div className="kpi-item">
            <div className="stat-value">
              <CountUp target={Number(siteConfig.supportedLanguagesCount) || 10} />
            </div>
            <div className="stat-label">{t({ en: 'Indian Languages + Hinglish', hi: 'भारतीय भाषाएँ + Hinglish' })}</div>
          </div>
          <div className="kpi-item">
            <div className="stat-value">
              <CountUp target={3} />
            </div>
            <div className="stat-label">{t({ en: 'Invoice Formats & BT Print', hi: 'इनवॉइस फॉर्मेट व प्रिंट' })}</div>
          </div>
        </div>
      </div>

      {/* Interactive Core Modules Explorer */}
      <section id="modules" className="section modules-section" style={{ paddingBottom: 24 }}>
        <div className="container">
          <Reveal>
            <div className="modules-head-row">
              <div>
                <p className="modules-eyebrow">
                  {t({ en: 'Core App Modules', hi: 'मुख्य ऐप मॉड्यूल' })}
                </p>
                <p className="modules-sub">
                  {t({
                    en: 'Tap any module pill to preview what it does inside BillBook.',
                    hi: 'किसी भी मॉड्यूल टैब पर टैप करके उसकी झलक यहीं देखें।',
                  })}
                </p>
              </div>
              <label className="modules-search" aria-label={t({ en: 'Filter modules', hi: 'मॉड्यूल खोजें' })}>
                <Search size={14} />
                <input
                  type="search"
                  value={moduleQuery}
                  onChange={(e) => setModuleQuery(e.target.value)}
                  placeholder={t({ en: 'Search module...', hi: 'मॉड्यूल खोजें...' })}
                />
              </label>
            </div>

            <div className="modules-strip" role="tablist" aria-label={t({ en: 'App modules', hi: 'ऐप मॉड्यूल' })}>
              {filteredModules.map((m) => {
                const isSelected = activeModule.id === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`module-pill interactive${isSelected ? ' active' : ''}`}
                    onClick={() => setActiveModuleId(m.id)}
                  >
                    <span>{m.num}</span>
                    {t(m.label)}
                  </button>
                )
              })}
              <Link to="/features" className="module-pill module-pill-all">
                {t({ en: 'View all 8 →', hi: 'सभी 8 देखें →' })}
              </Link>
            </div>

            {filteredModules.length > 0 ? (
              <div key={activeModule.id} className={`module-preview-bar ${activeModule.accent}`}>
                <div className="module-preview-copy">
                  <span className="module-preview-num">{activeModule.num}</span>
                  <div>
                    <strong>{t(activeModule.label)}</strong>
                    <p>{t(activeModule.summary)}</p>
                  </div>
                </div>
                <Link to={`/features#${activeModule.id}`} className="module-preview-cta">
                  {t({ en: 'Open details', hi: 'पूरी जानकारी' })}
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <p className="modules-empty">
                {t({
                  en: 'No matching module found. Try "GST", "Khata", or "Stock".',
                  hi: 'कोई मॉड्यूल नहीं मिला। "GST", "खाता" या "स्टॉक" खोजें।',
                })}
              </p>
            )}
          </Reveal>
        </div>
      </section>

      {/* 3D Billing & Thermal Print Showcase */}
      <section id="billing" className="section">
        <div className="container">
          <Reveal>
            <div className="showcase-split">
              <div>
                <span className="pill amber">
                  {t({ en: 'Fast Counter Billing', hi: 'तेज़ काउंटर बिलिंग' })}
                </span>
                <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', letterSpacing: '-0.025em', marginBottom: 14 }}>
                  {t({
                    en: 'From voice draft to 2-inch thermal print in seconds',
                    hi: 'बोलकर ड्राफ्ट से 2-इंच थर्मल प्रिंट तक, कुछ ही सेकंड में',
                  })}
                </h2>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '1.02rem', marginBottom: 20 }}>
                  {t({
                    en: 'Create GST or Non-GST invoices, record Cash/Online/Unpaid bills, and automatically sync Payment In, Cashbook balances, Monthly Sales, and Inventory stock.',
                    hi: 'GST या Non-GST बिल बनाएं, Cash/Online/Unpaid मोड चुनें, और Payment In, Cashbook बैलेंस, मासिक बिक्री व स्टॉक को अपने-आप अपडेट होते देखें।',
                  })}
                </p>
                <ul className="check-list" style={{ marginBottom: 24 }}>
                  <li>
                    <CheckCircle2 size={17} />
                    <span>{t({ en: 'Basic, 2-Inch Thermal (Bluetooth Print) & Premium formats', hi: 'Basic, 2-इंच थर्मल (ब्लूटूथ प्रिंट) और Premium फॉर्मेट' })}</span>
                  </li>
                  <li>
                    <CheckCircle2 size={17} />
                    <span>{t({ en: 'Item & bill discounts, additional charges, and sale returns', hi: 'आइटम/बिल डिस्काउंट, अतिरिक्त चार्ज और सेल रिटर्न' })}</span>
                  </li>
                  <li>
                    <CheckCircle2 size={17} />
                    <span>{t({ en: 'Instant PDF download and WhatsApp invoice sharing', hi: 'तुरंत PDF डाउनलोड और WhatsApp पर बिल शेयर' })}</span>
                  </li>
                </ul>
                <Link to="/screens#payment-preview" className="btn btn-primary">
                  {t({ en: 'See Billing Screens', hi: 'बिलिंग स्क्रीन्स देखें' })}
                  <ArrowRight size={16} />
                </Link>
              </div>

              <TiltCard className="art-3d-frame" maxTilt={6}>
                <img
                  src={`${import.meta.env.BASE_URL}assets/billing-3d.jpg`}
                  alt={t({
                    en: '3D illustration of thermal receipt printer and invoice blocks',
                    hi: 'थर्मल रसीद प्रिंटर और इनवॉइस का 3D इलस्ट्रेशन',
                  })}
                />
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pinterest-Style 3D Visual Showcase Bento */}
      <section id="tour" className="section section-alt bento-section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="pill">{t({ en: 'Visual Tour', hi: 'विज़ुअल झलक' })}</span>
              <h2>{t({ en: 'Everything Your Shop Needs, Crafted Cleanly', hi: 'दुकान के हर काम के लिए एक साफ-सुथरा ऐप' })}</h2>
              <p>
                {t({
                  en: 'Explore each core workflow inside BillBook — designed for fast counter billing, zero clutter, and offline reliability.',
                  hi: 'BillBook के हर मुख्य मॉड्यूल की झलक देखें — तेज़ बिलिंग, साफ डिज़ाइन और बिना इंटरनेट के काम करने के लिए बनाया गया।',
                })}
              </p>
            </div>
          </Reveal>

          <div className="bento-grid">
            <Reveal delay={0} className="bento-span-2">
              <Link to="/features#billing" className="bento-card bento-wide">
                <div className="bento-media">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/billing-3d.jpg`}
                    alt={t({ en: '3D thermal printer and invoice', hi: '3D थर्मल प्रिंटर और इनवॉइस' })}
                  />
                </div>
                <div className="bento-body">
                  <span className="bento-tag">{t({ en: 'Billing & Thermal Print', hi: 'बिलिंग व थर्मल प्रिंट' })}</span>
                  <h3>{t({ en: 'GST & Non-GST bills in seconds', hi: 'कुछ ही सेकंड में GST व Non-GST बिल' })}</h3>
                  <p>{t({ en: 'Voice draft, discounts, 2-inch Bluetooth thermal print, PDF download & WhatsApp share.', hi: 'बोलकर बिल, डिस्काउंट, 2-इंच ब्लूटूथ थर्मल प्रिंट, PDF और WhatsApp शेयर।' })}</p>
                  <span className="card-arrow">{t({ en: 'Explore Billing', hi: 'बिलिंग देखें' })} <ArrowRight size={15} /></span>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={60}>
              <Link to="/features#khata" className="bento-card">
                <div className="bento-media">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/khata-3d.jpg`}
                    alt={t({ en: '3D digital bahi-khata ledger with rupee coin', hi: '3D डिजिटल बही-खाता लेज़र' })}
                  />
                </div>
                <div className="bento-body">
                  <span className="bento-tag amber">{t({ en: 'Digital Bahi-Khata', hi: 'डिजिटल बही-खाता' })}</span>
                  <h3>{t({ en: 'Smart udhaar & reminders', hi: 'आसान उधार व रिमाइंडर' })}</h3>
                  <p>{t({ en: 'Track customer balances, cash/UPI collections, and send polite payment reminders.', hi: 'ग्राहक का बैलेंस, नकद/UPI वसूली और पेमेंट रिमाइंडर।' })}</p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={100}>
              <Link to="/features#inventory" className="bento-card">
                <div className="bento-media">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/inventory-3d.jpg`}
                    alt={t({ en: '3D inventory boxes with emerald tag', hi: '3D स्टॉक व इन्वेंटरी बॉक्स' })}
                  />
                </div>
                <div className="bento-body">
                  <span className="bento-tag">{t({ en: 'Smart Inventory', hi: 'स्मार्ट इन्वेंटरी' })}</span>
                  <h3>{t({ en: 'Live stock & low-stock alerts', hi: 'लाइव स्टॉक व अलर्ट' })}</h3>
                  <p>{t({ en: 'Auto-deduct stock on every sale, manage units, HSN codes, and purchase entries.', hi: 'हर बिल पर स्टॉक अपने-आप कम, HSN कोड और लो-स्टॉक अलर्ट।' })}</p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={140}>
              <Link to="/features#reports" className="bento-card">
                <div className="bento-media">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/reports-3d.jpg`}
                    alt={t({ en: '3D glass analytics bar chart', hi: '3D रिपोर्ट्स व चार्ट' })}
                  />
                </div>
                <div className="bento-body">
                  <span className="bento-tag amber">{t({ en: 'Reports & GSTR', hi: 'रिपोर्ट्स व GSTR' })}</span>
                  <h3>{t({ en: 'CA-ready GST & profit reports', hi: 'CA-रेडी GST व प्रॉफ़िट रिपोर्ट्स' })}</h3>
                  <p>{t({ en: 'Daily Day-Close, monthly sales, party statements, CSV & GSTR JSON exports.', hi: 'डे-क्लोज़, मासिक बिक्री, पार्टी स्टेटमेंट और GSTR JSON एक्सपोर्ट।' })}</p>
                </div>
              </Link>
            </Reveal>

            <Reveal delay={180}>
              <Link to="/privacy-policy" className="bento-card">
                <div className="bento-media">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/security-3d.jpg`}
                    alt={t({ en: '3D security shield with padlock', hi: '3D सुरक्षा शील्ड और लॉक' })}
                  />
                </div>
                <div className="bento-body">
                  <span className="bento-tag">{t({ en: 'Offline Privacy', hi: 'ऑफलाइन सुरक्षा' })}</span>
                  <h3>{t({ en: 'PIN lock & local backups', hi: 'PIN लॉक व लोकल बैकअप' })}</h3>
                  <p>{t({ en: 'Your records stay on your phone by default with Recycle Bin recovery.', hi: 'आपका पूरा डेटा आपके फोन में सुरक्षित, रीसायकल बिन के साथ।' })}</p>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive GST & Bill Demo Calculator */}
      <section id="calculator" className="section calc-section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="pill amber">
                {t({ en: 'Interactive Preview', hi: 'इंटरएक्टिव प्रीव्यू' })}
              </span>
              <h2>
                {t({ en: 'Try a Live GST & Bill Calculation', hi: 'लाइव GST और बिल कैलकुलेशन आज़माएं' })}
              </h2>
              <p>
                {t({
                  en: 'Adjust amount, GST rate, and discount to see how BillBook calculates totals for 2-inch thermal receipts.',
                  hi: 'राशि, GST दर और डिस्काउंट बदलकर देखें BillBook 2-इंच थर्मल बिल का हिसाब कैसे करता है।',
                })}
              </p>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <BillCalculatorDemo />
          </Reveal>
        </div>
      </section>

      {/* Browse Official Documentation */}
      <section id="docs" className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="pill">{t({ en: 'Multi-Page Documentation', hi: 'मल्टी-पेज डॉक्यूमेंटेशन' })}</span>
              <h2>
                {t({ en: 'Browse Official Documentation', hi: 'आधिकारिक डॉक्यूमेंटेशन देखें' })}
              </h2>
              <p>
                {t({
                  en: 'Every major topic has its own dedicated page for clear reading and easy sharing.',
                  hi: 'हर मुख्य विषय के लिए अलग-अलग समर्पित पेज बनाया गया है।',
                })}
              </p>
            </div>
          </Reveal>

          <div className="grid-3">
            {[
              {
                to: '/features',
                icon: <Sparkles size={20} />,
                amber: false,
                title: { en: 'Features & Services', hi: 'फीचर्स और सेवाएं' },
                text: { en: 'Complete list of all 8 service modules provided inside the mobile application.', hi: 'मोबाइल ऐप में दी जाने वाली सभी 8 सेवाओं की पूरी सूची।' },
                cta: { en: 'View Features', hi: 'फीचर्स देखें' },
              },
              {
                to: '/screens',
                icon: <Smartphone size={20} />,
                amber: false,
                title: { en: 'Screens Guide', hi: 'स्क्रीन्स गाइड' },
                text: { en: 'Screen-by-screen walkthrough of Onboarding, Home, Bills, Khata, Cashbook, Stock, and Reports.', hi: 'ऐप की हर स्क्रीन का विस्तार से परिचय और मुख्य बटन।' },
                cta: { en: 'Explore Screens', hi: 'स्क्रीन्स देखें' },
              },
              {
                to: '/usage',
                icon: <BookOpen size={20} />,
                amber: false,
                title: { en: 'Usage Guide & FAQ', hi: 'उपयोग गाइड और FAQ' },
                text: { en: 'Step-by-step instructions from first-time setup to daily Day Close and backups.', hi: 'पहले सेटअप से लेकर रोज़ के डे-क्लोज़ और बैकअप तक की गाइड।' },
                cta: { en: 'Read Guide', hi: 'गाइड पढ़ें' },
              },
              {
                to: '/about',
                icon: <Info size={20} />,
                amber: true,
                title: { en: 'About BillBook', hi: 'BillBook के बारे में' },
                text: { en: 'Our mission, who the app is designed for, and how offline-first storage works.', hi: 'हमारा उद्देश्य, किसके लिए बना है और ऑफलाइन-फर्स्ट आर्किटेक्चर।' },
                cta: { en: 'About Us', hi: 'हमारे बारे में' },
              },
              {
                to: '/privacy-policy',
                icon: <ShieldCheck size={20} />,
                amber: true,
                title: { en: 'Privacy Policy & Terms', hi: 'प्राइवेसी पॉलिसी और नियम' },
                text: { en: 'Transparent explanation of local data storage, permissions, and user controls.', hi: 'लोकल डेटा स्टोरेज, अनुमतियों और सुरक्षा की पूरी जानकारी।' },
                cta: { en: 'Read Policy', hi: 'पॉलिसी पढ़ें' },
              },
              {
                to: '/contact',
                icon: <Mail size={20} />,
                amber: true,
                title: { en: 'Official Contact', hi: 'आधिकारिक संपर्क' },
                text: { en: 'Official support email, phone number, support hours, and inquiry guidelines.', hi: 'सपोर्ट ईमेल, फोन नंबर, समय और संपर्क विवरण।' },
                cta: { en: 'Contact Details', hi: 'संपर्क विवरण' },
              },
            ].map((item, idx) => (
              <Reveal key={item.to} delay={idx * 45}>
                <TiltCard maxTilt={5} style={{ height: '100%', borderRadius: 'var(--radius-md)' }}>
                  <Link to={item.to} className="card card-link" style={{ height: '100%' }}>
                    <div className={`icon-box${item.amber ? ' amber' : ''}`}>{item.icon}</div>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.text)}</p>
                    <span className="card-arrow">
                      {t(item.cta)}
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Privacy & Offline Security Showcase */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="showcase-split">
              <TiltCard className="art-3d-frame" maxTilt={6}>
                <img
                  src={`${import.meta.env.BASE_URL}assets/security-3d.jpg`}
                  alt={t({
                    en: '3D illustration of frosted emerald security shield and gold padlock',
                    hi: 'सुरक्षा शील्ड और गोल्ड पैडलॉक का 3D इलस्ट्रेशन',
                  })}
                />
              </TiltCard>

              <div>
                <span className="pill">
                  <Lock size={13} />
                  {t({ en: 'Merchant Data Ownership', hi: 'डेटा का पूरा नियंत्रण' })}
                </span>
                <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', letterSpacing: '-0.025em', marginBottom: 14 }}>
                  {t({
                    en: 'Your ledger stays private, local, and under your lock',
                    hi: 'आपका खाता सुरक्षित, लोकल और आपके अपने लॉक में',
                  })}
                </h2>
                <p style={{ color: 'var(--ink-secondary)', fontSize: '1.02rem', marginBottom: 20 }}>
                  {t({
                    en: 'Records are stored locally on your device by default—with a 4-digit App Lock PIN, Recycle Bin recovery, and full JSON backup/restore anytime you choose.',
                    hi: 'डिफ़ॉल्ट रूप से पूरा डेटा आपके फोन में रहता है—4-अंकों के PIN लॉक, रीसायकल बिन और कभी भी JSON बैकअप/रिस्टोर की सुविधा के साथ।',
                  })}
                </p>
                <div className="btn-row" style={{ marginBottom: 0 }}>
                  <Link to="/privacy-policy" className="btn btn-primary">
                    {t({ en: 'Read Privacy Policy', hi: 'प्राइवेसी पॉलिसी पढ़ें' })}
                    <ArrowRight size={16} />
                  </Link>
                  <Link to="/about" className="btn btn-secondary">
                    {t({ en: 'About Architecture', hi: 'आर्किटेक्चर जानें' })}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Practical for Counter Use — Interactive Tabs Spotlight */}
      <section id="highlights" className="section section-alt practical-section">
        <div className="container">
          <Reveal>
            <div className="section-header practical-header">
              <h2>
                {t({ en: 'What Makes the App Practical for Counter Use', hi: 'दुकान के काउंटर के लिए खास' })}
              </h2>
              <p>
                {t({
                  en: 'Tap a highlight below to see how BillBook fits real Indian retail workflows.',
                  hi: 'नीचे किसी भी टैब पर टैप करके जानें BillBook भारतीय दुकानों में कैसे मदद करता है।',
                })}
              </p>
            </div>
          </Reveal>

          <Reveal delay={50}>
            <div className="spotlight-shell">
              <div
                className="spotlight-tabs"
                role="tablist"
                aria-label={t({ en: 'Counter highlights', hi: 'काउंटर हाइलाइट्स' })}
              >
                {practicalTabs.map((item, idx) => {
                  const Icon = item.icon
                  const isActive = idx === activeTab
                  return (
                    <button
                      key={item.id}
                      id={`spotlight-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`spotlight-panel-${item.id}`}
                      className={`spotlight-tab${isActive ? ' active' : ''}`}
                      onClick={() => setActiveTab(idx)}
                    >
                      <Icon size={15} />
                      <span>{t(item.tabLabel)}</span>
                    </button>
                  )
                })}
              </div>

              <div
                key={activeItem.id}
                id={`spotlight-panel-${activeItem.id}`}
                role="tabpanel"
                aria-labelledby={`spotlight-tab-${activeItem.id}`}
                className={`spotlight-panel ${activeItem.accent}`}
              >
                <div className="spotlight-main">
                  <div className="spotlight-eyebrow">
                    <span className={`spotlight-icon ${activeItem.accent}`}>
                      <ActiveIcon size={18} />
                    </span>
                    <span className="spotlight-eyebrow-text">{t(activeItem.eyebrow)}</span>
                  </div>
                  <h3>{t(activeItem.title)}</h3>
                  <p className="spotlight-desc">{t(activeItem.text)}</p>

                  <ul className="spotlight-points">
                    {activeItem.points.map((pt, i) => (
                      <li key={i}>
                        <CheckCircle2 size={16} />
                        <span>{t(pt)}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={activeItem.ctaTo} className="spotlight-cta">
                    <span>{t(activeItem.ctaLabel)}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>

                <div className={`spotlight-stat-band ${activeItem.accent}`}>
                  <div className="spotlight-stat-value">{activeItem.stat}</div>
                  <div className="spotlight-stat-label">{t(activeItem.statLabel)}</div>
                  <div className="spotlight-progress" aria-hidden="true">
                    {practicalTabs.map((item, idx) => (
                      <span
                        key={item.id}
                        className={idx === activeTab ? 'active' : ''}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
