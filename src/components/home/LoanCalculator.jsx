import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { createWhatsAppUrl } from '../../utils/whatsapp'

const PRICE_MIN = 100000
const PRICE_MAX = 50000000
const RATE_MIN = 0.1
const RATE_MAX = 20
const TENURE_MIN = 1
const TENURE_MAX = 30

function rupees(value) {
  const safeValue = Number.isFinite(value) ? value : 0
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(safeValue))
}

function cleanNumericInput(value, decimal = false) {
  const cleaned = decimal
    ? value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1')
    : value.replace(/\D/g, '')

  if (!cleaned) return ''

  if (!decimal) return cleaned.replace(/^0+(?=\d)/, '')

  const [whole = '', ...fractionParts] = cleaned.split('.')
  const normalizedWhole = whole.replace(/^0+(?=\d)/, '') || '0'
  return fractionParts.length
    ? `${normalizedWhole}.${fractionParts.join('')}`
    : normalizedWhole
}

function clampInput(value, min, max, fallback) {
  if (value.trim() === '') return String(fallback)
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return String(fallback)
  return String(Math.min(Math.max(numericValue, min), max))
}

export default function LoanCalculator({ initialPrice = 7500000 }) {
  const startingPrice = Math.min(Math.max(Number(initialPrice) || 7500000, PRICE_MIN), PRICE_MAX)
  const [price, setPrice] = useState(String(startingPrice))
  const [downPayment, setDownPayment] = useState(String(Math.round(startingPrice * 0.2)))
  const [rate, setRate] = useState('8.5')
  const [tenure, setTenure] = useState('20')

  const calculation = useMemo(() => {
    const propertyPrice = Math.min(Math.max(Number(price) || 0, PRICE_MIN), PRICE_MAX)
    const initialPayment = Math.min(Math.max(Number(downPayment) || 0, 0), propertyPrice)
    const principal = propertyPrice - initialPayment
    const annualRate = Math.min(Math.max(Number(rate) || 0, 0), RATE_MAX)
    const years = Math.min(Math.max(Number(tenure) || TENURE_MIN, TENURE_MIN), TENURE_MAX)
    const monthlyRate = annualRate / 1200
    const months = years * 12
    const emi = monthlyRate > 0
      ? principal * monthlyRate * ((1 + monthlyRate) ** months) / (((1 + monthlyRate) ** months) - 1)
      : principal / months
    const totalPayment = emi * months

    return {
      price: propertyPrice,
      downPayment: initialPayment,
      principal,
      emi,
      totalInterest: Math.max(totalPayment - principal, 0),
      totalPayment,
    }
  }, [price, downPayment, rate, tenure])

  return (
    <section className="bg-[#102440] py-20 text-white" data-reveal>
      <div className="mx-auto grid max-w-[1380px] gap-10 px-5 lg:grid-cols-[.92fr_1.08fr] lg:px-8">
        <div className="flex flex-col justify-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C9A044]">Plan Your Purchase</span>
          <h2 className="mt-4 font-[Georgia,serif] text-4xl leading-tight md:text-5xl">Home Loan Calculator</h2>
          <p className="mt-5 max-w-lg leading-7 text-slate-300">Estimate your monthly repayment and plan your property purchase with confidence.</p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4"><small className="text-slate-400">Monthly EMI</small><strong className="mt-2 block text-xl text-[#F5EBD1]">{rupees(calculation.emi)}</strong></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4"><small className="text-slate-400">Total Interest</small><strong className="mt-2 block text-lg">{rupees(calculation.totalInterest)}</strong></div>
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4"><small className="text-slate-400">Total Payment</small><strong className="mt-2 block text-lg">{rupees(calculation.totalPayment)}</strong></div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 text-[#1C2736] shadow-2xl md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="filter-label">
              Property Price
              <input
                type="text"
                inputMode="numeric"
                value={price}
                onChange={(event) => setPrice(cleanNumericInput(event.target.value))}
                onBlur={() => setPrice(clampInput(price, PRICE_MIN, PRICE_MAX, startingPrice))}
                aria-label="Property price in rupees"
              />
              <input type="range" min={PRICE_MIN} max={PRICE_MAX} step="100000" value={calculation.price} onChange={(event) => setPrice(event.target.value)} aria-label="Adjust property price" />
            </label>

            <label className="filter-label">
              Down Payment
              <input
                type="text"
                inputMode="numeric"
                value={downPayment}
                onChange={(event) => setDownPayment(cleanNumericInput(event.target.value))}
                onBlur={() => setDownPayment(clampInput(downPayment, 0, calculation.price, 0))}
                aria-label="Down payment in rupees"
              />
              <input type="range" min="0" max={calculation.price} step="100000" value={calculation.downPayment} onChange={(event) => setDownPayment(event.target.value)} aria-label="Adjust down payment" />
            </label>

            <label className="filter-label">
              Interest Rate (% p.a.)
              <input
                type="text"
                inputMode="decimal"
                value={rate}
                onChange={(event) => setRate(cleanNumericInput(event.target.value, true))}
                onBlur={() => setRate(clampInput(rate, RATE_MIN, RATE_MAX, 8.5))}
                aria-label="Annual interest rate"
              />
              <input type="range" min={RATE_MIN} max={RATE_MAX} step="0.1" value={Math.min(Math.max(Number(rate) || RATE_MIN, RATE_MIN), RATE_MAX)} onChange={(event) => setRate(event.target.value)} aria-label="Adjust interest rate" />
            </label>

            <label className="filter-label">
              Loan Tenure (years)
              <input
                type="text"
                inputMode="numeric"
                value={tenure}
                onChange={(event) => setTenure(cleanNumericInput(event.target.value))}
                onBlur={() => setTenure(clampInput(tenure, TENURE_MIN, TENURE_MAX, 20))}
                aria-label="Loan tenure in years"
              />
              <input type="range" min={TENURE_MIN} max={TENURE_MAX} value={Math.min(Math.max(Number(tenure) || TENURE_MIN, TENURE_MIN), TENURE_MAX)} onChange={(event) => setTenure(event.target.value)} aria-label="Adjust loan tenure" />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div><small className="text-[#707B8C]">Loan Amount</small><strong className="block text-lg text-[#102440]">{rupees(calculation.principal)}</strong></div>
            <a href={createWhatsAppUrl('Hello, I would like to discuss my home loan requirements.')} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-md bg-[#C9A044] px-5 py-3 text-sm font-bold text-white">Discuss Your Loan Requirements <ArrowRight size={16} /></a>
          </div>
          <p className="mt-5 text-xs leading-5 text-[#707B8C]">EMI calculation is an estimate and does not represent a confirmed loan offer.</p>
        </div>
      </div>
    </section>
  )
}
