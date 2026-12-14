export type Language = 'en' | 'th'
export const categories = ['Scooter', 'Adventure', 'Sport', 'Off-Road', 'Cars'] as const
export type Category = typeof categories[number]

export const periods = [
  { en: 'Daily', th: 'รายวัน', unit: { en: 'day', th: 'วัน' } },
  { en: 'Weekly', th: 'รายสัปดาห์', unit: { en: 'week', th: 'สัปดาห์' } },
  { en: '2 Weeks', th: '2 สัปดาห์', unit: { en: '2 weeks', th: '2 สัปดาห์' } },
  { en: 'Monthly', th: 'รายเดือน', unit: { en: 'month', th: 'เดือน' } },
] as const

// THB totals in period order. Null means the shop needs to quote this rate.
type Rate = number | string | null
export type Vehicle = {
  id: string
  name: string
  category: Category
  image: string
  prices: [Rate, Rate, Rate, Rate]
  deposit: number | null
}

export const useIllustrations = true

export const vehicles: Vehicle[] = [
  {
    id: 'gpx155', name: 'GPX 155', category: 'Scooter',
    image: '/images/fleet/gpx155.webp',
    prices: ['400–450', 1200, 2100, 4000], deposit: 1000,
  },
  {
    id: 'adv160', name: 'Honda ADV160', category: 'Adventure',
    image: '/images/fleet/adv160.webp',
    prices: ['600–670', 2000, 3500, 6000], deposit: 2000,
  },
  {
    id: 'cbr500r', name: 'Honda CBR500R', category: 'Sport',
    image: '/images/fleet/cbr500r.webp',
    prices: ['1,000–1,100', 3000, 5000, 9000], deposit: 5000,
  },
  {
    id: 'crf250l', name: 'Honda CRF250L', category: 'Off-Road',
    image: '/images/fleet/crf250l.webp',
    prices: ['800–890', 2800, 4500, 8000], deposit: 3000,
  },
  {
    id: 'rally', name: 'Honda CRF Rally', category: 'Off-Road',
    image: '/images/fleet/rally.webp',
    prices: ['1,000–1,100', 3000, 5000, 9000], deposit: 3000,
  },
  {
    id: 'pickup', name: 'Pickup Truck', category: 'Cars',
    image: '/images/fleet/pickup.webp',
    prices: ['1,200–1,400', 6000, 11000, 18000], deposit: 10000,
  },
  {
    id: 'adv150', name: 'Honda ADV150', category: 'Adventure',
    image: '/images/fleet/adv150.webp',
    prices: [null, null, null, null], deposit: null,
  },
  {
    id: 'pcx150', name: 'Honda PCX150', category: 'Scooter',
    image: '/images/fleet/pcx150.webp',
    prices: [null, null, null, null], deposit: null,
  },
]

export function formatPrice(rate: Rate, lang: Language = 'en') {
  if (rate === null) return lang === 'th' ? 'สอบถามราคา' : 'Ask for price'
  return '฿' + (typeof rate === 'number' ? rate.toLocaleString('en-US') : rate)
}

export function vehicleName(vehicle: Vehicle, lang: Language) {
  return lang === 'th' && vehicle.id === 'pickup' ? 'รถกระบะ' : vehicle.name
}
