export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  created_at: string
}

export interface Product {
  id: string
  user_id: string
  name: string
  description: string
  price: number
  cost: number
  image_url: string
  source_url?: string
  score?: number
  status: 'pending' | 'saved' | 'imported'
  created_at: string
}

export interface PriceAnalysis {
  id: string
  product_id: string
  current_price: number
  average_price: number
  highest_price: number
  lowest_price: number
  trend: 'up' | 'down' | 'stable'
  updated_at: string
}

export interface Guide {
  id: string
  title: string
  description: string
  steps: GuideStep[]
  category: 'inicio' | 'productos' | 'tienda' | 'marketing'
}

export interface GuideStep {
  id: string
  number: number
  title: string
  description: string
  content: string
  tips?: string[]
  resources?: {
    title: string
    url: string
  }[]
}

export interface GuideProgress {
  id: string
  user_id: string
  guide_id: string
  current_step: number
  completed: boolean
  updated_at: string
}

export interface ShopConfig {
  id: string
  user_id: string
  shop_name: string
  shop_domain: string
  shopify_access_token?: string
  connected: boolean
  created_at: string
}
