import React from 'react'
import { FileText } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

export function TermsPage() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="pill">
            <FileText size={14} />
            {t({ en: 'Last Updated:', hi: 'अंतिम अपडेट:' })} {siteConfig.lastUpdated}
          </span>
          <h1>{t({ en: 'Terms & Conditions', hi: 'नियम व शर्तें' })}</h1>
          <p>
            {t({
              en: `Terms governing the use of this informational website and the ${siteConfig.brandName} Android application.`,
              hi: `इस जानकारी वेबसाइट और ${siteConfig.brandName} Android ऐप के उपयोग से जुड़े नियम और शर्तें।`,
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880, display: 'grid', gap: 20 }}>
          <section className="doc-block">
            <h2>{t({ en: '1. Purpose of This Website', hi: '1. इस वेबसाइट का उद्देश्य' })}</h2>
            <p>
              {t({
                en: 'This website is provided solely for public documentation, product overview, screen explanations, privacy disclosures, and official contact details. It does not offer online invoicing, payment processing, or ledger hosting directly in the browser.',
                hi: 'यह वेबसाइट केवल जानकारी, डॉक्यूमेंटेशन, स्क्रीन्स परिचय, प्राइवेसी पॉलिसी और संपर्क विवरण के लिए है। यहाँ सीधे ऑनलाइन बिलिंग या पेमेंट प्रोसेसिंग नहीं होती।',
              })}
            </p>
          </section>

          <section className="doc-block">
            <h2>{t({ en: '2. Merchant Responsibility & Backups', hi: '2. व्यापारी की ज़िम्मेदारी और बैकअप' })}</h2>
            <p>
              {t({
                en: 'Because the Android app stores data locally on your device by default, merchants are responsible for maintaining periodic JSON backups (or configuring an approved cloud backup endpoint) and securing their device with a strong PIN/screen lock.',
                hi: 'चूँकि ऐप डिफ़ॉल्ट रूप से डेटा आपके फोन में सेव करता है, इसलिए नियमित JSON बैकअप लेना और डिवाइस पर मजबूत PIN/स्क्रीन लॉक रखना उपयोगकर्ता की ज़िम्मेदारी है।',
              })}
            </p>
          </section>

          <section className="doc-block">
            <h2>{t({ en: '3. GST, Tax & Accounting Disclaimer', hi: '3. GST, टैक्स और अकाउंटिंग अस्वीकरण' })}</h2>
            <p>
              {t({
                en: 'BillBook / KhataX provides calculation helpers, GST summaries, and GSTR-1/GSTR-3B JSON export tools to assist merchants. It is not a substitute for certified accounting, legal, or tax advice. Always verify tax rates, HSN/SAC codes, and filing exports with a qualified Chartered Accountant (CA) before submitting returns.',
                hi: 'BillBook / KhataX में उपलब्ध GST सारांश और GSTR-1/GSTR-3B JSON एक्सपोर्ट केवल सहायता के लिए हैं। रिटर्न फाइल करने से पहले कृपया हमेशा किसी योग्य चार्टर्ड अकाउंटेंट (CA) से टैक्स दरों और रिपोर्ट की जांच करा लें।',
              })}
            </p>
          </section>

          <section className="doc-block">
            <h2>{t({ en: '4. Optional Third-Party & Add-On Modules', hi: '4. वैकल्पिक थर्ड-पार्टी व ऐड-ऑन मॉड्यूल' })}</h2>
            <p>
              {t({
                en: 'Optional integrations (such as WhatsApp sharing, SMS apps, Bluetooth printers, configurable API servers, or add-on modules like Business Loans, Shop Insurance, Soundbox/AlertPay, and BizAnalyst) are governed by their respective providers’ terms and availability.',
                hi: 'वैकल्पिक इंटीग्रेशन (WhatsApp, SMS, ब्लूटूथ प्रिंटर, कॉन्फ़िगरेबल सर्वर, Loans, Insurance, Soundbox/AlertPay और BizAnalyst) अपने-अपने प्रदाताओं के नियमों और उपलब्धता के अधीन हैं।',
              })}
            </p>
          </section>

          <section className="doc-block">
            <h2>{t({ en: '5. Updates to Terms', hi: '5. नियमों में बदलाव' })}</h2>
            <p>
              {t({
                en: 'We may update these terms and the documentation pages as new features are released. Continued use of the app or website constitutes acceptance of the latest published version.',
                hi: 'नए फीचर्स आने पर हम इन नियमों और डॉक्यूमेंटेशन पेज को अपडेट कर सकते हैं। उपयोग जारी रखने का अर्थ नवीनतम नियमों की स्वीकृति माना जाएगा।',
              })}
            </p>
          </section>

          <section className="doc-block">
            <h2>{t({ en: '6. Contact for Legal or Terms Inquiries', hi: '6. कानूनी पूछताछ के लिए संपर्क' })}</h2>
            <p>
              {t({ en: 'Reach us at', hi: 'हमसे संपर्क करें:' })}{' '}
              <a href={`mailto:${siteConfig.supportEmail}`} style={{ color: 'var(--trust-green)', fontWeight: 600 }}>
                {siteConfig.supportEmail}
              </a>{' '}
              — {siteConfig.companyName}.
            </p>
          </section>
        </div>
      </section>
    </>
  )
}
