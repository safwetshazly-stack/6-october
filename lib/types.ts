export interface Hero {
  id: string
  name_ar: string
  name_en: string
  rank_ar?: string
  rank_en?: string
  bio_ar?: string
  bio_en?: string
  image_url?: string
  birth_date?: string
  death_date?: string
  military_unit_ar?: string
  military_unit_en?: string
  achievements_ar?: string[]
  achievements_en?: string[]
  created_at: string
  updated_at: string
}

export interface Book {
  id: string
  title_ar: string
  title_en: string
  description_ar?: string
  description_en?: string
  cover_image_url?: string
  author_ar?: string
  author_en?: string
  published_date?: string
  total_pages?: number
  created_at: string
  updated_at: string
}

export interface BookChapter {
  id: string
  book_id: string
  chapter_number: number
  title_ar: string
  title_en: string
  content_ar?: string
  content_en?: string
  page_number?: number
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role: string
  created_at: string
  updated_at: string
}

export interface Favorite {
  id: string
  user_id: string
  hero_id: string
  created_at: string
}
