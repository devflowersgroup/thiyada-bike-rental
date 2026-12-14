import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, ChevronDown, MapPin, X } from 'lucide-react'
import { vehicles, vehicleName } from './fleet'
import { WhatsApp } from './Icons'
import { whatsapp } from './content'
import './booking.css'

type BookingProps = {
  lang: 'en' | 'th'
  initialId: string
  onClose: () => void
}

type Field = 'model' | 'start' | 'end'

const copy = {
  en: {
    title: 'Check availability',
    close: 'Close booking form',
    model: 'Vehicle',
    choose: 'Choose a model',
    start: 'Start date',
    end: 'Return date',
    address: 'Delivery address',
    optional: 'optional',
    placeholder: 'Hotel, condo, villa or street address',
    note: 'WhatsApp will open with your request ready to send. Your rental is only booked once Thiyada confirms it.',
    submit: 'Continue to WhatsApp',
    missingModel: 'Choose a vehicle.',
    missingStart: 'Enter a valid start date.',
    missingEnd: 'Enter a valid return date.',
    past: 'Choose today or later in Thailand.',
    beforeStart: 'Choose a date on or after the start date.',
    greeting: 'Hi Thiyada! Is this vehicle available for rent?',
    delivery: 'Could you confirm delivery and any fees?',
    quote: 'Could you confirm the rental price and deposit? Thank you!',
  },
  th: {
    title: 'สอบถามรถว่าง',
    close: 'ปิดแบบฟอร์ม',
    model: 'รุ่นรถ',
    choose: 'เลือกรุ่นรถ',
    start: 'วันรับรถ',
    end: 'วันคืนรถ',
    address: 'สถานที่จัดส่งรถ',
    optional: 'ไม่บังคับ',
    placeholder: 'ชื่อโรงแรม คอนโด วิลล่า หรือที่อยู่',
    note: 'WhatsApp จะเปิดพร้อมข้อความให้คุณกดส่ง การจองจะสมบูรณ์เมื่อได้รับการยืนยันจากทางร้านเท่านั้น',
    submit: 'ไปที่ WhatsApp',
    missingModel: 'กรุณาเลือกรุ่นรถ',
    missingStart: 'กรุณาระบุวันรับรถให้ถูกต้อง',
    missingEnd: 'กรุณาระบุวันคืนรถให้ถูกต้อง',
    past: 'กรุณาเลือกวันนี้หรือวันถัดไปตามเวลาประเทศไทย',
    beforeStart: 'วันคืนรถต้องไม่ก่อนวันรับรถ',
    greeting: 'สวัสดี สนใจเช่ารถรุ่นนี้ ไม่ทราบว่ามีรถว่างไหม',
    delivery: 'รบกวนแจ้งว่าสามารถจัดส่งรถได้ไหม และมีค่าจัดส่งเท่าไร',
    quote: 'รบกวนแจ้งค่าเช่าและเงินมัดจำด้วย ขอบคุณมาก',
  },
}

// The date input takes an ISO calendar date. Use the shop's day even for visitors overseas.
const shopDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit',
})

export function Booking({ lang, initialId, onClose }: BookingProps) {
  const t = copy[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const [model, setModel] = useState(vehicles.some(v => v.id === initialId) ? initialId : '')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [address, setAddress] = useState('')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const today = shopDate.format(new Date())

  useEffect(() => {
    const modal = dialog.current!
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    modal.showModal()
    return () => {
      modal.close()
      root.style.overflow = previous
    }
  }, [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const vehicle = vehicles.find(v => v.id === model)
    const invalid: Partial<Record<Field, string>> = {}
    const now = shopDate.format(new Date())
    if (!vehicle) invalid.model = t.missingModel
    if (!start) invalid.start = t.missingStart
    else if (start < now) invalid.start = t.past
    if (!end) invalid.end = t.missingEnd
    else if (end < start) invalid.end = t.beforeStart
    else if (end < now) invalid.end = t.past
    setErrors(invalid)
    const first = Object.keys(invalid)[0]
    if (first || !vehicle) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    const lines = [
      t.greeting, '',
      `${t.model}: ${vehicleName(vehicle, lang)}`,
      `${t.start}: ${start}`,
      `${t.end}: ${end}`,
    ]
    if (address.trim()) lines.push(`${t.address}: ${address.trim()}`, t.delivery)
    lines.push('', t.quote)
    window.open(`${whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer')
  }

  function fieldProps(key: Field) {
    return {
      id: 'booking-' + key,
      name: key,
      required: true,
      'aria-invalid': !!errors[key],
      'aria-describedby': errors[key] ? 'booking-error-' + key : undefined,
    }
  }

  function error(key: Field) {
    return errors[key] && <span role="alert" id={'booking-error-' + key} className="booking-error">{errors[key]}</span>
  }

  return (
    <dialog
      className="booking-dialog"
      aria-labelledby="booking-title"
      lang={lang}
      ref={dialog}
      onCancel={event => { event.preventDefault(); onClose() }}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
    >
      <form className="booking-form" onSubmit={submit} noValidate>
        <div className="booking-heading">
          <h2 id="booking-title">{t.title}</h2>
          <button type="button" className="booking-close" aria-label={t.close} onClick={onClose}>
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <div className="booking-field">
          <label htmlFor="booking-model">{t.model}</label>
          <div className="booking-control">
            <select {...fieldProps('model')} value={model} onChange={e => {
              setModel(e.target.value)
              setErrors(prev => ({ ...prev, model: undefined }))
            }}>
              <option value="" disabled>{t.choose}</option>
              {vehicles.map(v => <option key={v.id} value={v.id}>{vehicleName(v, lang)}</option>)}
            </select>
            <ChevronDown size={19} aria-hidden="true" />
          </div>
          {error('model')}
        </div>

        <div className="booking-dates">
          <div className="booking-field">
            <label htmlFor="booking-start">{t.start}</label>
            <input {...fieldProps('start')} type="date" value={start} min={today} onChange={e => {
              setStart(e.target.value)
              setErrors(prev => ({ model: prev.model }))
            }} />
            {error('start')}
          </div>
          <div className="booking-field">
            <label htmlFor="booking-end">{t.end}</label>
            <input {...fieldProps('end')} type="date" value={end} min={start > today ? start : today} onChange={e => {
              setEnd(e.target.value)
              setErrors(prev => ({ ...prev, end: undefined }))
            }} />
            {error('end')}
          </div>
        </div>

        <div className="booking-field">
          <label htmlFor="booking-address">{t.address} <span>({t.optional})</span></label>
          <div className="booking-control">
            <input
              id="booking-address" name="address" type="text" value={address} maxLength={350}
              placeholder={t.placeholder} onChange={e => setAddress(e.target.value)}
            />
            <MapPin size={18} aria-hidden="true" />
          </div>
        </div>

        <p className="booking-note" id="booking-note">{t.note}</p>
        <button className="booking-submit" type="submit" aria-describedby="booking-note">
          <WhatsApp size={21} />
          {t.submit}
          <ArrowUpRight size={20} aria-hidden="true" />
        </button>
      </form>
    </dialog>
  )
}
