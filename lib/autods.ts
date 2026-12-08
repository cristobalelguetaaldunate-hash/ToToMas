// AutoDS API client
// Used for product search and analysis

import axios from 'axios'

const AUTODS_BASE_URL = 'https://api.autods.com/v2'

export interface AutoDSProduct {
  id: string
  name: string
  price: number
  rating: number
  reviews: number
  image: string
  url: string
  margin?: number
  score?: number
}

class AutoDSClient {
  private apiKey: string

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  private get headers() {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    }
  }

  async searchProducts(keyword: string, category?: string) {
    if (!this.apiKey) {
      return this.simulateSearch(keyword, category)
    }

    try {
      const response = await axios.get(`${AUTODS_BASE_URL}/products/search`, {
        headers: this.headers,
        params: {
          keyword,
          category,
          limit: 20,
        },
      })

      return response.data
    } catch (error) {
      console.error('AutoDS search error, falling back to simulated data:', error)
      return this.simulateSearch(keyword, category)
    }
  }

  private simulateSearch(keyword: string, category?: string) {
    // MVP placeholder: genera productos de demo hasta tener una API key real de AutoDS
    return Array.from({ length: 12 }, (_, i) => {
      const price = Math.round((Math.random() * 40 + 8) * 100) / 100
      return {
        id: `demo-${keyword}-${i}`,
        title: `${keyword} - Modelo ${i + 1}`,
        name: `${keyword} - Modelo ${i + 1}`,
        price,
        rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
        reviews_count: Math.floor(Math.random() * 2000) + 10,
        image_url: `https://via.placeholder.com/300?text=${encodeURIComponent(keyword)}`,
        url: '',
        category: category || 'general',
      }
    })
  }

  async getProductDetails(productId: string) {
    try {
      const response = await axios.get(
        `${AUTODS_BASE_URL}/products/${productId}`,
        { headers: this.headers }
      )

      return response.data
    } catch (error) {
      console.error('AutoDS product details error:', error)
      throw error
    }
  }

  async analyzeProduct(product: AutoDSProduct) {
    // Calculate winning product score
    const margin = product.margin || 0
    const rating = product.rating || 0
    const reviews = product.reviews || 0

    const marginScore = Math.min((margin / 300) * 100, 100)
    const ratingScore = (rating / 5) * 100
    const reviewsScore = Math.min((reviews / 100) * 100, 100)

    const totalScore = (marginScore * 0.5 + ratingScore * 0.3 + reviewsScore * 0.2)

    return {
      ...product,
      score: Math.round(totalScore * 10) / 10,
      status: totalScore > 70 ? 'winning' : totalScore > 50 ? 'potential' : 'low',
    }
  }

  async getTrends(category?: string) {
    try {
      const response = await axios.get(`${AUTODS_BASE_URL}/trends`, {
        headers: this.headers,
        params: { category },
      })

      return response.data
    } catch (error) {
      console.error('AutoDS trends error:', error)
      throw error
    }
  }
}

export function initAutoDS(apiKey: string) {
  if (!apiKey) {
    console.warn('AutoDS API key not configured')
  }
  return new AutoDSClient(apiKey || '')
}
