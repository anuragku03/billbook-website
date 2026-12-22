import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calculator, Printer, Receipt } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const gstRates = [0, 5, 12, 18, 28]

function formatINR(num) {
  return `₹${Number(num).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`
}

export function BillCalculatorDemo() {
  const { t } = useLanguage()
  const [billMode, setBillMode] = useState('gst')
  const [amount, setAmount] = useState(1250)
  const [gstRate, setGstRate] = useState(18)
  const [discountPct, setDiscountPct] = useState(5)

  const calc = useMemo(() => {
    const safeAmount = Math.max(0, Number(amount) || 0)
    const discount = Math.round((safeAmount * discountPct) / 100 * 100) / 100
    const taxable = Math.max(0, safeAmount - discount)
    const effectiveRate = billMode === 'gst' ? gstRate : 0
    const gstAmount = Math.round((taxable * effectiveRate) / 100 * 100) / 100
    const halfGst = Math.round((gstAmount / 2) * 100) / 100
    const grandTotal = Math.round((taxable + gstAmount) * 100) / 100
    return {
      subtotal: safeAmount,
      discount,
      taxable,
      effectiveRate,
      gstAmount,
      halfGst,
      grandTotal,
    }
  }, [amount, gstRate, discountPct, billMode])

  return (
    <div className="calc-shell">
      <div className="calc-controls">
        <div className="calc-top-row">
          <div className="calc-mode-switch" role="group" aria-label={t({ en: 'Invoice mode', hi: 'बिल मोड' })}>
            <button
              type="button"
              className={`calc-mode-btn${billMode === 'gst' ? ' active' : ''}`}
              onClick={() => setBillMode('gst')}
            >
              {t({ en: 'GST Invoice', hi: 'GST बिल' })}
            </button>
            <button
              type="button"
              className={`calc-mode-btn${billMode === 'non-gst' ? ' active' : ''}`}
              onClick={() => setBillMode('non-gst')}
            >
              {t({ en: 'Non-GST Estimate', hi: 'बिना GST बिल' })}
            </button>
          </div>
          <span className="calc-demo-badge">
            <Calculator size={13} />
            <span>{t({ en: 'Live UI Demo', hi: 'लाइव डेमो' })}</span>
          </span>
        </div>

        <div className="calc-field">
          <div className="calc-field-head">
            <label htmlFor="demo-bill-amount">{t({ en: 'Item Subtotal', hi: 'आइटम कुल राशि' })}</label>
            <div className="calc-amount-box">
              <span>₹</span>
              <input
                id="demo-bill-amount"
                type="number"
                min="0"
                max="100000"
                step="10"
                value={amount}
                onChange={(e) => setAmount(Math.min(100000, Math.max(0, Number(e.target.value) || 0)))}
              />
            </div>
          </div>
          <input
            type="range"
            min="100"
            max="10000"
            step="50"
            value={Math.min(10000, Math.max(100, amount))}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="calc-slider"
            aria-label={t({ en: 'Adjust item subtotal', hi: 'कुल राशि बदलें' })}
          />
          <div className="calc-range-labels">
            <span>₹100</span>
            <span>₹5,000</span>
            <span>₹10,000</span>
          </div>
        </div>

        {billMode === 'gst' && (
          <div className="calc-field">
            <div className="calc-field-head">
              <span>{t({ en: 'GST Rate', hi: 'GST दर' })}</span>
              <strong className="calc-accent-text">{gstRate}%</strong>
            </div>
            <div className="calc-rate-pills">
              {gstRates.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  className={`calc-rate-pill${gstRate === rate ? ' active' : ''}`}
                  onClick={() => setGstRate(rate)}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="calc-field">
          <div className="calc-field-head">
            <label htmlFor="demo-bill-discount">{t({ en: 'Discount', hi: 'डिस्काउंट' })}</label>
            <strong className="calc-accent-amber">{discountPct}%</strong>
          </div>
          <input
            id="demo-bill-discount"
            type="range"
            min="0"
            max="25"
            step="1"
            value={discountPct}
            onChange={(e) => setDiscountPct(Number(e.target.value))}
            className="calc-slider amber"
          />
          <div className="calc-range-labels">
            <span>0%</span>
            <span>10%</span>
            <span>25%</span>
          </div>
        </div>

        <p className="calc-note">
          {t({
            en: 'Interactive preview only — actual GST billing, Bluetooth print & PDF export run inside the Android app.',
            hi: 'यह केवल इंटरएक्टिव प्रीव्यू है — असली GST बिलिंग, ब्लूटूथ प्रिंट और PDF ऐप के अंदर चलते हैं।',
          })}
        </p>
      </div>

      <div className="calc-receipt-wrap">
        <div className="calc-receipt">
          <div className="receipt-tear top" aria-hidden="true" />
          <div className="receipt-head">
            <div className="receipt-brand">
              <Receipt size={15} />
              <span>{t({ en: 'SHREE KIRANA STORE', hi: 'श्री किराना स्टोर' })}</span>
            </div>
            <span className={`receipt-tag${billMode === 'gst' ? '' : ' amber'}`}>
              {billMode === 'gst'
                ? t({ en: 'TAX INVOICE', hi: 'टैक्स इनवॉइस' })
                : t({ en: 'ESTIMATE', hi: 'एस्टिमेट' })}
            </span>
          </div>

          <div className="receipt-meta">
            <span>{t({ en: 'Bill #109', hi: 'बिल #109' })}</span>
            <span>{t({ en: '2-Inch Thermal', hi: '2-इंच थर्मल' })}</span>
          </div>

          <div className="receipt-divider" />

          <div className="receipt-row">
            <span>{t({ en: 'Subtotal', hi: 'कुल राशि' })}</span>
            <strong>{formatINR(calc.subtotal)}</strong>
          </div>

          <div className="receipt-row">
            <span>{t({ en: `Discount (${discountPct}%)`, hi: `डिस्काउंट (${discountPct}%)` })}</span>
            <span className="receipt-discount">−{formatINR(calc.discount)}</span>
          </div>

          <div className="receipt-row subtle">
            <span>{t({ en: 'Taxable Value', hi: 'कर योग्य राशि' })}</span>
            <span>{formatINR(calc.taxable)}</span>
          </div>

          {billMode === 'gst' && (
            <>
              <div className="receipt-row subtle">
                <span>CGST ({calc.effectiveRate / 2}%)</span>
                <span>{formatINR(calc.halfGst)}</span>
              </div>
              <div className="receipt-row subtle">
                <span>SGST ({calc.effectiveRate / 2}%)</span>
                <span>{formatINR(calc.halfGst)}</span>
              </div>
            </>
          )}

          <div className="receipt-divider dashed" />

          <div className="receipt-total">
            <span>{t({ en: 'Grand Total', hi: 'कुल देय राशि' })}</span>
            <strong>{formatINR(calc.grandTotal)}</strong>
          </div>

          <div className="receipt-foot">
            <span className="receipt-bt">
              <Printer size={12} />
              <span>{t({ en: 'Ready for BT Thermal Print', hi: 'ब्लूटूथ प्रिंट के लिए तैयार' })}</span>
            </span>
            <Link to="/features#billing-invoicing" className="receipt-link">
              {t({ en: 'See Billing', hi: 'बिलिंग देखें' })}
              <ArrowRight size={12} />
            </Link>
          </div>
          <div className="receipt-tear bottom" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
