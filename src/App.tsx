import { useId, useRef, useState, type ReactNode } from 'react'

const assets = '/assets/'
const school = 'https://internationalschooling.org/'
const shell = 'mx-auto w-[calc(100%-32px)] max-w-[1180px] sm:w-[calc(100%-64px)]'
const panel = 'rounded-xl bg-white p-4 shadow-[0_0_2px_#0000000d] sm:p-6'
const button = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-md border px-3 text-center font-semi text-base leading-none transition-colors [@media(pointer:fine)]:min-h-10'
const blue = `${button} border-brand bg-brand text-white hover:border-[#0459c2] hover:bg-[#0459c2] focus-visible:outline-[#173d75]`
const white = `${button} border-brand bg-white text-brand hover:bg-[#f0faff]`

const countries = ['India', 'USA', 'UAE', 'Mexico', 'Brazil', 'Colombia', 'Saudi', 'China', 'Panama', 'Spain', 'Morocco', 'Gulf Students', 'South Africa', 'Japan', 'France', 'Germany']
const grades = ['KG', ...Array.from({ length: 12 }, (_, i) => `Grade-${i + 1}`)]
const rates = { INR: 1, USD: 0.012, AED: 0.044, EUR: 0.011 }
type Currency = keyof typeof rates
type Selection = { country: string; grade: string; currency: Currency; monthly: boolean }
const initial: Selection = { country: 'India', grade: 'Grade-3', currency: 'INR', monthly: false }

const plans = [
  { name: 'Group Learning', icon: '75be8.svg', description: 'Live classes with classmates, guided by certified teachers and a steady weekly rhythm.', fee: 25999, day: 6, features: ['Live classes with peers', 'Certified teachers for every subject'] },
  { name: 'One-to-One Learning', icon: '862e8.svg', description: 'Personal sessions with a dedicated teacher who sets the pace around your child.', fee: 27999, day: 8, features: ['Dedicated teacher for your child', "Lessons paced to your child's needs"] },
]
const services = [
  ['Physical transcript and academic verification', 600],
  ['Printed American high school diploma', 600],
  ['Transfer or migration certificate (printed)', 300],
  ['Notarization and apostille', 200],
  ['Shipping', 'Varies by country'],
  ['Course extension', 'When applicable'],
] as const
const questions = [
  ['What is included in the tuition fee?', 'Tuition includes live classes, academic instruction, weekly progress tracking, and digital report cards.'],
  ['Are there any additional charges apart from the tuition fee?', 'Optional services such as printed documents, notarization, shipping, and course extensions may carry a separate charge. See Additional Services & Charges above.'],
  ['What payment options are available?', 'Use the fee selector to compare a one-time payment with a three-month plan. Confirm the final schedule and available payment methods with admissions.'],
  ['What is the difference between Group Learning and One-to-One Learning?', 'Group Learning is taught live with classmates. One-to-One Learning pairs your child with a dedicated teacher and lessons at their own pace.'],
  ['Do school fees vary by country and grade?', 'Fees can vary by country, grade, and learning option. The selector shows a preview; admissions can confirm the official price for your child.'],
  ['Can I switch from Group Learning to One-to-One Learning?', 'Ask admissions about availability, timing, and any change in fees before switching learning plans.'],
  ['Is there a refund policy?', 'Review the school’s current Fee Refund Policy or ask admissions to confirm the terms that apply to your enrollment.'],
  ['Can I book a demo before enrolling?', 'Yes. Choose Book a demo to see your selection and continue to International Schooling to arrange a demo.'],
]
const resources = ['Mobile App', 'Partnerships', 'Blog', 'Careers', 'Press Release', 'Scholarship Program', 'Free Consultation', 'FAQs', 'Change a Life']
const policies = ['Contact Us', 'Privacy Policy', 'Cookie Settings', 'Terms of Use', 'Guardian Policy', 'Apostille Policy', 'Parent Advisory Enrollment', 'Parent Advisory Communication', 'Fee Refund Policy']
const socials = [
  ['Facebook', '82fda.svg', 'https://www.facebook.com/internationalschooling'],
  ['LinkedIn', 'ffc2d.svg', 'https://www.linkedin.com/school/international-schooling/'],
  ['Instagram', 'a3286.svg', 'https://www.instagram.com/internationalschooling/'],
  ['X', 'cfd2e.svg', 'https://x.com/ISchooling'],
  ['Threads', '527a1.svg', 'https://www.threads.net/@internationalschooling'],
  ['YouTube', '2bf47.svg', 'https://www.youtube.com/@InternationalSchooling'],
]
const menu = [
  ['About', [['About International Schooling', '#about'], ['Admissions', '#admissions']]],
  ['Program', [['Learning plans', '#fees'], ['Additional services', '#services']]],
  ['Resources', [['Frequently Asked Questions', '#faq'], ['Policies & Supports', '#support']]],
] as const

