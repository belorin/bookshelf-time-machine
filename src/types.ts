export type ShelfMode = 'year' | 'cumulative' | 'magazine'

export type MaterialType = '단행본' | '잡지' | '팸플릿' | '시집' | '논문집'

export type VerifiedLevel = '미검증 샘플' | '서지 구조 샘플' | '형식 점검 샘플'

export interface BibliographicRecord {
  id: string
  title: string
  normalizedTitle: string
  author: string
  publisher: string
  publicationPlace: string
  publishedYear: number
  publishedMonth?: number
  materialType: MaterialType
  language: string
  sourceName: string
  sourceRecordId: string
  sourceUrl?: string
  subject: string
  classification: string
  description: string
  verifiedLevel: VerifiedLevel
  spineColor: string
  spineHeight: number
  spineWidth: number
}
