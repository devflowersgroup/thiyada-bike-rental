import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, TableProperties } from 'lucide-react'
import {
  categories, formatPrice, periods, useIllustrations, vehicles,
  vehicleName, type Category, type Language,
} from './fleet'
import './fleet.css'

type FleetProps = {
  lang: Language
  onBook: (id: string) => void
}

type Filter = 'All' | Category
const filters: Filter[] = ['All', ...categories]
const thaiFilters: Record<Filter, string> = {
  All: 'ทั้งหมด',
  Scooter: 'สกู๊ตเตอร์',
  Adventure: 'แอดเวนเจอร์',
  Sport: 'สปอร์ต',
  'Off-Road': 'ออฟโรด',
  Cars: 'รถยนต์',
}

function RateTable({ lang }: Pick<FleetProps, 'lang'>) {
  const thai = lang === 'th'
  const details = useRef<HTMLDetailsElement>(null)
  const title = thai ? 'เปรียบเทียบค่าเช่าและเงินมัดจำ' : 'Compare rates & deposits'
  const headings = [...periods.map(p => p[lang]), thai ? 'เงินมัดจำ' : 'Deposit']

  useEffect(() => {
    const revealPricing = () => {
      if (location.hash === '#pricing' && details.current) {
        details.current.open = true
        details.current.scrollIntoView({ block: 'start' })
      }
    }
    revealPricing()
    window.addEventListener('hashchange', revealPricing)
    return () => window.removeEventListener('hashchange', revealPricing)
  }, [])

  return (
    <details
      className="fleet-pricing" ref={details} id="pricing"
      onToggle={event => {
        if (!event.currentTarget.open && location.hash === '#pricing') {
          history.replaceState(history.state, '', location.pathname + location.search)
        }
      }}
    >
      <summary>
        <TableProperties aria-hidden size={20} />
        {title}
        <ChevronDown className="fleet-chevron" aria-hidden size={20} />
      </summary>
      <table aria-label={title}>
        <thead>
          <tr>
            <th scope="col">{thai ? 'รุ่นรถ' : 'Model'}</th>
            {headings.map(label => <th key={label} scope="col">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {vehicles.map(vehicle => {
            const values = [...vehicle.prices, vehicle.deposit]
            return (
              <tr key={vehicle.id}>
                <th scope="row">{vehicleName(vehicle, lang)}</th>
                {values.every(value => value === null)
                  ? <td className="fleet-quote" colSpan={5}>
                      {thai ? 'สอบถามค่าเช่าและเงินมัดจำ' : 'Ask for rates and deposit'}
                    </td>
                  : values.map((value, index) => (
                    <td key={headings[index]}>
                      <span aria-hidden>{headings[index]}</span>
                      {formatPrice(value, lang)}
                    </td>
                  ))
                }
              </tr>
            )
          })}
        </tbody>
      </table>
    </details>
  )
}

export function Fleet({ lang, onBook }: FleetProps) {
  const [category, setCategory] = useState<Filter>('All')
  const [period, setPeriod] = useState(0)
  const reduceMotion = useReducedMotion()
  const thai = lang === 'th'
  const label = (filter: Filter) => thai ? thaiFilters[filter] : filter
  const visible = vehicles.filter(v => category === 'All' || v.category === category)

  return (
    <section id="fleet" className="fleet-section" aria-labelledby="fleet-heading">
      <div className="wrap">
        <div className="fleet-top">
          <h2 id="fleet-heading">
            {thai ? 'รถให้เช่า' : 'Our fleet'}<span aria-hidden>.</span>
          </h2>
          <div className="fleet-periods" role="group" aria-label={thai ? 'ระยะเวลาเช่า' : 'Rental period'}>
            {periods.map((p, index) => (
              <button type="button" key={p.en} aria-pressed={index === period} onClick={() => setPeriod(index)}>
                {p[lang]}
              </button>
            ))}
          </div>
        </div>
        <div className="fleet-toolbar">
          <div className="fleet-filters" role="group" aria-label={thai ? 'ประเภทรถ' : 'Vehicle category'}>
            {filters.map(filter => (
              <button type="button" key={filter} aria-pressed={filter === category} onClick={() => setCategory(filter)}>
                {label(filter)}
              </button>
            ))}
          </div>
          <a href="#pricing" className="fleet-compare">
            <TableProperties aria-hidden size={17} />
            {thai ? 'ตารางราคา' : 'View price list'}
          </a>
        </div>
        <span className="fleet-status" role="status">
          {thai ? `รถ ${visible.length} รุ่น` : `${visible.length} ${visible.length === 1 ? 'model' : 'models'}`}
          {' · '}{label(category)}{' · '}{periods[period][lang]}
        </span>
        <div className="fleet-grid">
          {visible.map(vehicle => {
            const name = vehicleName(vehicle, lang)
            const rate = vehicle.prices[period]
            const buttonLabel = thai ? `สอบถามวันว่างสำหรับ${name}` : `Check availability for ${name}`

            return (
              <motion.article
                key={vehicle.id}
                className="fleet-card"
                layout={reduceMotion ? false : 'position'}
                initial={reduceMotion || category === 'All' ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
              >
                <div className="fleet-photo" data-art={useIllustrations}>
                  <img
                    src={vehicle.image} loading="lazy" decoding="async"
                    alt={useIllustrations ? (thai ? `ภาพประกอบ ${name}` : `Illustration of ${name}`) : name}
                  />
                </div>
                <div className="fleet-card-info">
                  <span className="fleet-category" data-category={vehicle.category}>{label(vehicle.category)}</span>
                  <h3 lang={thai && vehicle.id === 'pickup' ? 'th' : 'en'}>{name}</h3>
                  <div className="fleet-card-bottom">
                    <p>
                      <strong>{formatPrice(rate, lang)}</strong>
                      {rate !== null && <small> / {periods[period].unit[lang]}</small>}
                    </p>
                    <button type="button" aria-label={buttonLabel} onClick={() => onBook(vehicle.id)}>
                      <ArrowUpRight aria-hidden size={22} strokeWidth={2.4} />
                    </button>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
        <p className="fleet-note">
          {useIllustrations && (thai ? 'รูปภาพใช้เพื่อประกอบการนำเสนอเท่านั้น ' : 'Images are illustrative. ')}
          {thai
            ? 'ราคาเป็นราคาอ้างอิง กรุณายืนยันราคาและวันว่างกับทางร้านผ่าน WhatsApp'
            : 'Prices are a guide. Confirm rates and availability with the shop on WhatsApp.'}
        </p>
        <RateTable lang={lang} />
      </div>
    </section>
  )
}
