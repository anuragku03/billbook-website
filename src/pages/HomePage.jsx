import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  BellRing,
  BookOpen,
  FileText,
  Info,
  Mail,
  Mic,
  Package,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
  WifiOff,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

const quickModules = [
  {
    id: 'parties-khata',
    num: '01',
    icon: Users,
    label: { en: 'Parties & Khata', hi: 'पार्टी और खाता' },
  },
  {
    id: 'collection-reminders',
    num: '02',
    icon: BellRing,
    label: { en: 'Collection & QR', hi: 'कलेक्शन और QR' },
  },
  {
    id: 'billing-invoicing',
    num: '03',
    icon: ReceiptText,
    label: { en: 'GST Billing', hi: 'GST बिलिंग' },
  },
  {
    id: 'cashbook',
    num: '04',
    icon: Wallet,
    label: { en: 'Cashbook (Galla)', hi: 'कैशबुक (गल्ला)' },
  },
  {
    id: 'inventory-services',
    num: '05',
    icon: Package,
    label: { en: 'Stock & Services', hi: 'स्टॉक और सेवाएं' },
  },
  {
    id: 'reports-gst',
    num: '06',
    icon: BarChart3,
    label: { en: 'Reports & GSTR', hi: 'रिपोर्ट और GSTR' },
  },
  {
    id: 'staff-profile-security',
    num: '07',
    icon: ShieldCheck,
    label: { en: 'Staff & Security', hi: 'स्टाफ और सुरक्षा' },
  },
  {
    id: 'addons-ecosystem',
    num: '08',
    icon: Sparkles,
    label: { en: 'Add-Ons', hi: 'ऐड-ऑन' },
  },
]

const docCards = [
  {
    to: '/features',
    icon: Sparkles,
    tone: 'green',
    title: { en: 'Features & Services', hi: 'फीचर्स और सेवाएं' },
    text: {
      en: 'Complete list of all 8 service modules provided inside the mobile application.',
      hi: 'मोबाइल ऐप में दी जाने वाली सभी 8 सेवाओं की पूरी सूची।',
    },
    cta: { en: 'Explore modules', hi: 'मॉड्यूल देखें' },
  },
  {
    to: '/screens',
    icon: Smartphone,
    tone: 'green',
    title: { en: 'Screens Guide', hi: 'स्क्रीन्स गाइड' },
    text: {
      en: 'Screen-by-screen walkthrough of Onboarding, Home, Bills, Khata, Cashbook, Stock, and Reports.',
      hi: 'ऐप की हर स्क्रीन का विस्तार से परिचय और मुख्य बटन।',
    },
    cta: { en: 'View 13 screens', hi: '13 स्क्रीन्स देखें' },
  },
  {
    to: '/usage',
    icon: BookOpen,
    tone: 'green',
    title: { en: 'Usage Guide & FAQ', hi: 'उपयोग गाइड और FAQ' },
    text: {
      en: 'Step-by-step instructions from first-time setup to daily Day Close and backups.',
      hi: 'पहले सेटअप से लेकर रोज़ के डे-क्लोज़ और बैकअप तक की गाइड।',
    },
    cta: { en: 'Read guide', hi: 'गाइड पढ़ें' },
  },
  {
    to: '/about',
    icon: Info,
    tone: 'amber',
    title: { en: 'About BillBook', hi: 'BillBook के बारे में' },
    text: {
      en: 'Our mission, who the app is designed for, and how offline-first storage works.',
      hi: 'हमारा उद्देश्य, किसके लिए बना है और ऑफलाइन-फर्स्ट आर्किटेक्चर।',
    },
    cta: { en: 'Learn more', hi: 'अधिक जानें' },
  },
  {
    to: '/privacy-policy',
    icon: ShieldCheck,
    tone: 'amber',
    title: { en: 'Privacy Policy & Terms', hi: 'प्राइवेसी पॉलिसी और नियम' },
    text: {
      en: 'Transparent explanation of local data storage, permissions, and user controls.',
      hi: 'लोकल डेटा स्टोरेज, अनुमतियों और सुरक्षा की पूरी जानकारी।',
    },
    cta: { en: 'Review policy', hi: 'पॉलिसी देखें' },
  },
  {
    to: '/contact',
    icon: Mail,
    tone: 'amber',
    title: { en: 'Official Contact', hi: 'आधिकारिक संपर्क' },
    text: {
      en: 'Official support email, phone number, support hours, and inquiry guidelines.',
      hi: 'सपोर्ट ईमेल, फोन नंबर, समय और संपर्क विवरण।',
    },
    cta: { en: 'Contact team', hi: 'संपर्क करें' },
  },
]