function Art({ file, alt = '', className = '', fallback }: { file: string; alt?: string; className?: string; fallback?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className="text-sm" aria-hidden={!alt}>{fallback ?? (alt || '•')}</span>
    : <img src={assets + file} alt={alt} className={className} onError={() => setFailed(true)} />
}

function Logo() {
  return <span className="relative block aspect-[625/83] w-full overflow-hidden">
    <Art file="854f4.png" alt="International Schooling" className="absolute -top-[65.26%] left-0 h-[251%] w-full max-w-none" />
  </span>
}

function Heading({ title, children }: { title: string; children: ReactNode }) {
  return <div className="mb-6 space-y-2">
    <h2 className="font-semi text-[28px] leading-[1.2] sm:text-[36px]">{title}</h2>
    <p className="font-medium-face text-base leading-[1.2] text-muted">{children}</p>
  </div>
}

function money(amount: number, currency: Currency, spaced = false) {
  if (currency === 'INR') return `₹${spaced ? ' ' : ''}${amount.toLocaleString('en-IN')}`
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 2 }).format(amount * rates[currency])
}

function Filters({ selection, update, label, currency }: { selection: Selection; update: (next: Partial<Selection>) => void; label: string; currency?: boolean }) {
  const controls = [
    { label: 'Country', value: selection.country, options: countries, change: (v: string) => update({ country: v, currency: v === 'India' ? 'INR' : v === 'UAE' ? 'AED' : ['Spain', 'France', 'Germany'].includes(v) ? 'EUR' : 'USD' }) },
    { label: 'Grade', value: selection.grade, options: grades, change: (v: string) => update({ grade: v }) },
  ]
  return <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4" aria-label={label} role="group">
    <div className="grid grid-cols-2 gap-3 lg:w-[588px] lg:gap-7">
      {controls.map((control) => <label key={control.label} className="flex min-w-0 flex-col gap-1 text-sm leading-none">
        {control.label}
        <span className="relative block">
          <select className="min-h-11 w-full cursor-pointer appearance-none rounded-md border border-[#c9c9c9] bg-white py-2 pl-2.5 pr-8 text-sm text-ink [@media(pointer:fine)]:min-h-10" value={control.value} onChange={e => control.change(e.target.value)}>
            {control.options.map(option => <option key={option}>{option}</option>)}
          </select>
          <Art file="6465b.svg" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
        </span>
      </label>)}
    </div>
    <div className="flex flex-wrap items-center gap-1 text-sm lg:flex-nowrap">
      {currency && <label className="relative inline-flex items-center">
        <span className="sr-only">Currency</span>
        <select value={selection.currency} onChange={e => update({ currency: e.target.value as Currency })} className="min-h-11 cursor-pointer appearance-none rounded-md py-2 pl-2.5 pr-8 text-sm text-ink underline underline-offset-4 hover:bg-[#f0faff] lg:pl-5">
          {Object.keys(rates).map(code => <option key={code}>{code}</option>)}
        </select>
        <Art file="6465b.svg" className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
      </label>}
      <div className="flex flex-wrap lg:flex-nowrap" role="group" aria-label="Payment plan">
        {['One time', '3 Month Plan'].map((name, i) => <button key={name} type="button" aria-pressed={selection.monthly === Boolean(i)} onClick={() => update({ monthly: Boolean(i) })} className={`min-h-11 cursor-pointer rounded-md px-2.5 text-sm leading-none whitespace-nowrap [@media(pointer:fine)]:min-h-10 ${selection.monthly === Boolean(i) ? 'bg-brand text-white focus-visible:outline-[#173d75]' : 'text-ink hover:bg-[#f0faff]'}`}>{name}</button>)}
      </div>
    </div>
  </div>
}

