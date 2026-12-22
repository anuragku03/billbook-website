import React from 'react'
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

const moduleLinks = [
  { num: '01', id: 'parties-khata', label: { en: 'Parties & Khata', hi: 'पार्टी और खाता' } },
  { num: '02', id: 'collection-reminders', label: { en: 'Reminders', hi: 'रिमाइंडर' } },
  { num: '03', id: 'billing-invoicing', label: { en: 'Billing & GST', hi: 'बिलिंग व GST' } },
  { num: '04', id: 'cashbook', label: { en: 'Cashbook', hi: 'कैशबुक' } },
  { num: '05', id: 'inventory-services', label: { en: 'Inventory', hi: 'इन्वेंटरी' } },
  { num: '06', id: 'reports-gst', label: { en: 'Reports', hi: 'रिपोर्ट्स' } },
  { num: '07', id: 'staff-profile-security', label: { en: 'Staff & Security', hi: 'स्टाफ व सुरक्षा' } },
  { num: '08', id: 'addons-ecosystem', label: { en: 'Add-Ons', hi: 'ऐड-ऑन' } },
]

export function HomePage() {
  const { t } = useLanguage()

  return (
    <>
      {/* Flagship Deep Emerald 3D Hero */}
      <section className="hero">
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
              {/* Front center: Static authentic Android phone UI */}
              <div
                className="hero-phone"
                aria-label={t({
                  en: 'BillBook mobile app interface preview',
                  hi: 'BillBook मोबाइल ऐप इंटरफेस प्रीव्यू',
                })}
              >
                <div className="hero-phone-speaker" />
                <div className="hero-phone-screen">
                  <div className="hp-status">
                    <span>9:41</span>
                    <span className="hp-offline-dot">● {t({ en: 'Offline', hi: 'ऑफलाइन' })}</span>
                  </div>

                  <div className="hp-topbar">
                    <div>
                      <div className="hp-shop">{t({ en: 'Shree Kirana Store ▾', hi: 'श्री किराना स्टोर ▾' })}</div>
                      <div className="hp-shop-sub">{t({ en: 'Counter Dashboard', hi: 'काउंटर डैशबोर्ड' })}</div>
                    </div>
                    <span className="hp-avatar">₹</span>
                  </div>

                  <div className="hp-kpi-card">
                    <div className="hp-kpi-label">{t({ en: "Today's Sales", hi: 'आज की बिक्री' })}</div>
                    <div className="hp-kpi-value">₹18,450</div>
                    <div className="hp-split">
                      <div className="hp-split-box cash">
                        <span>{t({ en: 'Cash', hi: 'नकद' })}</span>
                        <strong>₹12,200</strong>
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
                    <div className="hp-act primary">{t({ en: '+ Bill', hi: '+ बिल' })}</div>
                    <div className="hp-act">{t({ en: 'Voice', hi: 'बोलकर' })}</div>
                    <div className="hp-act">{t({ en: 'Khata', hi: 'खाता' })}</div>
                  </div>

                  <div className="hp-list">
                    <div className="hp-list-title">{t({ en: 'Recent Entries', hi: 'हाल की एंट्री' })}</div>
                    <div className="hp-item">
                      <div>
                        <strong>{t({ en: 'Sale Bill #108', hi: 'सेल बिल #108' })}</strong>
                        <span>{t({ en: 'Cash · Auto-synced', hi: 'नकद · ऑटो-सिंक' })}</span>
                      </div>
                      <span className="hp-amt green">+₹1,240</span>
                    </div>
                    <div className="hp-item">
                      <div>
                        <strong>{t({ en: 'Ramesh Traders', hi: 'रमेश ट्रेडर्स' })}</strong>
                        <span>{t({ en: 'Udhaar · Reminder set', hi: 'उधार · रिमाइंडर सेट' })}</span>
                      </div>
                      <span className="hp-amt red">₹3,500</span>
                    </div>
                  </div>

                  <div className="hp-bottom-nav" aria-hidden="true">
                    <span className="active">{t({ en: 'Home', hi: 'होम' })}</span>
                    <span>{t({ en: 'Bills', hi: 'बिल' })}</span>
                    <span>{t({ en: 'Khata', hi: 'खाता' })}</span>
                    <span>{t({ en: 'Items', hi: 'आइटम' })}</span>
                  </div>
                </div>
              </div>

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
            <div className="stat-value">8</div>
            <div className="stat-label">{t({ en: 'Core Feature Modules', hi: 'मुख्य फीचर मॉड्यूल' })}</div>
          </div>
          <div className="kpi-item">
            <div className="stat-value">13+</div>
            <div className="stat-label">{t({ en: 'Documented App Screens', hi: 'डॉक्यूमेंटेड ऐप स्क्रीन्स' })}</div>
          </div>
          <div className="kpi-item">
            <div className="stat-value">{siteConfig.supportedLanguagesCount}</div>
            <div className="stat-label">{t({ en: 'Indian Languages + Hinglish', hi: 'भारतीय भाषाएँ + Hinglish' })}</div>
          </div>
          <div className="kpi-item">
            <div className="stat-value">3</div>
            <div className="stat-label">{t({ en: 'Invoice Formats & BT Print', hi: 'इनवॉइस फॉर्मेट व प्रिंट' })}</div>
          </div>
        </div>
      </div>

      {/* Core Modules Quick Strip */}
      <section className="section" style={{ paddingBottom: 24 }}>
        <div className="container">
          <Reveal>
            <p
              style={{
                fontSize: '0.78rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--ink-muted)',
                marginBottom: 12,
              }}
            >
              {t({ en: 'Core App Modules', hi: 'मुख्य ऐप मॉड्यूल' })}
            </p>
            <div className="modules-strip">
              {moduleLinks.map((m) => (
                <Link key={m.id} to={`/features#${m.id}`} className="module-pill">
                  <span>{m.num}</span>
                  {t(m.label)}
                </Link>
              ))}
              <Link to="/features" className="module-pill" style={{ borderColor: 'var(--trust-green)', color: 'var(--trust-green-dark)' }}>
                {t({ en: 'View all 8 modules →', hi: 'सभी 8 मॉड्यूल देखें →' })}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3D Billing & Thermal Print Showcase */}
      <section className="section">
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
      <section className="section section-alt bento-section">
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

      {/* Browse Official Documentation */}
      <section className="section section-alt">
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

      {/* Practical for Counter Use */}
      <section className="section section-alt practical-section">
        <div className="container">
          <Reveal>
            <div className="section-header practical-header">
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
          </Reveal>
          <Reveal delay={60}>
            <div className="practical-grid">
              {[
                {
                  num: '01',
                  icon: <WifiOff size={17} />,
                  accent: 'green',
                  title: { en: 'Works Offline', hi: 'बिना इंटरनेट काम करे' },
                  text: { en: 'Local DB keeps billing & ledgers instant with zero signal.', hi: 'नेटवर्क के बिना भी बिलिंग और खाता एकदम तेज़।' },
                },
                {
                  num: '02',
                  icon: <FileText size={17} />,
                  accent: 'amber',
                  title: { en: 'GST & Non-GST', hi: 'GST और Non-GST' },
                  text: { en: 'Switch bill types, 2-inch thermal print & GSTR JSON.', hi: 'बिल टाइप बदलें, 2-इंच प्रिंट व GSTR JSON।' },
                },
                {
                  num: '03',
                  icon: <ShieldCheck size={17} />,
                  accent: 'green',
                  title: { en: 'Data Ownership', hi: 'आपका डेटा आपके पास' },
                  text: { en: 'JSON backups, Recycle Bin & 4-digit App Lock PIN.', hi: 'JSON बैकअप, रीसायकल बिन व 4-अंकों का PIN लॉक।' },
                },
                {
                  num: '04',
                  icon: <Sparkles size={17} />,
                  accent: 'amber',
                  title: { en: 'Voice & OCR', hi: 'बोलकर बिल व OCR' },
                  text: { en: 'Draft bills by voice or scan supplier bills with OCR.', hi: 'बोलकर बिल बनाएं या खरीद बिल OCR से स्कैन करें।' },
                },
              ].map((item) => (
                <div key={item.num} className="practical-tile">
                  <div className="practical-tile-top">
                    <span className={`practical-icon ${item.accent}`}>{item.icon}</span>
                    <span className="practical-num">{item.num}</span>
                  </div>
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.text)}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
