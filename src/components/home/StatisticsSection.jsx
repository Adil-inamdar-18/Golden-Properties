import { Award, Building2, KeyRound, Users } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../animations/gsapConfig'
import { statistics } from '../../data/statistics'

const icons = { building: Building2, users: Users, key: KeyRound, award: Award }

export default function StatisticsSection() {
  const sectionRef = useRef(null)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      gsap.utils.toArray('[data-stat-number]').forEach((element) => {
        const target = Number(element.dataset.statNumber)
        if (reduced) {
          element.textContent = `${target.toLocaleString('en-IN')}+`
          return
        }
        const counter = { value: 0 }
        gsap.to(counter, {
          value: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', once: true },
          onUpdate: () => {
            element.textContent = `${Math.round(counter.value).toLocaleString('en-IN')}+`
          },
        })
      })
    }, sectionRef)
    return () => context.revert()
  }, [])
  return (
    <section ref={sectionRef} className="pt-20" data-reveal>
      <div className="mx-auto grid max-w-[1380px] grid-cols-2 px-5 md:grid-cols-4 lg:px-8">
        {statistics.map((stat, index) => {
          const Icon = icons[stat.icon]
          return (
            <div key={stat.label} className={`flex items-center gap-3 px-3 py-5 sm:px-7 ${index > 0 ? 'md:border-l md:border-slate-200' : ''}`}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5EBD1] text-[#A1813C]"><Icon size={21} /></span>
              <div>
                <strong data-stat-number={stat.value.replace(/[^0-9]/g, '')} className="block text-2xl text-[#102440] md:text-[30px]">0+</strong>
                <span className="text-xs font-semibold text-[#707B8C] md:text-sm">{stat.label}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