const counterHighlights = [
  {
    icon: WifiOff,
    badge: { en: 'Zero Signal OK', hi: 'बिना नेटवर्क' },
    title: { en: 'Works Offline', hi: 'बिना इंटरनेट काम करे' },
    text: {
      en: 'Local Room database keeps billing and ledgers instant even when mobile data is off.',
      hi: 'लोकल Room डेटाबेस से नेटवर्क के बिना भी बिलिंग और खाता तुरंत चलता है।',
    },
  },
  {
    icon: FileText,
    badge: { en: '3 Formats', hi: '3 फॉर्मेट' },
    title: { en: 'GST & Non-GST', hi: 'GST और Non-GST' },
    text: {
      en: 'Switch bill types, print 2-inch thermal receipts via Bluetooth, and export GSTR JSON.',
      hi: 'बिल प्रकार बदलें, 2-इंच ब्लूटूथ थर्मल प्रिंट और GSTR JSON एक्सपोर्ट करें।',
    },
  },
  {
    icon: ShieldCheck,
    badge: { en: 'PIN + Backup', hi: 'PIN + बैकअप' },
    title: { en: 'Data Ownership', hi: 'आपका डेटा आपके पास' },
    text: {
      en: 'Export JSON backups anytime, restore from Recycle Bin, and lock the app with a 4-digit PIN.',
      hi: 'कभी भी JSON बैकअप लें, रीसायकल बिन से रिकवर करें और 4-अंकों का PIN लॉक लगाएं।',
    },
  },
  {
    icon: Sparkles,
    badge: { en: 'Hindi + English', hi: 'हिंदी + English' },
    title: { en: 'Voice & OCR', hi: 'बोलकर बिल व OCR' },
    text: {
      en: 'Draft sale bills by speaking or scan supplier purchase bills with on-device OCR review.',
      hi: 'बोलकर बिल बनाएं या सप्लायर के खरीद बिल को ऑन-डिवाइस OCR से स्कैन करें।',
    },
  },
]

