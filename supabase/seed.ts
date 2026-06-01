import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
)

const products = [
  {
    name: 'Air Max Alpha 5',
    category: "Men's Training Shoes",
    category_slug: 'men',
    price: 125,
    original_price: 150,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000&auto=format&fit=crop',
    description: 'The Nike Air Max Alpha 5 is built for weightlifting and provides a stable base for heavy lifts. Max Air cushioning in the heel offers comfortable support through your toughest sets.',
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Black', 'White', 'Total Orange'],
    is_new: true,
  },
  {
    name: 'Metcon 8 Essentials',
    category: 'Training Shoes',
    category_slug: 'training',
    price: 130,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop',
    description: 'You load the bar, you brace for the lift, then you start your set. The Metcon 8 Essentials helps you keep your focus on the movement with a breathable upper and a stable base.',
    sizes: ['8', '9', '10', '11'],
    colors: ['Red/Black', 'Grey/Volt'],
    is_new: false,
  },
  {
    name: 'Pro Dri-FIT Tight',
    category: "Men's Tights",
    category_slug: 'men',
    price: 35,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
    description: 'The Nike Pro Dri-FIT Tights are made with lightweight fabric that helps keep you dry and moving comfortably from warmups through cool-downs.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White'],
    is_new: true,
  },
  {
    name: 'Zoom Fly 5',
    category: "Men's Road Running Shoes",
    category_slug: 'running',
    price: 160,
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
    description: "Bridge the gap between your weekend training run and race day in a durable design that can be deployed not just at the starting line of your favorite race, but in the days, weeks and months after your conquest.",
    sizes: ['7', '8', '9', '10', '11', '12'],
    colors: ['Hyper Pink', 'Black'],
    is_new: false,
  },
  {
    name: 'Sportswear Tech Fleece',
    category: 'Full-Zip Hoodie',
    category_slug: 'lifestyle',
    price: 130,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
    description: 'The Nike Sportswear Tech Fleece Hoodie is made with double-sided spacer fabric to harness your body heat while adding warmth without extra bulk or weight.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black/Dark Grey', 'Cool Grey'],
    is_new: true,
  },
  {
    name: 'Jordan ADG 4',
    category: 'Golf Shoes',
    category_slug: 'golf',
    price: 175,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1000&auto=format&fit=crop',
    description: 'A request from MJ himself, the Jordan ADG 4 infuses an incredibly classic silhouette with J-man soul. Full-grain supple leather shows off the iconic elephant print on the heel.',
    sizes: ['8', '9', '10', '11', '12'],
    colors: ['White/True Red-Black'],
    is_new: false,
  },
]

async function seed() {
  const { data: existing } = await supabase.from('products').select('id').limit(1)
  if (existing && existing.length > 0) {
    console.log('Products already seeded, skipping.')
    return
  }

  const { data, error } = await supabase.from('products').insert(products).select()
  if (error) {
    console.error('Error seeding products:', error)
    process.exit(1)
  }
  console.log(`Seeded ${data.length} products successfully!`)
  console.log(JSON.stringify(data, null, 2))
}

seed()
