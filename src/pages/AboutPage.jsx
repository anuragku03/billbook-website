import React from 'react'
import { Link } from 'react-router-dom'
import { Database, ShieldCheck, Smartphone, Users } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

export function AboutPage() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">{t({ en: 'About', hi: 'परिचय' })}</span>
          <h1>{t({ en: `About ${siteConfig.brandName}`, hi: `${siteConfig.brandName} के बारे में` })}</h1>
          <p>
            {t({
              en: 'Built to make daily billing, udhaar tracking, inventory, and GST reporting effortless for Indian shopkeepers—even without reliable internet.',
              hi: 'भारतीय दुकानदारों के लिए रोज़ाना की बिलिंग, उधार हिसाब, इन्वेंटरी और GST रिपोर्टिंग को आसान बनाने के लिए बनाया गया—बिना इंटरनेट के भी।',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 24 }}>
          <div className="grid-2">
            <article className="card">
              <div className="icon-box"><Smartphone size={20} /></div>
              <h3>{t({ en: 'Our Mission', hi: 'हमारा उद्देश्य' })}</h3>
              <p>
                {t({
                  en: 'Small and medium merchants across India need simple counter tools that work in their own language, never stall during network drops, and keep full ownership of business records on the device.',
                  hi: 'भारत के छोटे और मध्यम दुकानदारों को ऐसे सरल टूल्स की ज़रूरत है जो उनकी अपनी भाषा में काम करें, नेटवर्क न होने पर रुकें नहीं, और उनके डेटा का नियंत्रण उन्हीं के पास रखें।',
                })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box"><Database size={20} /></div>
              <h3>{t({ en: 'Offline-First Architecture', hi: 'ऑफलाइन-फर्स्ट आर्किटेक्चर' })}</h3>
              <p>
                {t({
                  en: 'The Android app uses a local Room (SQLite) database with non-destructive migrations, Jetpack Compose UI, and local PDF/CSV/JSON generators. Optional cloud backup, staff access, and SMS gateway integrations use configurable endpoints with full offline fallback.',
                  hi: 'Android ऐप में लोकल Room (SQLite) डेटाबेस, Jetpack Compose UI और लोकल PDF/CSV/JSON जनरेटर हैं। वैकल्पिक क्लाउड बैकअप, स्टाफ एक्सेस और SMS इंटीग्रेशन ऑफलाइन फ़ॉलबैक के साथ कॉन्फ़िगरेबल हैं।',
                })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box amber"><Users size={20} /></div>
              <h3>{t({ en: 'Who It Is Built For', hi: 'यह किसके लिए बनाया गया है' })}</h3>
              <p>
                {t({
                  en: 'Kirana stores, general stores, medical shops, salons & parlours, coaching centers, clinics, wholesalers, and independent service providers across India.',
                  hi: 'किराना स्टोर, जनरल स्टोर, मेडिकल शॉप, सैलून/पार्लर, कोचिंग सेंटर, क्लिनिक, होलसेलर और सर्विस प्रोवाइडर्स।',
                })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box amber"><ShieldCheck size={20} /></div>
              <h3>{t({ en: 'About This Website', hi: 'इस वेबसाइट के बारे में' })}</h3>
              <p>
                {t({
                  en: 'This React multi-page website serves strictly as the official public information, documentation, privacy policy, and contact portal for the mobile app.',
                  hi: 'यह React मल्टी-पेज वेबसाइट केवल मोबाइल ऐप की आधिकारिक जानकारी, डॉक्यूमेंटेशन, प्राइवेसी पॉलिसी और संपर्क पोर्टल के रूप में कार्य करती है।',
                })}
              </p>
            </article>
          </div>

          <div className="doc-block">
            <h2>{t({ en: 'Application & Publisher Details', hi: 'एप्लिकेशन और पब्लिशर विवरण' })}</h2>
            <div className="table-wrap" style={{ marginTop: 14 }}>
              <table className="docs-table">
                <tbody>
                  <tr>
                    <th>{t({ en: 'Application Name', hi: 'एप्लिकेशन नाम' })}</th>
                    <td>{siteConfig.brandName}</td>
                  </tr>
                  <tr>
                    <th>{t({ en: 'Android Package ID', hi: 'Android पैकेज ID' })}</th>
                    <td><span className="code-chip">{siteConfig.appPackage}</span></td>
                  </tr>
                  <tr>
                    <th>{t({ en: 'Developer / Publisher', hi: 'डेवलपर / पब्लिशर' })}</th>
                    <td>{siteConfig.companyName} — {siteConfig.developerName}</td>
                  </tr>
                  <tr>
                    <th>{t({ en: 'Documentation Version', hi: 'डॉक्यूमेंटेशन संस्करण' })}</th>
                    <td>{siteConfig.appVersion} ({siteConfig.lastUpdated})</td>
                  </tr>
                  <tr>
                    <th>{t({ en: 'Platform', hi: 'प्लेटफ़ॉर्म' })}</th>
                    <td>Android (Kotlin + Jetpack Compose + Room)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="btn-row" style={{ marginTop: 18, marginBottom: 0 }}>
              <Link to="/privacy-policy" className="btn btn-secondary">
                {t({ en: 'Read Privacy Policy', hi: 'प्राइवेसी पॉलिसी पढ़ें' })}
              </Link>
              <Link to="/contact" className="btn btn-primary">
                {t({ en: 'Contact Us', hi: 'संपर्क करें' })}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
