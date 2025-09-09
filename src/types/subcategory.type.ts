 export interface Root {
  results: number
  metadata: Metadata
  data: subcategory[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
}

export interface subcategory {
  _id: string
  name: string
  slug: string
  category: string
  createdAt: string
  updatedAt: string
}