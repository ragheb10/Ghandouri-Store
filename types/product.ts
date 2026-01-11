export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  categorySlug: string
  isNew?: boolean
  inStock: boolean
  rating?: number
  reviews?: number
}

export interface CartItem {
  product: Product
  quantity: number
}
