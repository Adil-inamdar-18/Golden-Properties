import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import LoanCalculator from '../components/home/LoanCalculator'
import { loanProducts } from '../data/loanProducts'
import { createWhatsAppUrl } from '../utils/whatsapp'

export default function LoanDetails() {
  const { slug } = useParams()
  const loan = loanProducts.find((product) => product.slug === slug)

  if (!loan) {
    return (
      <div className="flex min-h-[520px] items-center justify-center bg-[#F7F8FA] px-5 text-center">
        <div>
          <h1 className="text-3xl font-bold text-[#102440]">Loan product not found</h1>
          <p className="mt-3 text-[#707B8C]">Choose one of our available loan products to continue.</p>
          <Link to="/loans" className="mt-6 inline-flex rounded-md bg-[#C9A044] px-5 py-3 text-sm font-bold text-white">Browse loan products</Link>
        </div>
      </div>
    )
  }

  const enquiryUrl = createWhatsAppUrl(`Hello, I am interested in the ${loan.name}. Please share the available options and requirements.`)

  return (
    <div className="bg-[#F7F8FA]">
      <section className="relative overflow-hidden bg-[#102440] py-16 text-white md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,160,68,.2),transparent_48%)]" />
        <div className="relative mx-auto max-w-[1380px] px-5 lg:px-8" data-reveal>
          <Link to="/loans" className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9C18A] hover:text-white"><ArrowLeft size={16} /> All loan products</Link>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-[#D9C18A]">Loan solutions</p>
          <h1 className="mt-3 font-[Georgia,serif] text-5xl md:text-7xl">{loan.name}</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-200 md:text-lg">{loan.shortDescription}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1380px] gap-8 px-5 py-16 lg:grid-cols-[1fr_360px] lg:px-8" data-reveal>
        <div className="rounded-xl bg-white p-6 shadow-[0_8px_28px_rgba(16,36,64,.06)] md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A1813C]">Overview</p>
          <h2 className="mt-3 text-2xl font-bold text-[#102440]">Understand your {loan.name.toLowerCase()} options</h2>
          <p className="mt-4 leading-7 text-[#707B8C]">{loan.description}</p>
          <h3 className="mt-8 text-lg font-bold text-[#102440]">Common uses</h3>
          <ul className="mt-4 space-y-3">
            {loan.uses.map((use) => (
              <li key={use} className="flex items-start gap-3 text-sm leading-6 text-[#707B8C]">
                <Check size={18} className="mt-1 shrink-0 text-[#A1813C]" />
                <span>{use}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-lg border border-[#E8EDF3] bg-[#F7F8FA] p-5 text-sm leading-6 text-[#707B8C]">
            Rates, fees, eligibility, required documents, and approval terms vary by lender and applicant. Review the lender’s complete terms before applying.
          </div>
        </div>

        <aside className="h-fit rounded-xl bg-[#102440] p-6 text-white">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9C18A]">Need guidance?</p>
          <h2 className="mt-3 text-xl font-bold">Talk through your options</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">Tell us what you are looking for and our team can help you understand the next steps.</p>
          <a href={enquiryUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A044] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#ae8733]">
            Enquire on WhatsApp <ArrowRight size={16} />
          </a>
        </aside>
      </section>

      {loan.slug === 'home-loan' && <LoanCalculator />}
    </div>
  )
}
