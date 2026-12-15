import { useRef } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Banknote,
  Building2,
  CarFront,
  Check,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  House,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../animations/gsapConfig'
import { loanPartners, loanProducts } from '../data/loanProducts'
import { createWhatsAppUrl } from '../utils/whatsapp'

const loanIcons = {
  home: House,
  car: CarFront,
  personal: UserRound,
  mortgage: Building2,
  business: Banknote,
  education: GraduationCap,
}

const preparationNotes = [
  'Define the purpose and amount you need',
  'Consider a comfortable monthly repayment',
  'Compare lender fees, eligibility and terms',
]

const processSteps = [
  {
    number: '01',
    title: 'Tell us your plans',
    description: 'Share the kind of loan you are considering and what you want it to help you achieve.',
  },
  {
    number: '02',
    title: 'Explore your options',
    description: 'Review relevant loan categories and understand the questions to discuss with a lender.',
  },
  {
    number: '03',
    title: 'Choose your next step',
    description: 'Compare the complete terms directly with the lender before deciding whether to apply.',
  },
]

const loanFaqs = [
  {
    question: 'How do I decide which loan option to explore?',
    answer: 'Start with the purpose of the borrowing, the amount required and a repayment level that fits your budget. The lender can explain which products you may be eligible for.',
  },
  {
    question: 'Are interest rates and approvals guaranteed?',
    answer: 'No. Rates, fees, eligibility and approval are decided by each lender after assessing the application. Review the lender’s full terms before proceeding.',
  },
  {
    question: 'Can I ask about more than one loan product?',
    answer: 'Yes. You can enquire about any of the listed products and discuss which options may be relevant to your plans.',
  },
]

const cibilScoreUrl = 'https://www.cibil.com/freecibilscore'

