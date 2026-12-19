import React, { useEffect, useRef, useState } from 'react'
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Globe,
  Info,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

export function ContactPage() {
  const { t } = useLanguage()
  const [copiedKey, setCopiedKey] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async (key, text) => {
    let copied = false
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        copied = true
      }
    } catch {
      copied = false
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        copied = document.execCommand('copy')
        document.body.removeChild(textarea)
      } catch {
        copied = false
      }
    }

    if (copied) {
      setCopiedKey(key)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopiedKey(null), 2000)
    }
  }

  const renderCopyButton = (key, value) => {
    const isCopied = copiedKey === key
    return (
      <button
        type="button"
        className={`copy-btn${isCopied ? ' copied' : ''}`}
        onClick={() => handleCopy(key, value)}
        aria-label={
          isCopied
            ? t({ en: `Copied ${value}`, hi: `${value} कॉपी हो गया` })
            : t({ en: `Copy ${value}`, hi: `${value} कॉपी करें` })
        }
      >
        {isCopied ? <Check size={14} /> : <Copy size={14} />}
        <span>{isCopied ? t({ en: 'Copied!', hi: 'कॉपी हो गया!' }) : t({ en: 'Copy', hi: 'कॉपी' })}</span>
      </button>
    )
  }

  const checklist = [
    {
      en: 'Include your Android version and BillBook app version (visible in More → Settings).',
      hi: 'अपना Android वर्ज़न और BillBook ऐप वर्ज़न शामिल करें (More → Settings में उपलब्ध)।',
    },
    {
      en: 'Describe the screen or workflow (for example: Billing, Parties, Collection Hub, or GST Export).',
      hi: 'उस स्क्रीन या फीचर का नाम लिखें जहाँ मदद चाहिए (जैसे Billing, Parties, Collection Hub या GST Export)।',
    },
    {
      en: 'Never send sensitive PINs, passwords, or private customer ledgers over email or chat.',
      hi: 'ईमेल या चैट पर कभी भी अपना PIN, पासवर्ड या ग्राहकों का निजी डेटा न भेजें।',
    },
    {
      en: 'For privacy or data deletion requests, mention your registered shop name and app version.',
      hi: 'प्राइवेसी या डेटा डिलीट अनुरोध में अपनी दुकान का नाम और ऐप वर्ज़न लिखें।',
    },
  ]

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
          {/* Publisher Note Banner */}
          <div className="amber-banner" role="note">
            <Info size={18} style={{ flexShrink: 0, marginTop: 2, color: 'var(--amber-dark)' }} />
            <span>
              <strong>{t({ en: 'Note for Publisher:', hi: 'पब्लिशर के लिए नोट:' })}</strong>{' '}
              {t({
                en: 'Contact email, phone, WhatsApp number, and office address are currently placeholder values stored centrally in src/data/siteConfig.js. Update that single file before publishing publicly.',
                hi: 'ईमेल, फोन, WhatsApp नंबर और ऑफिस का पता अभी src/data/siteConfig.js में प्लेसहोल्डर के रूप में रखे गए हैं। लाइव करने से पहले उस एक फ़ाइल में असली विवरण अपडेट करें।',
              })}
            </span>
          </div>

          {/* 6 Contact Cards */}
          <div className="grid-3">
            <article className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div className="icon-box"><Mail size={20} /></div>
                {renderCopyButton('supportEmail', siteConfig.supportEmail)}
              </div>
              <h3>{t({ en: 'Support Email', hi: 'सपोर्ट ईमेल' })}</h3>
              <p>
                <a href={`mailto:${siteConfig.supportEmail}`} style={{ color: 'var(--trust-green)', fontWeight: 600, wordBreak: 'break-word' }}>
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p style={{ fontSize: '0.86rem' }}>
                {t({ en: 'General product help and documentation questions.', hi: 'सामान्य सहायता और डॉक्यूमेंटेशन संबंधी प्रश्न।' })}
              </p>
            </article>

            <article className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div className="icon-box"><ShieldCheck size={20} /></div>
                {renderCopyButton('privacyEmail', siteConfig.privacyEmail)}
              </div>
              <h3>{t({ en: 'Privacy Email', hi: 'प्राइवेसी ईमेल' })}</h3>
              <p>
                <a href={`mailto:${siteConfig.privacyEmail}`} style={{ color: 'var(--trust-green)', fontWeight: 600, wordBreak: 'break-word' }}>
                  {siteConfig.privacyEmail}
                </a>
              </p>
              <p style={{ fontSize: '0.86rem' }}>
                {t({ en: 'Privacy policy, permissions, and data deletion requests.', hi: 'प्राइवेसी पॉलिसी, अनुमतियों और डेटा डिलीट अनुरोधों के लिए।' })}
              </p>
            </article>

            <article className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div className="icon-box"><Phone size={20} /></div>
                {renderCopyButton('supportPhone', siteConfig.supportPhone)}
              </div>
              <h3>{t({ en: 'Phone / Call', hi: 'फोन / कॉल' })}</h3>
              <p style={{ fontWeight: 600, color: 'var(--ink)' }}>{siteConfig.supportPhone}</p>
              <p style={{ fontSize: '0.86rem' }}>
                {t({ en: 'Official helpline during support hours.', hi: 'सहायता समय के दौरान आधिकारिक हेल्पलाइन।' })}
              </p>
            </article>

            <article className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div className="icon-box amber"><MessageSquare size={20} /></div>
                {renderCopyButton('whatsappNumber', siteConfig.whatsappNumber)}
              </div>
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
          </div>

          {/* Official Links Card */}
          <div className="doc-block" style={{ padding: '20px 26px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="icon-box amber"><Globe size={20} /></div>
                <div>
                  <h3 style={{ marginBottom: 2 }}>{t({ en: 'Official Links', hi: 'आधिकारिक लिंक' })}</h3>
                  <p style={{ marginBottom: 0, fontSize: '0.88rem' }}>
                    {t({ en: 'Source repositories and public documentation portals.', hi: 'सोर्स रिपॉज़िटरी और आधिकारिक डॉक्यूमेंटेशन पोर्टल।' })}
                  </p>
                </div>
              </div>
              <div className="btn-row" style={{ marginBottom: 0 }}>
                <a href={siteConfig.social.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  {t({ en: 'App Repository →', hi: 'ऐप रिपॉज़िटरी →' })}
                </a>
                <a href={siteConfig.social.websiteRepo} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  {t({ en: 'Website Repository →', hi: 'वेबसाइट रिपॉज़िटरी →' })}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Checklist */}
          <div className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Faster Replies', hi: 'तेज़ सहायता' })}</span>
            </div>
            <h2>{t({ en: 'Quick Inquiry Checklist', hi: 'संपर्क करने से पहले चेकलिस्ट' })}</h2>
            <p style={{ marginBottom: 14 }}>
              {t({
                en: 'Sharing these quick details helps us understand your question without back-and-forth messages.',
                hi: 'इन छोटी जानकारियों को साथ भेजने से हमें आपकी समस्या जल्दी समझने में मदद मिलती है।',
              })}
            </p>
            <ul className="check-list">
              {checklist.map((item) => (
                <li key={item.en}>
                  <CheckCircle2 size={16} />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
