import React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  FileText,
  Info,
  Mail,
  ShieldCheck,
  Smartphone,
  Sparkles,
  WifiOff,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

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

          <div className="hero-card">
            <h3 style={{ marginBottom: 14 }}>
              {t({ en: 'At a Glance', hi: 'एक नज़र में' })}
            </h3>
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
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', margin: '14px 0 0' }}>
              {t({ en: 'Android Package:', hi: 'Android पैकेज:' })}{' '}
              <span className="code-chip">{siteConfig.appPackage}</span>
            </p>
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
            <Link to="/features" className="card card-link">
              <div className="icon-box">
                <Sparkles size={20} />
              </div>
              <h3>{t({ en: 'Features & Services', hi: 'फीचर्स और सेवाएं' })}</h3>
              <p>
                {t({
                  en: 'Complete list of all 8 service modules provided inside the mobile application.',
                  hi: 'मोबाइल ऐप में दी जाने वाली सभी 8 सेवाओं की पूरी सूची।',
                })}
              </p>
            </Link>

            <Link to="/screens" className="card card-link">
              <div className="icon-box">
                <Smartphone size={20} />
              </div>
              <h3>{t({ en: 'Screens Guide', hi: 'स्क्रीन्स गाइड' })}</h3>
              <p>
                {t({
                  en: 'Screen-by-screen walkthrough of Onboarding, Home, Bills, Khata, Cashbook, Stock, and Reports.',
                  hi: 'ऐप की हर स्क्रीन का विस्तार से परिचय और मुख्य बटन।',
                })}
              </p>
            </Link>

            <Link to="/usage" className="card card-link">
              <div className="icon-box">
                <BookOpen size={20} />
              </div>
              <h3>{t({ en: 'Usage Guide & FAQ', hi: 'उपयोग गाइड और FAQ' })}</h3>
              <p>
                {t({
                  en: 'Step-by-step instructions from first-time setup to daily Day Close and backups.',
                  hi: 'पहले सेटअप से लेकर रोज़ के डे-क्लोज़ और बैकअप तक की गाइड।',
                })}
              </p>
            </Link>

            <Link to="/about" className="card card-link">
              <div className="icon-box amber">
                <Info size={20} />
              </div>
              <h3>{t({ en: 'About BillBook', hi: 'BillBook के बारे में' })}</h3>
              <p>
                {t({
                  en: 'Our mission, who the app is designed for, and how offline-first storage works.',
                  hi: 'हमारा उद्देश्य, किसके लिए बना है और ऑफलाइन-फर्स्ट आर्किटेक्चर।',
                })}
              </p>
            </Link>

            <Link to="/privacy-policy" className="card card-link">
              <div className="icon-box amber">
                <ShieldCheck size={20} />
              </div>
              <h3>{t({ en: 'Privacy Policy & Terms', hi: 'प्राइवेसी पॉलिसी और नियम' })}</h3>
              <p>
                {t({
                  en: 'Transparent explanation of local data storage, permissions, and user controls.',
                  hi: 'लोकल डेटा स्टोरेज, अनुमतियों और सुरक्षा की पूरी जानकारी।',
                })}
              </p>
            </Link>

            <Link to="/contact" className="card card-link">
              <div className="icon-box amber">
                <Mail size={20} />
              </div>
              <h3>{t({ en: 'Official Contact', hi: 'आधिकारिक संपर्क' })}</h3>
              <p>
                {t({
                  en: 'Official support email, phone number, support hours, and inquiry guidelines.',
                  hi: 'सपोर्ट ईमेल, फोन नंबर, समय और संपर्क विवरण।',
                })}
              </p>
            </Link>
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
            {[
              {
                icon: <WifiOff size={19} />,
                title: { en: 'Works Offline', hi: 'बिना इंटरनेट काम करे' },
                text: { en: 'Local Room database keeps billing and ledgers instant even with zero signal.', hi: 'लोकल Room डेटाबेस से नेटवर्क के बिना भी तेज़ काम।' },
              },
              {
                icon: <FileText size={19} />,
                title: { en: 'GST & Non-GST', hi: 'GST और Non-GST' },
                text: { en: 'Switch bill types, print 2-inch thermal receipts, and export GSTR JSON.', hi: 'बिल प्रकार बदलें, 2-इंच थर्मल प्रिंट और GSTR JSON एक्सपोर्ट।' },
              },
              {
                icon: <ShieldCheck size={19} />,
                title: { en: 'Data Ownership', hi: 'आपका डेटा आपके पास' },
                text: { en: 'Export JSON backups anytime, use Recycle Bin, and lock with a 4-digit PIN.', hi: 'कभी भी JSON बैकअप लें, रीसायकल बिन और 4-अंकों का PIN लॉक।' },
              },
              {
                icon: <Sparkles size={19} />,
                title: { en: 'Voice & OCR', hi: 'बोलकर बिल व OCR' },
                text: { en: 'Draft bills by speaking or scan supplier purchase bills with OCR review.', hi: 'बोलकर बिल बनाएं या खरीद बिल को OCR से स्कैन करें।' },
              },
            ].map((item, idx) => (
              <div className="card paper" key={idx}>
                <div className="icon-box">{item.icon}</div>
                <h3>{t(item.title)}</h3>
                <p>{t(item.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
