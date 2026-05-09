import type { CSSProperties } from 'react'
import type { BibliographicRecord, ShelfStyle } from '../types'
import { getVisualSpineSize } from './spineStyle'

export type SpineTitleMode = 'vertical' | 'horizontal'
export type SpineYearPlacement = 'bottom' | 'band' | 'none'

export interface SpineTextLayout {
  displayTitle: string
  titleMode: SpineTitleMode
  showYear: boolean
  showPublisherMark: boolean
  showLibrarySticker: boolean
  showBand: boolean
  showOrnaments: boolean
  titleMaxChars: number
  yearPlacement: SpineYearPlacement
  fontScale: number
  cssVariables: CSSProperties
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function shortenText(text: string, maxChars: number) {
  const normalized = text.replace(/\s+/g, ' ').trim()

  if (maxChars < 2) {
    return ''
  }

  if (normalized.length <= maxChars) {
    return normalized
  }

  if (maxChars <= 3) {
    return normalized.slice(0, maxChars)
  }

  return `${normalized.slice(0, maxChars - 1)}…`
}

function countHangul(text: string) {
  return Array.from(text).filter((char) => /[가-힣]/.test(char)).length
}

function getMeaningfulSpineLabel(book: BibliographicRecord) {
  const label = book.spineLabel?.trim()

  if (!label || label.length < 2 || countHangul(label) < 2) {
    return undefined
  }

  return label
}

function getBaseTitle(book: BibliographicRecord) {
  return getMeaningfulSpineLabel(book) ?? book.title
}

export function getSpineTextLayout(book: BibliographicRecord, shelfStyle: ShelfStyle, visualScale = 1): SpineTextLayout {
  const { height, width } = getVisualSpineSize(book, visualScale)
  const isMagazine = book.format === '잡지' || book.materialType === '잡지'
  const isPamphlet = book.format === '팸플릿' || book.materialType === '팸플릿'
  const titleText = getBaseTitle(book)
  const titleLength = Array.from(titleText.replace(/\s+/g, '')).length
  const roomy = width >= 42 && height >= 172
  const wide = width >= 38
  const tight = width < 26 || height < 142

  const titleMode: SpineTitleMode =
    (isMagazine && wide) || (book.spineTitleDirection === '가로' && width >= 42) || (roomy && titleLength <= 7)
      ? 'horizontal'
      : 'vertical'

  const titleAreaTop = clamp(10 * visualScale, 9, 18)
  const titleOnlyBottom = clamp(12 * visualScale, 10, 22)
  const maxTitleHeight = Math.max(24, height - titleAreaTop - titleOnlyBottom)
  const maxTitleWidth = Math.max(16, width - 8 * visualScale)
  const verticalFitFont = maxTitleHeight / Math.max(3, titleLength) / 1.04
  const horizontalFitFont = (maxTitleWidth * (isMagazine ? 2.8 : 2.1)) / Math.max(3, titleLength) / 0.68
  const preferredFont = titleMode === 'horizontal' ? 11.2 * visualScale : 11.8 * visualScale
  const minimumTitleFont = titleMode === 'horizontal' ? 8.6 * visualScale : 8.2 * visualScale
  const titleFont = clamp(
    titleMode === 'horizontal' ? Math.min(preferredFont, horizontalFitFont) : Math.min(preferredFont, verticalFitFont),
    minimumTitleFont,
    titleMode === 'horizontal' ? 15.5 * visualScale : 16 * visualScale,
  )
  const fullTitleFits =
    titleMode === 'horizontal'
      ? titleLength * titleFont * 0.68 <= maxTitleWidth * (isMagazine ? 2.8 : 2.1)
      : titleLength * titleFont * 1.04 <= maxTitleHeight

  let showYear = fullTitleFits && width >= 24 * visualScale && height >= 134 * visualScale && !tight
  let showPublisherMark = showYear && width >= 30 * visualScale && height >= 154 * visualScale && !isPamphlet
  let showLibrarySticker =
    showPublisherMark &&
    Boolean(book.hasLibrarySticker || shelfStyle === 'archive') &&
    width >= 34 * visualScale &&
    height >= 174 * visualScale
  let showBand = false

  if (book.hasBand && fullTitleFits && !showLibrarySticker && width >= 38 * visualScale && height >= 186 * visualScale) {
    showBand = true
    showPublisherMark = false
  }

  let bottomReserve =
    titleOnlyBottom +
    (showYear ? 14 * visualScale : 0) +
    (showPublisherMark ? 15 * visualScale : 0) +
    (showLibrarySticker ? 22 * visualScale : 0)

  if (showBand) {
    bottomReserve = Math.max(bottomReserve, height * 0.47)
  }

  let availableTitleHeight = Math.max(24, height - titleAreaTop - bottomReserve)
  let titleMaxChars =
    titleMode === 'horizontal'
      ? Math.floor((maxTitleWidth * (isMagazine ? 2.8 : 2.1)) / (titleFont * 0.68))
      : Math.floor(availableTitleHeight / (titleFont * 1.04))

  while (titleMaxChars < titleLength && (showBand || showLibrarySticker || showPublisherMark || showYear)) {
    if (showBand) {
      showBand = false
    } else if (showLibrarySticker) {
      showLibrarySticker = false
    } else if (showPublisherMark) {
      showPublisherMark = false
    } else {
      showYear = false
    }

    bottomReserve =
      titleOnlyBottom +
      (showYear ? 14 * visualScale : 0) +
      (showPublisherMark ? 15 * visualScale : 0) +
      (showLibrarySticker ? 22 * visualScale : 0)
    availableTitleHeight = Math.max(24, height - titleAreaTop - bottomReserve)
    titleMaxChars =
      titleMode === 'horizontal'
        ? Math.floor((maxTitleWidth * (isMagazine ? 2.8 : 2.1)) / (titleFont * 0.68))
        : Math.floor(availableTitleHeight / (titleFont * 1.04))
  }

  titleMaxChars = Math.max(2, Math.min(titleLength, titleMaxChars))
  const displayTitle = titleMaxChars >= titleLength ? titleText : shortenText(titleText, titleMaxChars)

  return {
    displayTitle,
    titleMode,
    showYear,
    showPublisherMark,
    showLibrarySticker,
    showBand,
    showOrnaments: fullTitleFits && !tight,
    titleMaxChars,
    yearPlacement: showBand ? 'band' : showYear ? 'bottom' : 'none',
    fontScale: titleFont / preferredFont,
    cssVariables: {
      '--title-font-size': `${titleFont}px`,
      '--year-font-size': `${clamp(width * 0.25, 8 * visualScale, 11 * visualScale)}px`,
      '--title-area-top': `${titleAreaTop}px`,
      '--title-area-bottom': `${bottomReserve}px`,
      '--title-line-height': titleMode === 'horizontal' ? 1.15 : 1.05,
      '--publisher-bottom': `${showLibrarySticker ? 30 * visualScale : showYear ? 21 * visualScale : 12 * visualScale}px`,
      '--sticker-font-size': `${clamp(width * 0.22, 7 * visualScale, 9 * visualScale)}px`,
    } as CSSProperties,
  }
}