function partnerLogoImage(mark) {
  const safeMark = mark.replace(/[<>&"']/g, (character) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    '"': '&quot;',
    "'": '&apos;',
  })[character])
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="96" viewBox="0 0 240 96"><rect width="240" height="96" rx="14" fill="#F7F8FA"/><path d="M18 18h6v60h-6z" fill="#C9A044"/><text x="132" y="60" text-anchor="middle" fill="#102440" font-family="Arial,sans-serif" font-size="30" font-weight="700" letter-spacing="1">${safeMark}</text></svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function PartnerGroup({ title, partners, finance = false }) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#A1813C]">{title}</h3>
      <div className={`mt-4 ${finance ? 'flex' : 'grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'}`} data-stagger>
        {partners.map((partner) => (
          <div
            key={partner.id}
            className={`flex min-h-[112px] flex-col items-center justify-center rounded-lg border border-slate-200/80 bg-white px-4 py-4 text-center transition-colors hover:border-[#D9C18A] ${finance ? 'w-full max-w-[300px] border-dashed bg-[#FAF9F6]' : ''}`}
          >
            <img src={partnerLogoImage(partner.mark)} alt={`${partner.name} wordmark`} className="h-12 w-full max-w-[150px] object-contain" />
            <p className="mt-2 text-sm font-semibold text-[#102440]">{partner.name}</p>
            {partner.label && <p className="mt-1 text-[11px] text-[#707B8C]">{partner.label}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Loans() {
  const heroRef = useRef(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
    timeline
      .fromTo('[data-loan-hero-image]', { scale: 1.07 }, { scale: 1, duration: 1.35, ease: 'power2.out' })
      .fromTo('[data-loan-hero-eyebrow]', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, clearProps: 'opacity,transform' }, '-=0.9')
      .fromTo('[data-loan-hero-title]', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.72, clearProps: 'opacity,transform' }, '-=0.35')
      .fromTo('[data-loan-hero-copy], [data-loan-hero-actions]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.58, stagger: 0.12, clearProps: 'opacity,transform' }, '-=0.35')

    const media = gsap.matchMedia()
    media.add('(min-width: 1024px)', () => {
      gsap.to('[data-loan-hero-image]', {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 0.7 },
      })
    })
    return () => media.revert()
  }, { scope: heroRef })

  return (
    <div className="overflow-hidden bg-[#F7F8FA]">
      <section ref={heroRef} className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#102440] text-white md:min-h-[680px]">
        <img
          data-loan-hero-image
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=88"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,23,40,.94)_0%,rgba(16,36,64,.78)_52%,rgba(16,36,64,.5)_100%),linear-gradient(0deg,rgba(9,23,40,.35),transparent_58%)]" />
        <div className="absolute -right-36 -top-40 -z-10 h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute -right-12 -top-16 -z-10 h-[340px] w-[340px] rounded-full border border-[#D9C18A]/20" />

        <div className="mx-auto grid w-full max-w-[1380px] items-center gap-12 px-5 py-24 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
          <div className="max-w-3xl">
            <p data-loan-hero-eyebrow className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D9C18A]">
              <span className="h-px w-8 bg-[#C9A044]" />
              Financing, made clearer
            </p>
            <h1 data-loan-hero-title className="mt-5 max-w-3xl font-[Georgia,serif] text-5xl leading-[1.06] md:text-6xl lg:text-7xl">
              Find a loan for what comes next.
            </h1>
            <p data-loan-hero-copy className="mt-6 max-w-2xl text-base leading-7 text-slate-200 md:text-lg md:leading-8">
              Explore common financing options for a home, vehicle, education or business. Get a clearer view of the questions to ask before choosing a lender.
            </p>
            <div data-loan-hero-actions className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#loan-options" className="button-lift inline-flex items-center gap-2 rounded-md bg-[#C9A044] px-6 py-4 text-sm font-bold text-white">
                Explore loan options <ArrowDown size={17} />
              </a>
              <a
                href={cibilScoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#D9C18A]/60 bg-white/5 px-5 py-4 text-sm font-semibold text-white transition-colors hover:border-[#D9C18A] hover:bg-white/10"
              >
                Check CIBIL <ExternalLink size={16} />
              </a>
              <a
                href={createWhatsAppUrl('Hello, I would like guidance on the loan options available.')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 px-5 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Speak with our team <ArrowRight size={16} />
              </a>
            </div>
            <p data-loan-hero-copy className="mt-3 text-xs text-slate-300">
              Your score check opens directly on the TransUnion CIBIL portal.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-sm text-slate-200">
              <span><strong className="mr-2 text-xl text-white">{loanProducts.length}</strong> loan categories</span>
              <span><strong className="mr-2 text-xl text-white">{loanPartners.banks.length}</strong> bank partners</span>
            </div>
          </div>

          <aside className="hidden max-w-md justify-self-end rounded-2xl border border-white/15 bg-[#102440]/70 p-7 shadow-[0_24px_70px_rgba(0,0,0,.2)] backdrop-blur-md md:block">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C9A044]/15 text-[#D9C18A]">
                <ShieldCheck size={23} strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D9C18A]">Before you apply</p>
                <h2 className="mt-2 font-[Georgia,serif] text-2xl">A considered decision starts with the details.</h2>
              </div>
            </div>
            <ul className="mt-6 space-y-4">
              {preparationNotes.map((note) => (
                <li key={note} className="flex items-start gap-3 text-sm leading-6 text-slate-200">
                  <Check size={17} className="mt-1 shrink-0 text-[#D9C18A]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/15 pt-5 text-xs leading-5 text-slate-300">
              Final eligibility, rates and approval are determined by the lender.
            </p>
          </aside>
        </div>
      </section>

      <section className="bg-white py-14 md:py-16" aria-labelledby="loan-partners-title">
        <div className="mx-auto grid max-w-[1380px] gap-8 px-5 lg:grid-cols-[.8fr_1.2fr] lg:gap-14 lg:px-8">
          <div data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A1813C]">A lending network</p>
            <h2 id="loan-partners-title" className="mt-3 max-w-md font-[Georgia,serif] text-3xl leading-tight text-[#102440] sm:text-4xl">
              Familiar names. Independent lender decisions.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#707B8C]">
              Explore the partner names currently represented on our platform. Product availability and terms vary by lender.
            </p>
          </div>
          <div className="space-y-7" data-reveal>
            <PartnerGroup title="Bank partners" partners={loanPartners.banks} />
            <PartnerGroup title="Finance partner" partners={loanPartners.finance} finance />
          </div>
        </div>
      </section>

      <section id="loan-options" className="scroll-mt-24 py-20 md:py-24" aria-labelledby="loan-products-title">
        <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end" data-reveal>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A1813C]">Choose a direction</p>
              <h2 id="loan-products-title" className="mt-3 max-w-2xl font-[Georgia,serif] text-4xl leading-tight text-[#102440] md:text-5xl">
                Explore the options that fit your plans.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-[#707B8C]">
              Start with a loan purpose. Each overview explains common uses; speak with the lender for current eligibility and terms.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3" data-stagger>
            {loanProducts.map((loan, index) => {
              const Icon = loanIcons[loan.icon]
              return (
                <Link
                  key={loan.slug}
                  to={`/loans/${loan.slug}`}
                  className="premium-card group relative flex min-h-[300px] flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_28px_rgba(16,36,64,.05)] transition-colors hover:border-[#D9C18A] md:p-7"
                >
                  <span className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[#F5EBD1]/70 transition-transform duration-500 group-hover:scale-125" />
                  <div className="relative flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F5EBD1] text-[#A1813C] transition-colors group-hover:bg-[#102440] group-hover:text-[#D9C18A]">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#A8AFB8]">0{index + 1}</span>
                  </div>
                  <div className="relative mt-6">
                    <h3 className="font-[Georgia,serif] text-2xl text-[#102440]">{loan.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#707B8C]">{loan.shortDescription}</p>
                  </div>
                  <span className="relative mt-auto flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-bold text-[#A1813C]">
                    Explore this option
                    <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#102440] py-20 text-white md:py-24" aria-labelledby="loan-process-title">
        <div className="absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="relative mx-auto max-w-[1380px] px-5 lg:px-8">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9C18A]">A simpler starting point</p>
            <h2 id="loan-process-title" className="mt-3 font-[Georgia,serif] text-4xl leading-tight md:text-5xl">
              Know what to expect from the conversation.
            </h2>
          </div>
          <div className="mt-11 grid gap-0 md:grid-cols-3" data-stagger>
            {processSteps.map((step, index) => (
              <article key={step.number} className={`border-t border-white/20 py-6 md:pr-8 ${index > 0 ? 'md:border-l md:pl-8' : ''}`}>
                <span className="font-[Georgia,serif] text-4xl text-[#D9C18A]">{step.number}</span>
                <h3 className="mt-5 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1380px] gap-10 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8" aria-labelledby="loan-faq-title">
        <div data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A1813C]">Good to know</p>
          <h2 id="loan-faq-title" className="mt-3 max-w-md font-[Georgia,serif] text-4xl leading-tight text-[#102440] md:text-5xl">
            A few useful answers.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#707B8C]">
            Every lender has its own assessment and terms. These answers can help you prepare for an informed discussion.
          </p>
        </div>
        <div className="space-y-3" data-stagger>
          {loanFaqs.map((faq) => (
            <details key={faq.question} className="group rounded-xl border border-slate-200 bg-white p-5 open:border-[#D9C18A] md:p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold text-[#102440] marker:hidden">
                {faq.question}
                <ChevronDown size={19} className="shrink-0 text-[#A1813C] transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-4 max-w-3xl border-t border-slate-100 pt-4 text-sm leading-6 text-[#707B8C]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#FAF9F6] px-5 py-16 md:py-20">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-7 rounded-2xl bg-[#102440] px-6 py-9 text-white md:flex-row md:items-center md:px-10 md:py-11" data-reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D9C18A]">Take the next step</p>
            <h2 className="mt-3 max-w-2xl font-[Georgia,serif] text-3xl leading-tight md:text-4xl">Have a question about a loan option?</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Tell us what you are considering and our team can help you understand where to start.</p>
          </div>
          <a
            href={createWhatsAppUrl('Hello, I have a question about the loan options on your website.')}
            target="_blank"
            rel="noreferrer"
            className="button-lift inline-flex shrink-0 items-center gap-2 rounded-md bg-[#C9A044] px-6 py-4 text-sm font-bold text-white"
          >
            Enquire on WhatsApp <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </div>
  )
}