function PlanCard({ plan, selection, enroll }: { plan: typeof plans[number]; selection: Selection; enroll: () => void }) {
  const details = useId()
  const [expanded, setExpanded] = useState(false)
  const { country, grade, currency, monthly } = selection
  const reference = country === 'India' && grade === 'Grade-3' && !monthly
  const gradeNumber = Number(grade.split('-')[1] ?? 0)
  const quote = plan.fee + (gradeNumber - 3) * 500
  const tuition = reference ? 300 : quote
  const formatted = (amount: number) => money(amount, currency)
  return <article className="flex min-w-0 flex-col gap-[25px] rounded-md bg-white p-4 shadow-[0_0_2px_#00000026]">
    <div className="flex items-center gap-4 sm:min-h-[58px] sm:gap-[25px]">
      <span className="grid size-[39px] shrink-0 place-items-center rounded-lg bg-brand text-white"><Art file={plan.icon} /></span>
      <div className="space-y-1 text-base">
        <h3 className="font-semi leading-none text-brand">{plan.name}</h3>
        <p className="leading-[1.2] text-muted">{plan.description}</p>
      </div>
    </div>
    <div className="space-y-6 rounded-2xl bg-fee p-4 text-base leading-[1.2]">
      <div className="space-y-1">
        <p className="font-semi text-[32px] text-[#172b4d]">{money(quote, currency, true)}</p>
        <p className="text-[#009655]">{reference ? `Less than ${formatted(plan.day)}/day · Save ${formatted(300)}` : monthly ? `3 monthly payments from ${formatted(Math.floor(tuition / 3))}` : 'Sample one-time tuition'}</p>
      </div>
      <dl className="space-y-4">
        <div className="space-y-6 border-y border-[#e5e5e5] py-4">
          <div className="grid grid-cols-[auto_1fr] gap-3"><dt className="text-muted">Payment frequency</dt><dd className="text-right">{monthly ? 'Monthly, over 3 months' : 'One-time, before classes start'}</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-muted">{monthly ? 'First monthly payment' : 'Tuition (one-time)'}</dt><dd>{formatted(monthly ? Math.floor(tuition / 3) : tuition)}</dd></div>
        </div>
        <div className="flex justify-between gap-3 font-medium-face"><dt>Total</dt><dd>{formatted(tuition)}</dd></div>
      </dl>
    </div>
    <ul className="space-y-4 text-base leading-[1.2] text-muted">
      {[...plan.features, 'Weekly progress tracking', 'Digital report cards for parents'].map(feature => <li className="flex items-start gap-2" key={feature}><Art file="76364.svg" className="mt-px shrink-0" fallback="✓" />{feature}</li>)}
    </ul>
    <div className="mt-auto flex flex-col gap-2">
      <button type="button" className={blue} onClick={enroll}>Enroll Now</button>
      <button type="button" aria-expanded={expanded} aria-controls={details} onClick={() => setExpanded(!expanded)} className="flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-md font-medium-face text-brand hover:bg-[#f0faff] [@media(pointer:fine)]:min-h-10">
        {expanded ? 'Hide details' : 'View details'} <Art file="5ca7d.svg" className={expanded ? 'rotate-180' : ''} />
      </button>
      <div id={details} hidden={!expanded} className="rounded-md bg-[#f0faff] p-3 text-sm leading-relaxed text-ink">
        <p className="font-semi">{country} · {grade} · {currency}</p>
        <p>{monthly ? `The first two payments are ${formatted(Math.floor(tuition / 3))} each and the final payment is ${formatted(tuition - 2 * Math.floor(tuition / 3))}. ` : ''}Prices are illustrative. Please confirm final tuition and charges with admissions.</p>
      </div>
    </div>
  </article>
}

