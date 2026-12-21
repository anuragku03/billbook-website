import React, { useEffect, useState } from 'react'
import {
  CheckCircle2,
  HardDrive,
  ShieldCheck,
  ShieldOff,
  Trash2,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'
import { TiltCard } from '../components/TiltCard'

const sections = [
  { id: 'local-first', num: '01', label: { en: '1. Local-First Data', hi: '1. लोकल-फर्स्ट डेटा' } },
  { id: 'data-entered', num: '02', label: { en: '2. Data You Enter', hi: '2. आपका डेटा' } },
  { id: 'permissions', num: '03', label: { en: '3. Device Permissions', hi: '3. डिवाइस अनुमतियाँ' } },
  { id: 'external-sharing', num: '04', label: { en: '4. Optional Integrations', hi: '4. वैकल्पिक इंटीग्रेशन' } },
  { id: 'security-deletion', num: '05', label: { en: '5. Security & Deletion', hi: '5. सुरक्षा और डिलीट' } },
  { id: 'website-privacy', num: '06', label: { en: '6. This Website', hi: '6. यह वेबसाइट' } },
  { id: 'privacy-contact', num: '07', label: { en: '7. Contact', hi: '7. संपर्क' } },
]

export function PrivacyPolicyPage() {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState(sections[0].id)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: 0 }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const promises = [
    {
      icon: HardDrive,
      tone: 'green',
      title: { en: 'Stored Locally', hi: 'लोकल स्टोरेज' },
      desc: {
        en: 'All bills, ledgers, and stock records stay inside your phone’s Room/SQLite storage by default.',
        hi: 'सभी बिल, खाता और स्टॉक रिकॉर्ड डिफ़ॉल्ट रूप से आपके फोन के लोकल डेटाबेस में रहते हैं।',
      },
    },
    {
      icon: ShieldOff,
      tone: 'amber',
      title: { en: 'No Data Selling', hi: 'डेटा बिक्री नहीं' },
      desc: {
        en: 'We never sell, rent, or trade merchant or customer information with third-party data brokers.',
        hi: 'हम आपका या आपके ग्राहकों का डेटा किसी भी तीसरे पक्ष को नहीं बेचते या साझा नहीं करते।',
      },
    },
    {
      icon: Trash2,
      tone: 'green',
      title: { en: 'Full Delete Control', hi: 'पूर्ण डिलीट नियंत्रण' },
      desc: {
        en: 'Export JSON backups anytime, use "Delete Khata" inside the app, or clear storage to erase everything.',
        hi: 'कभी भी JSON बैकअप लें, "Delete Khata" का उपयोग करें या ऐप स्टोरेज साफ़ करके पूरा डेटा हटाएं।',
      },
    },
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">
            <ShieldCheck size={14} />
            {t({ en: 'Last Updated:', hi: 'अंतिम अपडेट:' })} {siteConfig.lastUpdated}
          </span>
          <h1>{t({ en: 'Privacy Policy', hi: 'प्राइवेसी पॉलिसी' })}</h1>
          <p>
            {t({
              en: `This Privacy Policy explains how ${siteConfig.brandName} and this documentation website handle information.`,
              hi: `यह प्राइवेसी पॉलिसी बताती है कि ${siteConfig.brandName} और यह डॉक्यूमेंटेशन वेबसाइट जानकारी का उपयोग कैसे करते हैं।`,
            })}
          </p>
        </div>
      </section>

      <div className="container docs-layout">
        <aside className="docs-sidebar" aria-label={t({ en: 'Privacy sections', hi: 'प्राइवेसी अनुभाग' })}>
          <p className="docs-sidebar-title">{t({ en: 'Sections', hi: 'अनुभाग' })}</p>
          <nav className="docs-nav">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={activeId === section.id ? 'active' : undefined}
                onClick={() => setActiveId(section.id)}
              >
                {t(section.label)}
              </a>
            ))}
          </nav>
        </aside>

        <div className="docs-content">
          {/* At a Glance — Key Privacy Promises */}
          <section className="doc-block" aria-label={t({ en: 'At a glance privacy promises', hi: 'प्रमुख गोपनीयता वादे' })}>
            <div className="showcase-split" style={{ marginBottom: 20, gap: 24 }}>
              <div>
                <div className="doc-meta">
                  <span className="tag green">{t({ en: 'At a Glance', hi: 'एक नज़र में' })}</span>
                </div>
                <h2 style={{ marginBottom: 8 }}>
                  {t({ en: 'Key Privacy Promises', hi: 'प्रमुख गोपनीयता वादे' })}
                </h2>
                <p style={{ marginBottom: 0 }}>
                  {t({
                    en: 'Built offline-first so your business records stay private on your device under your full control.',
                    hi: 'ऑफलाइन-फर्स्ट आर्किटेक्चर ताकि आपके व्यापार का डेटा आपके अपने डिवाइस में सुरक्षित रहे।',
                  })}
                </p>
              </div>
              <TiltCard className="art-3d-frame" maxTilt={6} style={{ maxWidth: 260, justifySelf: 'end', width: '100%' }}>
                <img
                  src={`${import.meta.env.BASE_URL}assets/security-3d.jpg`}
                  alt={t({ en: '3D frosted emerald security shield', hi: '3D सुरक्षा शील्ड और पैडलॉक' })}
                />
              </TiltCard>
            </div>
            <div className="grid-3">
              {promises.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title.en} className="card paper" style={{ padding: 18 }}>
                    <div className={`icon-box${item.tone === 'amber' ? ' amber' : ''}`}>
                      <Icon size={18} />
                    </div>
                    <h3 style={{ fontSize: '0.98rem' }}>{t(item.title)}</h3>
                    <p style={{ fontSize: '0.88rem' }}>{t(item.desc)}</p>
                  </div>
                )
              })}
            </div>
          </section>

          <section id="local-first" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 01', hi: 'अनुभाग 01' })}</span>
              <span className="tag">{t({ en: 'Storage', hi: 'स्टोरेज' })}</span>
            </div>
            <h2>{t({ en: '1. Local-First Storage Model', hi: '1. लोकल-फर्स्ट स्टोरेज मॉडल' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'BillBook / KhataX is designed offline-first. By default, all business records—including shop profile, customers, suppliers, invoices, cashbook entries, inventory, staff records, and reports—are stored locally inside the encrypted Android app storage (Room/SQLite database) on your own device.',
                hi: 'BillBook / KhataX ऑफलाइन-फर्स्ट बनाया गया है। डिफ़ॉल्ट रूप से आपका सारा बिज़नेस डेटा (दुकान प्रोफ़ाइल, ग्राहक, सप्लायर, बिल, कैशबुक, स्टॉक, स्टाफ रिकॉर्ड और रिपोर्ट) आपके अपने डिवाइस के लोकल Room/SQLite डेटाबेस में सुरक्षित रहता है।',
              })}
            </p>
          </section>

          <section id="data-entered" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 02', hi: 'अनुभाग 02' })}</span>
              <span className="tag">{t({ en: 'Data Types', hi: 'डेटा प्रकार' })}</span>
            </div>
            <h2>{t({ en: '2. Information You May Enter in the App', hi: '2. ऐप में दर्ज की जाने वाली जानकारी' })}</h2>
            <ul className="check-list" style={{ marginTop: 12 }}>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Business Profile: Shop name, owner name, phone number, address, optional GSTIN, and optional UPI ID.', hi: 'बिज़नेस प्रोफ़ाइल: दुकान का नाम, मालिक का नाम, फोन नंबर, पता, वैकल्पिक GSTIN और UPI ID।' })}</span>
              </li>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Parties & Staff: Names, phone numbers, optional GSTIN, addresses, balances, attendance, and salary records.', hi: 'पार्टी और स्टाफ: नाम, मोबाइल नंबर, पता, बैलेंस, अटेंडेंस और सैलरी रिकॉर्ड।' })}</span>
              </li>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Transactions & Inventory: Bills, receipts, payments, cashbook entries, product/service catalogs, HSN/SAC codes, and private notes.', hi: 'लेन-देन व इन्वेंटरी: बिल, रसीद, पेमेंट, कैशबुक, प्रोडक्ट/सर्विस सूची, HSN/SAC कोड और नोट्स।' })}</span>
              </li>
            </ul>
          </section>

          <section id="permissions" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 03', hi: 'अनुभाग 03' })}</span>
              <span className="tag">{t({ en: 'Permissions', hi: 'अनुमतियाँ' })}</span>
            </div>
            <h2>{t({ en: '3. Device Permissions (Used Only When Needed)', hi: '3. डिवाइस अनुमतियाँ (केवल ज़रूरत पड़ने पर)' })}</h2>
            <p>
              {t({
                en: 'Depending on the feature you actively choose to use inside the Android app, the app may invoke standard Android capabilities:',
                hi: 'आपके द्वारा चुने गए फीचर के अनुसार ऐप ये सामान्य Android अनुमतियाँ मांग सकता है:',
              })}
            </p>
            <ul className="check-list" style={{ marginTop: 12 }}>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Microphone / Speech Input: Only when you tap Voice Billing to dictate items.', hi: 'माइक्रोफ़ोन / वॉइस इनपुट: केवल बोलकर बिल बनाते समय।' })}</span>
              </li>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Camera / Storage / Photos: Only for OCR purchase bill scanning, private bill photos, or importing/exporting JSON/PDF/CSV files.', hi: 'कैमरा / फोटो / स्टोरेज: केवल OCR बिल स्कैन, बिल फोटो या JSON/PDF/CSV एक्सपोर्ट के लिए।' })}</span>
              </li>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Bluetooth: Only when connecting to a paired 2-inch thermal receipt printer.', hi: 'ब्लूटूथ: केवल 2-इंच थर्मल प्रिंटर से कनेक्ट करने पर।' })}</span>
              </li>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Phone Dialer / SMS / Share Sheet: Only when you tap Call, SMS, or WhatsApp share.', hi: 'डायलर / SMS / शेयर शीट: केवल तब जब आप खुद Call, SMS या WhatsApp बटन दबाएं।' })}</span>
              </li>
            </ul>
          </section>

          <section id="external-sharing" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 04', hi: 'अनुभाग 04' })}</span>
              <span className="tag">{t({ en: 'Integrations', hi: 'इंटीग्रेशन' })}</span>
            </div>
            <h2>{t({ en: '4. Optional External Endpoints & Sharing', hi: '4. वैकल्पिक बाहरी एंडपॉइंट और शेयरिंग' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'If you manually configure an external server endpoint inside Settings (for Cloud Backup, Staff access, SMS gateway, or Add-ons), data is transmitted only when you initiate those features toward the endpoint you configured. When unconfigured, the app remains strictly local with automatic offline fallback. We do not sell merchant or customer records to third parties.',
                hi: 'यदि आप Settings में खुद कोई बाहरी सर्वर एंडपॉइंट (Cloud Backup, Staff, SMS या Add-ons) कॉन्फ़िगर करते हैं, तभी डेटा उस एंडपॉइंट पर भेजा जाएगा। अन्यथा सब कुछ लोकल ऑफलाइन मोड में रहता है। हम आपका या आपके ग्राहकों का डेटा किसी तीसरे पक्ष को नहीं बेचते।',
              })}
            </p>
          </section>

          <section id="security-deletion" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 05', hi: 'अनुभाग 05' })}</span>
              <span className="tag">{t({ en: 'Security', hi: 'सुरक्षा' })}</span>
            </div>
            <h2>{t({ en: '5. Security, Backups & Data Deletion', hi: '5. सुरक्षा, बैकअप और डेटा डिलीट' })}</h2>
            <ul className="check-list" style={{ marginTop: 12 }}>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'App Lock: Protect local access with a 4-digit PIN inside Settings.', hi: 'ऐप लॉक: Settings से 4-अंकों का PIN लॉक चालू करें।' })}</span>
              </li>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Recycle Bin: Soft-deleted bills and parties can be restored or permanently removed.', hi: 'रीसायकल बिन: डिलीट हुए बिल और पार्टियाँ वापस लाई जा सकती हैं या हमेशा के लिए हटाई जा सकती हैं।' })}</span>
              </li>
              <li>
                <CheckCircle2 size={16} />
                <span>{t({ en: 'Full Deletion: You can export your JSON backup, use "Delete Khata" inside the app, or clear app storage / uninstall the app to remove all local data immediately.', hi: 'पूर्ण डिलीट: कभी भी "Delete Khata" या ऐप अनइंस्टॉल करके पूरा लोकल डेटा हटाया जा सकता है।' })}</span>
              </li>
            </ul>
          </section>

          <section id="website-privacy" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 06', hi: 'अनुभाग 06' })}</span>
              <span className="tag">{t({ en: 'Website', hi: 'वेबसाइट' })}</span>
            </div>
            <h2>{t({ en: '6. This Informational Website', hi: '6. यह जानकारी वेबसाइट' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'This documentation website does not require user accounts, does not collect billing data, and stores only your selected display language preference (English or Hindi) inside browser localStorage.',
                hi: 'यह डॉक्यूमेंटेशन वेबसाइट कोई लॉगिन या बिलिंग डेटा नहीं मांगती। यह केवल आपकी भाषा पसंद (English/Hindi) को ब्राउज़र localStorage में सहेजती है।',
              })}
            </p>
          </section>

          <section id="privacy-contact" className="doc-block">
            <div className="doc-meta">
              <span className="tag green">{t({ en: 'Section 07', hi: 'अनुभाग 07' })}</span>
              <span className="tag">{t({ en: 'Contact', hi: 'संपर्क' })}</span>
            </div>
            <h2>{t({ en: '7. Privacy Questions & Requests', hi: '7. प्राइवेसी से जुड़े प्रश्न' })}</h2>
            <p style={{ marginBottom: 0 }}>
              {t({
                en: 'For any privacy-related questions, contact us at:',
                hi: 'प्राइवेसी संबंधी किसी भी सवाल के लिए संपर्क करें:',
              })}{' '}
              <a href={`mailto:${siteConfig.privacyEmail}`} style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                {siteConfig.privacyEmail}
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
