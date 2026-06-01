export const SITE_NAME = 'PSG'
export const SITE_DESCRIPTION = 'Premium Sports Gear'
export const BASE_URL = 'https://psg.com'

export const TAX_RATE = 0.08
export const FREE_SHIPPING_THRESHOLD = 100

export const NAV_LINKS = [
  { name: 'Men', href: '/shop?category=men' },
  { name: 'Women', href: '/shop?category=women' },
  { name: 'Kids', href: '/shop?category=kids' },
  { name: 'Sale', href: '/shop?category=sale' },
] as const

export const CATEGORIES = [
  { name: 'All', slug: 'all' },
  { name: 'Training', slug: 'training' },
  { name: 'Running', slug: 'running' },
  { name: 'Golf', slug: 'golf' },
  { name: 'Lifestyle', slug: 'lifestyle' },
  { name: 'Men', slug: 'men' },
  { name: 'Women', slug: 'women' },
  { name: 'Kids', slug: 'kids' },
  { name: 'Sale', slug: 'sale' },
] as const

export const SORT_OPTIONS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
] as const
