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
      console.error('AutoDS search error:', error)
      throw error
    }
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
