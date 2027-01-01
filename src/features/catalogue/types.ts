export type ProductStatus = 'draft' | 'published' | 'unpublished' | 'archived'
export type ProductCurrency = 'TZS' | 'USD'

export interface ProductVariant {
  id: string
  size: string
  colour: string
  sku: string
  stock: number
  lowStockThreshold: number
  active: boolean
}

export interface Product {
  id: string
  name: string
  nameSw?: string
  description: string
  descriptionSw?: string
  slug: string
  sku: string
  price: number
  currency: ProductCurrency
  status: ProductStatus
  customisable: boolean
  categoryId?: string
  collectionIds: string[]
  variants: ProductVariant[]
  imageIds: string[]
  displayOrder: number
}
