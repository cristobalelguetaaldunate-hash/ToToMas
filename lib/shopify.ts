// Shopify API client
// Will be used for integrating with Shopify stores

const SHOPIFY_API_VERSION = '2024-01'

interface ShopifyConfig {
  shop: string
  accessToken: string
}

export class ShopifyClient {
  private shop: string
  private accessToken: string

  constructor(config: ShopifyConfig) {
    this.shop = config.shop
    this.accessToken = config.accessToken
  }

  private get graphqlUrl() {
    return `https://${this.shop}.myshopify.com/admin/api/${SHOPIFY_API_VERSION}/graphql.json`
  }

  async query(query: string, variables?: Record<string, any>) {
    const response = await fetch(this.graphqlUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': this.accessToken,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    })

    return response.json()
  }

  async getStore() {
    const query = `
      query {
        shop {
          name
          primaryDomain {
            url
          }
        }
      }
    `
    return this.query(query)
  }

  async getProducts(first: number = 10) {
    const query = `
      query GetProducts($first: Int!) {
        products(first: $first) {
          edges {
            node {
              id
              title
              handle
              description
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    `
    return this.query(query, { first })
  }
}

export function initShopifyClient(shop: string, accessToken: string) {
  return new ShopifyClient({ shop, accessToken })
}
