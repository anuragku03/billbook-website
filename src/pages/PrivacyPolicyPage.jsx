import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { siteConfig } from '../data/siteConfig'

export function PrivacyPolicyPage() {
  const { t } = useLanguage()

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
              en: `This Privacy Policy explains how ${siteConfig.brandName} (${siteConfig.appPackage}) and this documentation website handle information.`,
              hi: `यह प्राइवेसी पॉलिसी बताती है कि ${siteConfig.brandName} (${siteConfig.appPackage}) और यह डॉक्यूमेंटेशन वेबसाइट जानकारी का उपयोग कैसे करते हैं।`,
            })}
          </p>
        </div>
      </section>

      <div className="container docs-layout">
        <aside className="docs-sidebar" aria-label="Privacy sections">
          <p className="docs-sidebar-title">{t({ en: 'Sections', hi: 'अनुभाग' })}</p>
          <nav className="docs-nav">
            <a href="#local-first">{t({ en: '1. Local-First Data', hi: '1. लोकल-फर्स्ट डेटा' })}</a>
            <a href="#data-entered">{t({ en: '2. Data You Enter', hi: '2. आपका डेटा' })}</a>
            <a href="#permissions">{t({ en: '3. Device Permissions', hi: '3. डिवाइस अनुमतियाँ' })}</a>
            <a href="#external-sharing">{t({ en: '4. Optional Integrations', hi: '4. वैकल्पिक इंटीग्रेशन' })}</a>
            <a href="#security-deletion">{t({ en: '5. Security & Deletion', hi: '5. सुरक्षा और डिलीट' })}</a>
            <a href="#website-privacy">{t({ en: '6. This Website', hi: '6. यह वेबसाइट' })}</a>
            <a href="#privacy-contact">{t({ en: '7. Contact', hi: '7. संपर्क' })}</a>
          </nav>
        </aside>

        <div className="docs-content">
          <section id="local-first" className="doc-block">
            <h2>{t({ en: '1. Local-First Storage Model', hi: '1. लोकल-फर्स्ट स्टोरेज मॉडल' })}</h2>
            <p>
              {t({
                en: 'BillBook / KhataX is designed offline-first. By default, all business records—including shop profile, customers, suppliers, invoices, cashbook entries, inventory, staff records, and reports—are stored locally inside the encrypted Android app storage (Room/SQLite database) on your own device.',
                hi: 'BillBook / KhataX ऑफलाइन-फर्स्ट बनाया गया है। डिफ़ॉल्ट रूप से आपका सारा बिज़नेस डेटा (दुकान प्रोफ़ाइल, ग्राहक, सप्लायर, बिल, कैशबुक, स्टॉक, स्टाफ रिकॉर्ड और रिपोर्ट) आपके अपने डिवाइस के लोकल Room/SQLite डेटाबेस में सुरक्षित रहता है।',
              })}
            </p>
          </section>

          <section id="data-entered" className="doc-block">
            <h2>{t({ en: '2. Information You May Enter in the App', hi: '2. ऐप में दर्ज की जाने वाली जानकारी' })}</h2>
            <ul className="check-list">
              <li><span>• {t({ en: 'Business Profile: Shop name, owner name, phone number, address, optional GSTIN, and optional UPI ID.', hi: 'बिज़नेस प्रोफ़ाइल: दुकान का नाम, मालिक का नाम, फोन नंबर, पता, वैकल्पिक GSTIN और UPI ID।' })}</span></li>
              <li><span>• {t({ en: 'Parties & Staff: Names, phone numbers, optional GSTIN, addresses, balances, attendance, and salary records.', hi: 'पार्टी और स्टाफ: नाम, मोबाइल नंबर, पता, बैलेंस, अटेंडेंस और सैलरी रिकॉर्ड।' })}</span></li>
              <li><span>• {t({ en: 'Transactions & Inventory: Bills, receipts, payments, cashbook entries, product/service catalogs, HSN/SAC codes, and private notes.', hi: 'लेन-देन व इन्वेंटरी: बिल, रसीद, पेमेंट, कैशबुक, प्रोडक्ट/सर्विस सूची, HSN/SAC कोड और नोट्स।' })}</span></li>
            </ul>
          </section>

          <section id="permissions" className="doc-block">
            <h2>{t({ en: '3. Device Permissions (Used Only When Needed)', hi: '3. डिवाइस अनुमतियाँ (केवल ज़रूरत पड़ने पर)' })}</h2>
            <p>
              {t({
                en: 'Depending on the feature you actively choose to use inside the Android app, the app may invoke standard Android capabilities:',
                hi: 'आपके द्वारा चुने गए फीचर के अनुसार ऐप ये सामान्य Android अनुमतियाँ मांग सकता है:',
              })}
            </p>
            <ul className="check-list">
              <li><span>• {t({ en: 'Microphone / Speech Input: Only when you tap Voice Billing to dictate items.', hi: 'माइक्रोफ़ोन / वॉइस इनपुट: केवल बोलकर बिल बनाते समय।' })}</span></li>
              <li><span>• {t({ en: 'Camera / Storage / Photos: Only for OCR purchase bill scanning, private bill photos, or importing/exporting JSON/PDF/CSV files.', hi: 'कैमरा / फोटो / स्टोरेज: केवल OCR बिल स्कैन, बिल फोटो या JSON/PDF/CSV एक्सपोर्ट के लिए।' })}</span></li>
              <li><span>• {t({ en: 'Bluetooth: Only when connecting to a paired 2-inch thermal receipt printer.', hi: 'ब्लूटूथ: केवल 2-इंच थर्मल प्रिंटर से कनेक्ट करने पर।' })}</span></li>
              <li><span>• {t({ en: 'Phone Dialer / SMS / Share Sheet: Only when you tap Call, SMS, or WhatsApp share.', hi: 'डायलर / SMS / शेयर शीट: केवल तब जब आप खुद Call, SMS या WhatsApp बटन दबाएं।' })}</span></li>
            </ul>
          </section>

          <section id="external-sharing" className="doc-block">
            <h2>{t({ en: '4. Optional External Endpoints & Sharing', hi: '4. वैकल्पिक बाहरी एंडपॉइंट और शेयरिंग' })}</h2>
            <p>
              {t({
                en: 'If you manually configure an external server endpoint inside Settings (for Cloud Backup, Staff access, SMS gateway, or Add-ons), data is transmitted only when you initiate those features toward the endpoint you configured. When unconfigured, the app remains strictly local with automatic offline fallback. We do not sell merchant or customer records to third parties.',
                hi: 'यदि आप Settings में खुद कोई बाहरी सर्वर एंडपॉइंट (Cloud Backup, Staff, SMS या Add-ons) कॉन्फ़िगर करते हैं, तभी डेटा उस एंडपॉइंट पर भेजा जाएगा। अन्यथा सब कुछ लोकल ऑफलाइन मोड में रहता है। हम आपका या आपके ग्राहकों का डेटा किसी तीसरे पक्ष को नहीं बेचते।',
              })}
            </p>
          </section>

          <section id="security-deletion" className="doc-block">
            <h2>{t({ en: '5. Security, Backups & Data Deletion', hi: '5. सुरक्षा, बैकअप और डेटा डिलीट' })}</h2>
            <ul className="check-list">
              <li><span>• {t({ en: 'App Lock: Protect local access with a 4-digit PIN inside Settings.', hi: 'ऐप लॉक: Settings से 4-अंकों का PIN लॉक चालू करें।' })}</span></li>
              <li><span>• {t({ en: 'Recycle Bin: Soft-deleted bills and parties can be restored or permanently removed.', hi: 'रीसायकल बिन: डिलीट हुए बिल और पार्टियाँ वापस लाई जा सकती हैं या हमेशा के लिए हटाई जा सकती हैं।' })}</span></li>
              <li><span>• {t({ en: 'Full Deletion: You can export your JSON backup, use "Delete Khata" inside the app, or clear app storage / uninstall the app to remove all local data immediately.', hi: 'पूर्ण डिलीट: कभी भी "Delete Khata" या ऐप अनइंस्टॉल करके पूरा लोकल डेटा हटाया जा सकता है।' })}</span></li>
            </ul>
          </section>

          <section id="website-privacy" className="doc-block">
            <h2>{t({ en: '6. This Informational Website', hi: '6. यह जानकारी वेबसाइट' })}</h2>
            <p>
              {t({
                en: 'This documentation website does not require user accounts, does not collect billing data, and stores only your selected display language preference (English or Hindi) inside browser localStorage.',
                hi: 'यह डॉक्यूमेंटेशन वेबसाइट कोई लॉगिन या बिलिंग डेटा नहीं मांगती। यह केवल आपकी भाषा पसंद (English/Hindi) को ब्राउज़र localStorage में सहेजती है।',
              })}
            </p>
          </section>

          <section id="privacy-contact" className="doc-block">
            <h2>{t({ en: '7. Privacy Questions & Requests', hi: '7. प्राइवेसी से जुड़े प्रश्न' })}</h2>
            <p>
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
