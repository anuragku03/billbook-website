import React from 'react'
import { Clock, Globe, Info, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

export function ContactPage() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">{t({ en: 'Official Contact', hi: 'आधिकारिक संपर्क' })}</span>
          <h1>{t({ en: 'Contact & Support Details', hi: 'संपर्क और सहायता विवरण' })}</h1>
          <p>
            {t({
              en: 'Reach the official BillBook / KhataX team for product information, documentation corrections, privacy requests, or partnership inquiries.',
              hi: 'ऐप की जानकारी, डॉक्यूमेंटेशन सुधार, प्राइवेसी अनुरोध या पार्टनरशिप पूछताछ के लिए आधिकारिक टीम से संपर्क करें।',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 24 }}>
          <div className="amber-banner">
            <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              {t({
                en: 'Note for Publisher: Contact email, phone, WhatsApp number, and office address are currently placeholder values stored centrally in src/data/siteConfig.js. Update that single file before publishing publicly.',
                hi: 'पब्लिशर के लिए नोट: ईमेल, फोन, WhatsApp नंबर और ऑफिस का पता अभी src/data/siteConfig.js में प्लेसहोल्डर के रूप में रखे गए हैं। लाइव करने से पहले उस एक फ़ाइल में असली विवरण अपडेट करें।',
              })}
            </span>
          </div>

          <div className="grid-3">
            <article className="card">
              <div className="icon-box"><Mail size={20} /></div>
              <h3>{t({ en: 'Support Email', hi: 'सपोर्ट ईमेल' })}</h3>
              <p>
                <a href={`mailto:${siteConfig.supportEmail}`} style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p style={{ fontSize: '0.86rem' }}>
                {t({ en: 'Privacy inquiries:', hi: 'प्राइवेसी संबंधी ईमेल:' })} {siteConfig.privacyEmail}
              </p>
            </article>

            <article className="card">
              <div className="icon-box"><Phone size={20} /></div>
              <h3>{t({ en: 'Phone / Call', hi: 'फोन / कॉल' })}</h3>
              <p style={{ fontWeight: 600, color: 'var(--ink)' }}>{siteConfig.supportPhone}</p>
              <p style={{ fontSize: '0.86rem' }}>
                {t({ en: 'Official helpline during support hours.', hi: 'सहायता समय के दौरान आधिकारिक हेल्पलाइन।' })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box amber"><MessageSquare size={20} /></div>
              <h3>{t({ en: 'WhatsApp Support', hi: 'WhatsApp सपोर्ट' })}</h3>
              <p style={{ fontWeight: 600, color: 'var(--ink)' }}>{siteConfig.whatsappNumber}</p>
              <p style={{ fontSize: '0.86rem' }}>
                {t({ en: 'Share app version and screenshots for faster help.', hi: 'तेज़ सहायता के लिए ऐप वर्ज़न और स्क्रीनशॉट भेजें।' })}
              </p>
            </article>

            <article className="card">
              <div className="icon-box"><MapPin size={20} /></div>
              <h3>{t({ en: 'Office Address', hi: 'ऑफिस का पता' })}</h3>
              <p>{siteConfig.officeAddress}</p>
            </article>

            <article className="card">
              <div className="icon-box"><Clock size={20} /></div>
              <h3>{t({ en: 'Support Hours', hi: 'सहायता समय' })}</h3>
              <p>{t(siteConfig.supportHours)}</p>
            </article>

            <article className="card">
              <div className="icon-box amber"><Globe size={20} /></div>
              <h3>{t({ en: 'Official Links', hi: 'आधिकारिक लिंक' })}</h3>
              <p>
                <a href={siteConfig.social.github} target="_blank" rel="noreferrer" style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                  App Repository →
                </a>
              </p>
              <p>
                <a href={siteConfig.social.websiteRepo} target="_blank" rel="noreferrer" style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                  Website Repository →
                </a>
              </p>
            </article>
          </div>

          <div className="doc-block">
            <h2>{t({ en: 'Before You Reach Out', hi: 'संपर्क करने से पहले' })}</h2>
            <ul className="check-list" style={{ marginTop: 10 }}>
              <li><span>• {t({ en: 'Include your Android version and BillBook app version (visible in More → Settings).', hi: 'अपना Android वर्ज़न और BillBook ऐप वर्ज़न शामिल करें।' })}</span></li>
              <li><span>• {t({ en: 'Never send sensitive PINs, passwords, or private customer ledgers over email or chat.', hi: 'ईमेल या चैट पर कभी भी अपना PIN, पासवर्ड या ग्राहकों का निजी डेटा न भेजें।' })}</span></li>
              <li><span>• {t({ en: 'For privacy or data deletion requests, mention the app package ID:', hi: 'प्राइवेसी या डेटा डिलीट अनुरोध में यह पैकेज ID लिखें:' })} <span className="code-chip">{siteConfig.appPackage}</span></span></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