export function HomePage() {
  const { t } = useLanguage()

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">
              <WifiOff size={14} />
              {t({
                en: 'Offline-First Android App Documentation',
                hi: 'ऑफलाइन-फर्स्ट Android ऐप डॉक्यूमेंटेशन',
              })}
            </span>
            <h1>
              {t({
                en: 'Everything you need to know about BillBook / KhataX',
                hi: 'BillBook / KhataX ऐप की पूरी आधिकारिक जानकारी',
              })}
            </h1>
            <p className="hero-subtitle">
              {t({
                en: 'BillBook / KhataX is an offline-first billing, GST invoicing, digital bahi-khata, cashbook, inventory, and reporting app built for Indian merchants. This website documents every feature, screen, usage workflow, privacy practice, and official contact channel.',
                hi: 'BillBook / KhataX भारतीय दुकानदारों के लिए बनाया गया ऑफलाइन-फर्स्ट बिलिंग, GST इनवॉइसिंग, डिजिटल बही-खाता, कैशबुक, इन्वेंटरी और रिपोर्टिंग ऐप है। यह वेबसाइट ऐप के सभी फीचर्स, स्क्रीन्स, उपयोग विधि, प्राइवेसी पॉलिसी और आधिकारिक संपर्क की जानकारी देती है।',
              })}
            </p>
            <div className="btn-row">
              <Link to="/features" className="btn btn-primary">
                {t({ en: 'Explore Features', hi: 'फीचर्स देखें' })}
                <ArrowRight size={17} />
              </Link>
              <Link to="/screens" className="btn btn-secondary">
                {t({ en: 'Screens Guide', hi: 'स्क्रीन्स गाइड' })}
              </Link>
              <Link to="/privacy-policy" className="btn btn-secondary">
                {t({ en: 'Privacy Policy', hi: 'प्राइवेसी पॉलिसी' })}
              </Link>
            </div>
            <div className="info-banner">
              <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {t({
                  en: 'Information Only: No billing, accounting, or payment service runs on this website. All merchant tools work exclusively inside the BillBook / KhataX Android application.',
                  hi: 'केवल जानकारी के लिए: इस वेबसाइट पर कोई बिलिंग, खाता या पेमेंट सेवा नहीं चलाई जाती। सभी सेवाएं केवल BillBook / KhataX Android ऐप के अंदर उपलब्ध हैं।',
                })}
              </span>
            </div>
          </div>

          <div className="hero-showcase" aria-label="BillBook overview and app statistics">
            <div className="phone-frame-lg" aria-hidden="true">
              <div className="phone-notch" />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.68rem',
                  color: 'var(--ink-muted)',
                  marginBottom: 8,
                  padding: '0 2px',
                  fontWeight: 600,
                }}
              >
                <span>09:41</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    background: 'var(--trust-green-soft)',
                    color: 'var(--trust-green-dark)',
                    padding: '2px 7px',
                    borderRadius: 999,
                    fontSize: '0.64rem',
                  }}
                >
                  <WifiOff size={10} />
                  {t({ en: 'Offline Ready', hi: 'ऑफलाइन रेडी' })}
                </span>
              </div>

              <div className="phone-bar">
                <span>{t({ en: 'Shree Kirana Store ▾', hi: 'श्री किराना स्टोर ▾' })}</span>
                <span>₹</span>
              </div>

              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: '10px 11px',
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    fontSize: '0.68rem',
                    color: 'var(--ink-muted)',
                    fontWeight: 600,
                    marginBottom: 2,
                  }}
                >
                  {t({ en: 'Today’s Sales (Sample Preview)', hi: 'आज की बिक्री (सैंपल प्रीव्यू)' })}
                </div>
                <div
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: 'var(--trust-green-dark)',
                    letterSpacing: '-0.02em',
                    marginBottom: 8,
                  }}
                >
                  ₹12,450
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  <div
                    style={{
                      background: 'var(--trust-green-soft)',
                      color: 'var(--on-trust-green-soft)',
                      borderRadius: 7,
                      padding: '5px 8px',
                      fontSize: '0.68rem',
                    }}
                  >
                    <div style={{ opacity: 0.8 }}>{t({ en: 'Cash', hi: 'नकद' })}</div>
                    <strong>₹8,200</strong>
                  </div>
                  <div
                    style={{
                      background: 'var(--amber-soft)',
                      color: '#451a03',
                      borderRadius: 7,
                      padding: '5px 8px',
                      fontSize: '0.68rem',
                    }}
                  >
                    <div style={{ opacity: 0.8 }}>{t({ en: 'Online / UPI', hi: 'ऑनलाइन / UPI' })}</div>
                    <strong>₹4,250</strong>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 5,
                  marginBottom: 4,
                }}
              >
                <span className="tag green" style={{ fontSize: '0.64rem', padding: '3px 7px', gap: 4 }}>
                  <ReceiptText size={10} />
                  {t({ en: 'New Bill', hi: 'नया बिल' })}
                </span>
                <span className="tag" style={{ fontSize: '0.64rem', padding: '3px 7px', gap: 4 }}>
                  <Mic size={10} />
                  {t({ en: 'Voice', hi: 'वॉइस' })}
                </span>
                <span className="tag" style={{ fontSize: '0.64rem', padding: '3px 7px', gap: 4 }}>
                  <QrCode size={10} />
                  {t({ en: 'UPI QR', hi: 'UPI QR' })}
                </span>
              </div>
            </div>

            <div className="hero-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 12,
                }}
              >
                <h3 style={{ marginBottom: 0 }}>
                  {t({ en: 'At a Glance', hi: 'एक नज़र में' })}
                </h3>
                <span className="tag green" style={{ fontSize: '0.72rem' }}>
                  {t({ en: 'Android App', hi: 'Android ऐप' })}
                </span>
              </div>
              <div className="stat-grid">
                <div className="stat-box">
                  <div className="stat-value">8</div>
                  <div className="stat-label">
                    {t({ en: 'Core Feature Modules', hi: 'मुख्य फीचर मॉड्यूल' })}
                  </div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">13+</div>
                  <div className="stat-label">
                    {t({ en: 'Documented App Screens', hi: 'डॉक्यूमेंटेड ऐप स्क्रीन्स' })}
                  </div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">{siteConfig.supportedLanguagesCount}</div>
                  <div className="stat-label">
                    {t({ en: 'Indian Languages + Hinglish', hi: 'भारतीय भाषाएँ + Hinglish' })}
                  </div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">3</div>
                  <div className="stat-label">
                    {t({ en: 'Invoice Formats & BT Print', hi: 'इनवॉइस फॉर्मेट व प्रिंट' })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        style={{
          background: 'var(--surface)',
          borderBottom: '1px solid var(--border)',
          padding: '18px 0',
        }}
        aria-label="Core modules quick strip"
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              marginBottom: 10,
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--ink-muted)',
                fontWeight: 700,
              }}
            >
              {t({ en: 'Core Modules Quick Strip', hi: 'मुख्य मॉड्यूल क्विक लिंक' })}
            </span>
            <Link
              to="/features"
              style={{
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--trust-green-dark)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              {t({ en: 'View all 8 modules', hi: 'सभी 8 मॉड्यूल देखें' })}
              <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {quickModules.map((mod) => {
              const Icon = mod.icon
              return (
                <Link
                  key={mod.id}
                  to={`/features#${mod.id}`}
                  className="filter-chip"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: '0.84rem',
                  }}
                >
                  <Icon size={14} style={{ color: 'var(--trust-green)' }} />
                  <span style={{ opacity: 0.65, fontWeight: 700 }}>{mod.num}</span>
                  <span>{t(mod.label)}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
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

          <div className="grid-3">
            {docCards.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.to} to={item.to} className="card card-link">
                  <div className={`icon-box${item.tone === 'amber' ? ' amber' : ''}`}>
                    <Icon size={20} />
                  </div>
                  <h3>{t(item.title)}</h3>
                  <p style={{ flex: 1 }}>{t(item.text)}</p>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: item.tone === 'amber' ? 'var(--amber-dark)' : 'var(--trust-green-dark)',
                      marginTop: 4,
                    }}
                  >
                    <span>{t(item.cta)}</span>
                    <ArrowRight size={15} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>
              {t({ en: 'What Makes the App Practical for Counter Use', hi: 'दुकान के काउंटर के लिए खास' })}
            </h2>
            <p>
              {t({
                en: 'Designed for real Indian retail workflows—kirana, general stores, medical shops, salons, and coaching centers.',
                hi: 'किराना, जनरल स्टोर, मेडिकल, सैलून और कोचिंग जैसे वास्तविक भारतीय व्यवसायों के लिए डिज़ाइन किया गया।',
              })}
            </p>
          </div>
          <div className="grid-4">
            {counterHighlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <div className="card paper" key={idx} style={{ gap: 12 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                    }}
                  >
                    <div className="icon-box">
                      <Icon size={19} />
                    </div>
                    <span className="tag green" style={{ fontSize: '0.72rem' }}>
                      {t(item.badge)}
                    </span>
                  </div>
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.text)}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
