import type {
  BibliographicRecord,
  BookBinding,
  BookCondition,
  BookFormat,
  MaterialType,
  SpineTitleDirection,
  VerifiedLevel,
} from '../types'

const titles = [
  '경성의 새벽 독본',
  '남촌 서간집',
  '철도와 항구의 기록',
  '소년 학예 문고',
  '근대 산술 강의',
  '한강 유역 답사기',
  '여학생 작문 선집',
  '상점 회계 입문',
  '봄밤의 시초',
  '동양 사상 소품',
  '농가 월령 해설',
  '활판 인쇄 견문록',
  '바다 건너 온 지도',
  '새 음악 교본',
  '조선 식물 채집 노트',
  '도시 위생 문답',
  '문예 월보',
  '개벽 서점 목록',
  '신여성의 책상',
  '백화점과 거리',
  '라디오 청취 안내',
  '문장과 생활',
  '산업 학교 강의록',
  '조선어 철자 연습',
  '서양 문학 초역',
  '항일 시편 초고',
  '북촌 독서회 회보',
  '극장과 관객',
  '의학 상식 문답',
  '어린이 과학 그림책',
  '은행 실무 편람',
  '향토 지리 초본',
  '조선 문학 노트',
  '카페와 다방',
  '학생 잡지',
  '기계 제작 입문',
  '여행자의 조선어',
  '서가 정리법',
  '민요 채록 수첩',
  '전시 생활 안내',
  '해방 전후 독본',
  '신문 편집 강좌',
  '국문학 강의',
  '농촌 협동조합론',
  '서울 골목의 기억',
  '문예 신간',
  '도서관 운영 편람',
  '시민 윤리 교재',
  '전후 시선',
  '교실의 지리',
  '한국 근대사 강좌',
  '출판 광고 모음',
  '문학 청년',
  '번역과 세계',
  '여름 방학 독서장',
  '새 마을 생활문고',
  '도시 계획 입문',
  '헌책방 산책',
  '월간 사상',
  '국어 문법 연습',
  '가정 과학 독본',
  '항구 도시의 노동',
  '청년 시론',
  '민속 공예 조사',
  '한국 단편 선독',
  '교육 통계 해설',
  '잡지 편집의 실제',
  '고전 읽기 입문',
  '라디오 드라마 대본',
  '지역 신문 연감',
  '문고본의 시대',
  '독서 생활',
  '산업 디자인 노트',
  '여성 문학 특집',
  '도시의 밤과 활자',
  '민중 교육 자료집',
  '서점 거리 안내',
  '현대 시학',
  '출판 문화 연구',
  '작은 도서관 운동',
  '1980년 봄의 기록',
]

const authors = [
  '김도윤',
  '이서현',
  '박준호',
  '최은영',
  '정민재',
  '한지우',
  '오세진',
  '윤다정',
  '문태익',
  '강해림',
]

const publishers = [
  '경성문고',
  '한빛서림',
  '동아활판소',
  '청년사',
  '새길출판부',
  '학예서관',
  '문장사',
  '민중문화사',
]

const places = ['경성', '서울', '평양', '부산', '대구', '광주', '인천']
const subjects = ['문학', '역사', '사회', '교육', '과학', '생활', '예술', '출판']
const colors = ['#5f2f25', '#7a4a2e', '#314f43', '#2f4858', '#6f5131', '#73434c', '#3f4d30', '#8b6b3f', '#49372f', '#5a5f45']
const types: MaterialType[] = ['단행본', '잡지', '팸플릿', '시집', '논문집']
const levels: VerifiedLevel[] = ['미검증 샘플', '서지 구조 샘플', '형식 점검 샘플']
const conditions: BookCondition[] = ['깨끗함', '빛바램', '낡음', '심한 마모']
const bindings: BookBinding[] = ['양장', '반양장', '무선', '중철', '미상']

