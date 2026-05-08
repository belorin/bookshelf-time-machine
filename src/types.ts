export type ShelfMode = 'year' | 'cumulative' | 'magazine'

export type ShelfStyle = 'study' | 'bookstore' | 'archive'

export type MaterialType = '단행본' | '잡지' | '팸플릿' | '시집' | '논문집'

export type BookFormat = '문고본' | '단행본' | '대형본' | '잡지' | '팸플릿' | '양장본'

export type BookBinding = '양장' | '반양장' | '무선' | '중철' | '미상'

export type BookCondition = '깨끗함' | '빛바램' | '낡음' | '심한 마모'

export type SpineTitleDirection = '세로' | '가로' | '무제'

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
  format?: BookFormat
  heightCm?: number
  widthCm?: number
  thicknessCm?: number
  pageCount?: number
  binding?: BookBinding
  condition?: BookCondition
  spineTitleDirection?: SpineTitleDirection
  spineLabel?: string
  hasBand?: boolean
  hasLibrarySticker?: boolean
}
