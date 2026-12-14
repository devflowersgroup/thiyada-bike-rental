import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, Globe, MapPin, MapPinned, Menu, Phone, Plus, Wrench, X } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import { Fleet } from './FleetSection'
import { Booking } from './Booking'
import { Burst, Helmet, WhatsApp } from './Icons'
import { links, benefits, steps, places, questions, maps, whatsapp, facebook } from './content'
import { vehicles, type Language } from './fleet'

type Localized = { lang: Language }
const newTab = { target: '_blank', rel: 'noopener noreferrer' }
const startRate = Math.min(...vehicles.flatMap(v => v.prices[0] == null ? [] : [parseInt(String(v.prices[0]).replaceAll(',', ''), 10)]))
const logo = <img src="/images/logo.webp" alt="Thiyada Bike Rental" height="204" width="480" className="brand" />
const icons = [Helmet, MapPinned, CalendarDays, Wrench]

function Header({ lang }: Localized) {
  const thai = lang === 'th'
  const [panel, setPanel] = useState<'nav' | 'language' | null>(null)
  const header = useRef<HTMLElement>(null)
  const languageButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [hash, setHash] = useState('')
  useEffect(() => {
    const change = () => setHash(location.hash)
    change()
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    if (!panel) return
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setPanel(null)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        (panel === 'nav' ? menuButton : languageButton).current?.focus()
        setPanel(null)
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [panel])

  return <header ref={header} className="topbar" id="top">
    <div className="wrap topbar-inner flex items-center justify-between">
      <a href="#home" onClick={() => setPanel(null)}>{logo}</a>
      <nav id="nav-menu" data-open={panel === 'nav'} aria-label={thai ? 'เมนูหลัก' : 'Main'}>
        {links.map(l => <a key={l.id} href={'#' + l.id} onClick={() => setPanel(null)}>{l[lang]}</a>)}
      </nav>
      <div className="nav-actions flex items-center">
        <div className="relative">
          <button ref={languageButton} type="button" className="lang-toggle flex items-center"
            aria-label={thai ? 'เปลี่ยนภาษา' : 'Change language'} aria-expanded={panel === 'language'} aria-controls="languages"
            onClick={() => setPanel(panel === 'language' ? null : 'language')}>
            <Globe size={18} aria-hidden/>{lang.toUpperCase()}<ChevronDown size={15} aria-hidden />
          </button>
          <div className="lang-options" id="languages" hidden={panel !== 'language'}>
            <a lang="en" href={'/' + hash}>English {!thai && <Check size={17}/>}</a>
            <a lang="th" href={'/th/' + hash}>ไทย {thai && <Check size={17}/>}</a>
          </div>
        </div>
        <a className="nav-contact flex items-center" href={whatsapp} {...newTab}><WhatsApp size={21}/>WhatsApp</a>
        <button type="button" className="hamburger" aria-label={thai ? 'เมนู' : 'Menu'}
          ref={menuButton} aria-controls="nav-menu" aria-expanded={panel === 'nav'}
          onClick={() => setPanel(panel === 'nav' ? null : 'nav')}>{panel === 'nav' ? <X /> : <Menu/>}</button>
      </div>
    </div>
  </header>
}

function Hero({ lang, book }: Localized & { book: () => void }) {
  const thai = lang === 'th'
  return <>
    <section className="hero" id="home">
      <div className="hero-art">
        <picture>
          <source media="(max-width: 650px)" srcSet="/images/hero-small.webp"/>
          <img src="/images/hero.webp" alt="" fetchPriority="high" width="1860" height="846" />
        </picture>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-content">
          <div className="hero-title-area">
            <div className="eyebrow inline-flex items-center">
              <MapPin size={19} strokeWidth={2.5} aria-hidden/>
              {thai ? 'หัวหิน ประเทศไทย' : 'Hua Hin, Thailand'}
            </div>
            {thai ? <h1 className="thai-slogan">รถที่ใช่<br/>สไตล์คุณ<br/><em>หัวหินในแบบคุณ</em></h1> :
              <h1 className="headline">
                <span>Your bike.</span> <span>Your rules.</span>
                <img width="1220" height="407" src="/images/headline.webp" alt="Your Hua Hin." fetchPriority="high"/>
              </h1>}
          </div>
          <p className="hero-desc">{thai
            ? 'เที่ยวหัวหินบนสองล้อ เช่าสกู๊ตเตอร์ รถสปอร์ต หรือรถแอดเวนเจอร์ พร้อมบริการส่งรถถึงที่พัก'
            : 'Explore Thailand on two wheels. Rent a scooter, sport bike or adventure motorcycle with delivery to your door.'}</p>
          <div className="hero-buttons flex items-center">
            <button type="button" className="action primary" onClick={book}>
              <WhatsApp size={23}/>{thai ? 'สอบถามรถว่าง' : 'Check availability'}
            </button>
            <a href="#fleet" className="action secondary">{thai ? 'ดูรถให้เช่า' : 'View fleet'}<ArrowDown size={20} strokeWidth={2.5} aria-hidden/></a>
          </div>
        </div>
        <a className="price-stamp" href="#pricing" aria-label={thai ? 'ดูราคาเริ่มต้น ' + startRate + ' บาทต่อวัน' : 'View rates from ฿' + startRate + ' per day'}>
          <Burst/>
          <span>{thai ? 'เริ่มต้น' : 'From'}</span>
          <strong lang="en"><b>฿</b>{startRate}</strong>
          <span>{thai ? 'ต่อวัน' : 'Per day'}</span>
        </a>
      </div>
    </section>
    <div className="benefits">
      <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
        {benefits.map((item,index) => {
          const Icon = icons[index]
          return <li key={item.en[0]}>
            <Icon size={38} strokeWidth={1.9} aria-hidden/>
            <div><strong>{item[lang][0]}</strong><span>{item[lang][1]}</span></div>
          </li>
        })}
      </ul>
    </div>
  </>
}

function Guide({ lang }: Localized) {
  const thai = lang === 'th'
  return <>
    <section className="how dark-section" id="how">
      <div className="wrap space-y-10">
        <h2 className="title">{thai ? 'วิธีเช่ารถ' : 'How it works'}<i>.</i></h2>
        <ol className="grid gap-8 md:grid-cols-3 md:gap-11">
          {steps.map((step,i) => <li key={step.en[0]}>
            <span aria-hidden>0{i+1}</span>
            <h3>{step[lang][0]}</h3><p>{step[lang][1]}</p>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="explore" id="explore">
      <div className="wrap">
        <h2 className="title">{thai ? 'เที่ยวหัวหิน' : 'Explore Hua Hin'}<i>.</i></h2>
        <p>{thai ? 'แวะชายหาด ชมสถานีรถไฟเก่า และขึ้นไปชมวิวชายฝั่งจากเขาตะเกียบ แตะที่ภาพเพื่อเปิดแผนที่' : 'Start at the beach, stop by the old railway station and take in the coast from Khao Takiab. Tap a stop to open the map.'}</p>
        <div className="destinations grid gap-3 md:grid-cols-3">
          {places.map(place => <a key={place.img} href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place.query)} {...newTab}>
            <img alt="" src={'/images/'+place.img+'.webp'} loading="lazy" width="640" height="647"/>
            <h3>{place[lang]}<ArrowUpRight aria-hidden/></h3>
          </a>)}
        </div>
      </div>
    </section>
    <section className="about dark-section" id="about">
      <div className="wrap about-columns grid items-center md:grid-cols-2">
        <img src="/images/poster.webp" width="1254" height="1254" loading="lazy" alt="Thiyada Bike Rental Hua Hin · +66 82 657 5485"/>
        <div>
          <h2 className="title">{thai ? 'รู้จัก Thiyada' : 'Meet Thiyada'}<i>.</i></h2>
          <p>{thai ? 'Thiyada ดูแลร้านเช่ามอเตอร์ไซค์ในหัวหินด้วยตัวเอง บอกเราว่าคุณอยากไปที่ไหน เราช่วยแนะนำรถที่เหมาะกับทริปของคุณได้ ตั้งแต่สกู๊ตเตอร์ขี่ในเมืองไปจนถึงรถแอดเวนเจอร์' : 'Thiyada runs this local motorbike rental shop in Hua Hin. Tell her where you’re headed and she’ll help you choose a ride, from an easy scooter for town to an adventure bike for a longer trip.'}</p>
          <h3 id="gear">{thai ? 'ร้านอุปกรณ์ขับขี่' : 'Gear shop'}</h3>
          <p>{thai ? 'เลือกดูหมวกกันน็อก ถุงมือ รองเท้าบูต แว่นตา และอุปกรณ์เสริมที่ร้าน มีแบรนด์ Fox, FUSE, Acerbis และ O’Neal สอบถามขนาดและสินค้าที่มีได้ก่อนแวะมา' : 'Browse helmets, gloves, boots, goggles and accessories at the shop. We carry Fox, FUSE, Acerbis and O’Neal. Message us to check sizes and stock before you visit.'}</p>
          <a className="action secondary" href="#location">{thai ? 'ดูที่ตั้งร้าน' : 'Find the shop'}<MapPin size={19} aria-hidden/></a>
        </div>
      </div>
    </section>
  </>
}

function Contact({lang, book}: Localized & {book: () => void}) {
  const th = lang === 'th'
  return <>
    <section className="faq wrap grid md:grid-cols-[1fr_2fr]" id="faq">
      <div>
        <h2 className="title">{th ? 'คำถามที่พบบ่อย' : 'FAQ'}<i>.</i></h2>
        <a className="textlink" href={whatsapp} {...newTab}>{th ? 'สอบถามทาง WhatsApp' : 'Ask on WhatsApp'}<ArrowUpRight size={18}/></a>
      </div>
      <div className="answers">
        {questions.map(q => <details name="questions" key={q.en[0]}>
          <summary>{q[lang][0]}<Plus aria-hidden /></summary>
          <p>{q[lang][1]}</p>
        </details>)}
      </div>
    </section>
    <section className="location" id="location">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="title">{th ? 'ที่ตั้งร้าน' : 'Find us'}<i>.</i></h2>
          <address className="flex flex-col gap-4">
            <a href={maps} {...newTab}><MapPin/>{th ? '299/2 หมู่ 7 หัวหิน ประจวบคีรีขันธ์ 77110 ประเทศไทย' : '299/2 Moo 7, Hua Hin, Prachuap Khiri Khan 77110, Thailand'}</a>
            <p><Clock3/>{th ? 'เปิดทุกวัน 10.00 – 18.00 น.' : 'Open daily, 10 am – 6 pm'}</p>
            <a href="tel:+66826575485"><Phone/>+66 82 657 5485</a>
          </address>
          <a className="textlink" href={maps} {...newTab}>{th ? 'เปิดใน Google Maps' : 'Open in Google Maps'}<ArrowUpRight size={18}/></a>
        </div>
        <iframe title={th ? 'แผนที่ร้าน Thiyada Bike Rental' : 'Map of Thiyada Bike Rental'} loading="lazy" allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={'https://www.google.com/maps?q=12.578885,99.925446&z=16&output=embed&hl=' + lang} />
      </div>
    </section>
    <section className="last-call">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <h2 className="title">{th ? 'พร้อมออกเดินทางหรือยัง' : 'Ready to ride?'}</h2>
        <button className="action" type="button" onClick={book}><WhatsApp/>{th ? 'สอบถามรถว่าง' : 'Check availability'}</button>
      </div>
    </section>
  </>
}

export default function App({ lang }: Localized) {
  const [booking, setBooking] = useState<string | null>(null)
  const book = () => setBooking('')
  return <MotionConfig reducedMotion="user">
    <a href="#fleet" className="skip-link">{lang === 'th' ? 'ข้ามไปยังรายการรถ' : 'Skip to fleet'}</a>
    <Header lang={lang}/>
    <main>
      <Hero lang={lang} book={book}/>
      <Fleet lang={lang} onBook={setBooking}/>
      <Guide lang={lang}/>
      <Contact lang={lang} book={book}/>
    </main>
    <footer className="dark-section">
      <div className="wrap flex flex-wrap items-center gap-6">
        <a href="#home">{logo}</a>
        <span>© Thiyada Bike Rental</span>
        <a href={facebook} {...newTab}>Facebook <ArrowUpRight size={16}/></a>
        <a href={whatsapp} {...newTab}>WhatsApp <ArrowUpRight size={16}/></a>
        <a href="#home">{lang === 'th' ? 'กลับด้านบน' : 'Back to top'} <ArrowUp size={16}/></a>
      </div>
    </footer>
    <a href={whatsapp} {...newTab} className="floating-contact" aria-label={lang === 'th' ? 'แชทกับร้านทาง WhatsApp' : 'Chat with Thiyada on WhatsApp'}><WhatsApp size={33}/></a>
    {booking !== null && <Booking lang={lang} initialId={booking} onClose={() => setBooking(null)}/>}
  </MotionConfig>
}