function getPhysicalProfile(index: number, materialType: MaterialType) {
  const isMagazine = materialType === '잡지'
  const isPamphlet = materialType === '팸플릿'
  const isPoetry = materialType === '시집'
  const isLarge = index % 19 === 8 || index % 29 === 14
  const isHardcover = !isMagazine && !isPamphlet && (index % 11 === 0 || isLarge)
  const format: BookFormat = isMagazine
    ? '잡지'
    : isPamphlet
      ? '팸플릿'
      : isLarge
        ? '대형본'
        : isHardcover
          ? '양장본'
          : isPoetry || index % 7 === 2
            ? '문고본'
            : '단행본'
  const binding: BookBinding = isMagazine || isPamphlet ? '중철' : isHardcover ? '양장' : bindings[index % bindings.length]
  const condition: BookCondition = conditions[(index + Math.floor(index / 9)) % conditions.length]
  const heightCm = isLarge
    ? 25.5 + (index % 4) * 0.8
    : isMagazine
      ? 24 + (index % 3) * 1.2
      : isPamphlet
        ? 18.2 + (index % 4) * 0.7
        : isPoetry
          ? 17.2 + (index % 5) * 0.55
          : 19.1 + (index % 8) * 0.65
  const widthCm = isMagazine
    ? 18.2 + (index % 4) * 0.8
    : isLarge
      ? 18.8 + (index % 3) * 0.7
      : 12.4 + (index % 6) * 0.5
  const thicknessCm = isPamphlet
    ? 0.35 + (index % 4) * 0.16
    : isMagazine
      ? 0.75 + (index % 5) * 0.2
      : isHardcover
        ? 2.4 + (index % 5) * 0.32
        : 1.1 + (index % 8) * 0.26
  const pageCount = Math.round(
    isPamphlet ? 24 + (index % 8) * 8 : isMagazine ? 64 + (index % 6) * 16 : 128 + (index % 13) * 28,
  )
  const spineTitleDirection: SpineTitleDirection =
    isPamphlet && index % 3 !== 0 ? '무제' : isMagazine || index % 6 === 0 ? '가로' : '세로'

  return {
    format,
    binding,
    condition,
    heightCm: Number(heightCm.toFixed(1)),
    widthCm: Number(widthCm.toFixed(1)),
    thicknessCm: Number(thicknessCm.toFixed(1)),
    pageCount,
    spineTitleDirection,
    spineLabel: index % 5 === 0 ? `K-${String(100 + index).slice(-3)}` : undefined,
    hasBand: !isPamphlet && index % 9 === 4,
    hasLibrarySticker: index % 7 === 1 || index % 13 === 0,
  }
}

export const sampleBooks: BibliographicRecord[] = titles.map((title, index) => {
  const year = 1900 + index
  const materialType = index % 17 === 0 || index % 23 === 0 ? '잡지' : types[index % types.length]
  const month = materialType === '잡지' || index % 4 === 0 ? (index % 12) + 1 : undefined
  const subject = subjects[index % subjects.length]
  const physical = getPhysicalProfile(index, materialType)

  return {
    id: `sample-${year}-${String(index + 1).padStart(3, '0')}`,
    title,
    normalizedTitle: title.replace(/\s/g, ''),
    author: authors[index % authors.length],
    publisher: publishers[index % publishers.length],
    publicationPlace: places[index % places.length],
    publishedYear: year,
    publishedMonth: month,
    materialType,
    language: index % 9 === 0 ? '일본어 혼용' : '한국어',
    sourceName: '샘플 데이터',
    sourceRecordId: `SAMPLE-${year}-${String(index + 1).padStart(3, '0')}`,
    sourceUrl: undefined,
    subject,
    classification: `샘플-${subject}-${String((index % 12) + 1).padStart(2, '0')}`,
    description: `${year}년 무렵의 서가 분위기를 시험하기 위해 만든 가상 ${materialType} 기록입니다. 실제 소장본이나 검증된 서지와 일치한다고 보아서는 안 됩니다.`,
    verifiedLevel: levels[index % levels.length],
    spineColor: colors[index % colors.length],
    spineHeight: 116 + ((index * 19) % 76),
    spineWidth: 24 + ((index * 7) % 26),
    ...physical,
  }
})