function Note({ children }: { children: ReactNode }) {
  return <p className="flex items-start gap-1 text-base leading-[1.2] text-muted"><Art file="52652.svg" className="mt-px shrink-0" fallback="ⓘ" /><span>{children}</span></p>
}

export default function App() {
  const [selection, setSelection] = useState(initial)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [nav, setNav] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const [modal, setModal] = useState({ title: '', plan: '' })
  const dialog = useRef<HTMLDialogElement>(null)
  const update = (next: Partial<Selection>) => setSelection(current => ({ ...current, ...next }))
  const open = (title: string, plan = '') => {
    setModal({ title, plan })
    dialog.current?.showModal()
  }
  const pickCountry = (country: string) => update({ country, currency: ['France', 'Germany', 'Spain'].includes(country) ? 'EUR' : country === 'UAE' ? 'AED' : 'USD' })
  const admissions = ['Book a demo', 'Enroll Now', 'Callback', 'Connect on live chat', 'WhatsApp', 'Free Consultation', 'Contact Us'].includes(modal.title)

  return <div id="top" className="min-h-dvh bg-[#f7f8fb] text-[#171d22]">
    <header className="sticky top-0 z-30 bg-white" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setNav(null) }} onKeyDown={e => {
      if (e.key === 'Escape' && (nav || mobile)) {
        if (nav) document.getElementById(`nav-${nav}`)?.focus()
        else document.getElementById('mobile-toggle')?.focus()
        setNav(null)
        if (!nav) setMobile(false)
      }
    }}>
      <div className={`${shell} flex min-h-[68px] flex-wrap items-center justify-between gap-x-5 lg:min-h-[82px] lg:gap-x-8`}>
        <a href="#top" aria-label="International Schooling home" className="inline-flex min-h-11 w-[min(67%,301.205px)] items-center lg:w-[clamp(205px,24vw,301.205px)]" onClick={() => { setMobile(false); setNav(null) }}><Logo /></a>
        <button type="button" id="mobile-toggle" aria-expanded={mobile} aria-controls="site-nav" onClick={() => { setMobile(!mobile); setNav(null) }} className="min-h-11 cursor-pointer rounded-md border border-[#c9c9c9] px-3 text-sm text-ink lg:hidden">{mobile ? 'Close' : 'Menu'}</button>
        <div id="site-nav" className={`${mobile ? 'flex' : 'hidden'} basis-full flex-col gap-2 pb-4 lg:flex lg:min-w-0 lg:flex-1 lg:basis-auto lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:pb-0`}>
          <nav aria-label="Main navigation" className="flex flex-col lg:flex-row lg:gap-3 xl:gap-6">
            {menu.map(([name, links]) => <div key={name} className="relative">
              <button type="button" id={`nav-${name}`} aria-expanded={nav === name} aria-controls={`links-${name}`} onClick={() => setNav(nav === name ? null : name)} className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-1 rounded-md text-ink hover:text-brand">{name}<Art file="7cd9c.svg" className={nav === name ? 'rotate-180' : ''} /></button>
              <div id={`links-${name}`} hidden={nav !== name} className="z-10 rounded-lg border border-[#eaeaea] bg-white p-1 shadow-md lg:absolute lg:top-full lg:left-0 lg:min-w-56">
                {links.map(([text, href]) => <a key={text} className="flex min-h-11 items-center rounded px-3 text-sm hover:bg-[#f0faff]" href={href} onClick={() => { setNav(null); setMobile(false) }}>{text}</a>)}
              </div>
            </div>)}
          </nav>
          <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap xl:gap-4">
            <button type="button" onClick={() => open('Callback')} className="flex min-h-11 cursor-pointer items-center justify-center gap-1 rounded-md px-2.5 font-medium-face text-ink hover:bg-[#f0faff]"><Art file="db174.svg" />Callback</button>
            <button type="button" onClick={() => open('Log in')} className={`${button} min-w-[86px] border-muted bg-white text-ink hover:bg-[#f0faff] xl:min-w-[104px]`}>Log in</button>
            <button type="button" onClick={() => open('Enroll Now')} className={`${blue} whitespace-nowrap xl:min-w-[104px]`}>Enroll Now</button>
          </div>
        </div>
      </div>
    </header>

    <main>
      <section className="bg-hero text-white">
        <div className={`${shell} flex flex-col items-start justify-between gap-8 py-10 sm:py-14 md:min-h-[441px] md:flex-row md:items-center`}>
          <div className="min-w-0 flex-1 space-y-6">
            <div className="space-y-3">
              <h1 className="font-semi text-[clamp(34px,5vw,48px)] leading-[1.2]">Quality education.<br />Flexible fees.</h1>
              <p className="font-medium-face text-base leading-[1.2]">Explore KG to 12 school fees.<br />Compare learning options, and find the right payment plan.</p>
            </div>
            <div className="grid w-full max-w-[441px] grid-cols-2 gap-3 sm:gap-[19px]">
              <a href="#fees" className={`${button} border-white text-white hover:bg-white/15`}>Explore fees <Art file="69fdc.svg" fallback="↓" /></a>
              <button type="button" className={white} onClick={() => open('Book a demo')}>Book a demo</button>
            </div>
          </div>
          <div className="relative aspect-[465/288] w-full max-w-[465px] self-center overflow-hidden md:w-[42%]">
            <Art file="ecf3c.png" alt="Students in online learning circles" className="absolute -top-[14.96%] -left-[7.61%] h-[124.8%] w-[115.71%] max-w-none" />
          </div>
        </div>
      </section>

      <div className={`${shell} relative space-y-14 py-14 lg:space-y-[90px] lg:py-[90px]`}>
        <section id="fees" className="scroll-mt-24">
          <Heading title="Find the right learning plan for your child">Select your country and your child's grade to explore available learning options and fees.</Heading>
          <div className={`${panel} space-y-[26px]`}>
            <Filters selection={selection} update={update} label="Learning plan filters" currency />
            <div className="grid gap-5 md:grid-cols-2 lg:gap-[38px]" aria-live="polite">
              {plans.map(plan => <PlanCard key={plan.name} plan={plan} selection={selection} enroll={() => open('Enroll Now', plan.name)} />)}
            </div>
            <Note>Additional service charges may apply.{(selection.monthly || selection.country !== 'India' || selection.grade !== 'Grade-3' || selection.currency !== 'INR') && ' Displayed prices are estimates for this preview.'}</Note>
          </div>
        </section>

        <section id="services" className="scroll-mt-24">
          <Heading title="Additional Services & Charges">Know the complete cost, including optional services.</Heading>
          <div className={`${panel} space-y-[26px]`}>
            <Filters selection={selection} update={update} label="Additional services filters" />
            <div className="flex flex-col items-center gap-4 md:flex-row lg:gap-[38px]">
              <div className="w-full max-w-[292px] md:w-1/4 lg:w-[292px] lg:shrink-0">
                <Art file="eda7f.svg" alt="Document with approval checkmark" className="mx-auto h-auto max-w-full" />
              </div>
              <div className="w-full min-w-0 overflow-hidden rounded-lg border border-[#eaeaea]">
                <table className="w-full table-fixed border-collapse text-left text-base leading-[1.2]" aria-label="Additional service fees">
                  <thead className="bg-[#f0faff] font-semi">
                    <tr className="sm:h-11"><th scope="col" className="p-2.5">Service</th><th scope="col" className="w-[36%] p-2.5 text-center sm:w-1/2">Additional Fee</th></tr>
                  </thead>
                  <tbody>
                    {services.map(([name, fee]) => <tr key={name} className="border-t border-[#eaeaea] sm:h-11">
                      <td className="border-r border-[#eaeaea] p-2.5">{name}</td>
                      <td className="p-2.5 text-center">{typeof fee === 'number' ? money(fee, selection.currency) : fee}{fee === 200 ? ' / document' : ''}</td>
                    </tr>)}
                  </tbody>
                </table>
              </div>
            </div>
            <Note><strong className="font-bold-face">Note:</strong> Shipping and course extension charges may apply separately. Please confirm applicable charges with our admissions team.{selection.monthly && ' Optional services are charged separately from the tuition payment plan.'}</Note>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24">
          <Heading title="Frequently Asked Questions">Find answers to common questions about school fees, learning plans, and payment options.</Heading>
          <div className={panel}>
            <div className="max-w-[1058px] divide-y divide-[#eaeaea]">
              {questions.map(([question, answer], i) => <div key={question} className="relative">
                <h3>
                  <button type="button" aria-expanded={openFaq === i} aria-controls={`answer-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-sm px-2.5 py-4 text-left font-medium-face text-base leading-[1.2] hover:bg-[#f0faff]">
                    <span>{String(i + 1).padStart(2, '0')}. {question}</span><Art file="f2ff3.svg" className="shrink-0" />
                  </button>
                </h3>
                <p hidden={openFaq !== i} id={`answer-${i}`} className="-mt-1.5 px-2.5 pb-4 pr-10 text-base leading-[1.2] text-muted">{answer}</p>
              </div>)}
            </div>
          </div>
        </section>

        <section id="admissions" className="relative mx-auto flex min-h-[188px] max-w-[1176px] scroll-mt-24 flex-col justify-center gap-5 overflow-hidden rounded-xl bg-admissions px-5 py-8 text-white sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20" aria-hidden="true">
            <Art file="5d466.png" className="absolute -top-[39.16%] left-[42.18%] h-[244.33%] w-[58.59%] max-w-none" />
          </div>
          <div className="relative space-y-3">
            <h2 className="max-w-[717px] font-semi text-[30px] leading-[1.1] sm:text-[40px]">Ready to enroll ? Talk to an admissions advisor.</h2>
            <p className="font-medium-face leading-[1.2]">We'll walk you through the plan, payment schedule and documents.</p>
          </div>
          <div className="relative flex flex-wrap gap-3 lg:shrink-0 xl:gap-6">
            <button type="button" onClick={() => open('Book a demo')} className={`${white} min-w-[134px]`}>Book a demo</button>
            <button type="button" onClick={() => open('Enroll Now')} className={`${blue} min-w-[104px]`}>Enroll Now</button>
          </div>
        </section>
      </div>
    </main>

    <footer id="support" className="scroll-mt-24 bg-footer text-white">
      <div className="mx-auto w-[calc(100%-32px)] max-w-[1500px] pt-10 sm:w-[calc(100%-64px)] lg:pt-[50px]">
        <div className="grid grid-cols-1 gap-8 pb-3 sm:grid-cols-2 xl:grid-cols-[1.25fr_1.05fr_0.56fr_0.74fr] xl:gap-[5.4%]">
          <div id="about" className="scroll-mt-24 space-y-[26px]">
            <a href="#top" className="block w-full max-w-[321.205px] rounded-md bg-white p-2.5 text-brand"><Logo /></a>
            <p className="max-w-[445px] font-medium-face leading-[1.2]">A global online school for KG to Grade 12, offering flexible, high-quality education for students around the world.</p>
            <div className="flex flex-wrap gap-2">
              {socials.map(([name, icon, href]) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid size-11 place-items-center rounded-lg bg-white text-brand hover:bg-[#e2f4ff] [@media(pointer:fine)]:size-[39px]"><Art file={icon} /></a>)}
            </div>
          </div>
          <div>
            <h2 className="mb-4 font-semi leading-none">Countries</h2>
            <ul className="flex flex-wrap items-center gap-y-1 sm:gap-y-2">
              {countries.slice(1).map((country, i) => <li key={country} className="flex items-center">
                <a href="#fees" onClick={() => pickCountry(country)} className="inline-flex min-h-11 items-center px-2.5 py-1.5 font-medium-face hover:underline [@media(pointer:fine)]:min-h-0">{country}</a>{i < countries.length - 2 && <span aria-hidden="true">|</span>}
              </li>)}
            </ul>
          </div>
          {([['Countries', resources], ['Policies & Supports', policies]] as const).map(([title, list]) => <div key={title}>
            <h2 className="mb-4 font-semi leading-none">{title}</h2>
            <ul>{list.map(label => <li key={label}>
              {label === 'FAQs'
                ? <a href="#faq" className="inline-flex min-h-11 items-center px-2.5 py-1.5 font-medium-face leading-[1.2] hover:underline [@media(pointer:fine)]:min-h-0">{label}</a>
                : <button type="button" onClick={() => open(label)} className="min-h-11 cursor-pointer px-2.5 py-1.5 text-left font-medium-face leading-[1.2] hover:underline [@media(pointer:fine)]:min-h-0">{label}</button>}
            </li>)}</ul>
          </div>)}
        </div>
        <p className="border-t border-[#c9c9c9] pt-[17px] pb-[calc(76px+env(safe-area-inset-bottom))] font-semi leading-tight min-[1320px]:pb-[calc(96px+env(safe-area-inset-bottom))]">Copyright: © 2026 International Schooling. All Rights Reserved.</p>
      </div>
    </footer>

    <aside aria-label="Contact options" className="fixed right-[calc(1rem+env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-20 flex items-center gap-[9px] lg:right-[calc(1.5rem+env(safe-area-inset-right))] lg:bottom-[calc(1.5rem+env(safe-area-inset-bottom))]">
      <div className="relative mr-1 hidden rounded-md bg-white p-4 text-sm leading-none shadow-[0_0_2px_#00000026] min-[1320px]:block">
        <p className="mb-1 font-semi">Connect on live chat</p>
        <p className="text-ink">Talk to representative live.</p>
        <Art file="b8cae.svg" className="absolute top-1/2 -right-2 -translate-y-1/2 rotate-90" />
      </div>
      <button type="button" aria-label="Connect on live chat" onClick={() => open('Connect on live chat')} className="grid size-11 cursor-pointer place-items-center rounded-lg bg-brand text-white shadow-sm hover:bg-[#0459c2] focus-visible:outline-[#173d75] [@media(pointer:fine)]:size-[39px]"><Art file="da695.svg" /></button>
      <button type="button" aria-label="WhatsApp contact" onClick={() => open('WhatsApp')} className="grid size-11 cursor-pointer place-items-center rounded-lg bg-[#23ce2e] text-[#171d22] shadow-sm hover:bg-[#16ae20] [@media(pointer:fine)]:size-[39px]"><Art file="4bf91.svg" /></button>
    </aside>

    <dialog ref={dialog} aria-labelledby="dialog-title" onClick={e => { if (e.currentTarget === e.target) e.currentTarget.close() }} className="m-auto w-[calc(100%-32px)] max-w-md rounded-xl bg-white p-0 text-[#171d22] shadow-xl backdrop:bg-[#172b4d]/55">
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h2 id="dialog-title" className="pt-2 font-semi text-2xl leading-tight">{modal.title}</h2>
          <button type="button" aria-label="Close dialog" onClick={() => dialog.current?.close()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-[#c9c9c9] text-2xl hover:bg-[#f0faff]">×</button>
        </div>
        {admissions && <p className="rounded-md bg-[#f0faff] p-3 text-sm text-ink">{modal.plan && `${modal.plan} · `}{selection.country} · {selection.grade} · {selection.monthly ? '3 Month Plan' : 'One time'}</p>}
        <p className="text-base leading-relaxed text-ink">{admissions ? 'Continue to International Schooling to contact admissions. This preview does not send messages, make bookings, or submit enrollments.' : modal.title === 'Log in' ? 'Continue to International Schooling to access the school portal. This preview does not collect login details.' : `Visit International Schooling for current information about ${modal.title}.`}</p>
        <a href={school} target="_blank" rel="noreferrer" className={blue}>Open International Schooling <span aria-hidden="true">↗</span></a>
      </div>
    </dialog>
  </div>
}
