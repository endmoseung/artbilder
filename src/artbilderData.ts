import type { Look, LookId } from './types'

export const mobileSituations = ['office', 'weekend', 'evening'] as const
export const mobileSilhouettes = ['longLine', 'softVolume', 'clearStructure'] as const
export const mobileConditions = ['walk', 'heat', 'rain'] as const

export type MobileSituation = (typeof mobileSituations)[number]
export type MobileSilhouette = (typeof mobileSilhouettes)[number]
export type MobileCondition = (typeof mobileConditions)[number]

export type MobileProfile = {
  readonly situation: MobileSituation
  readonly silhouette: MobileSilhouette
  readonly condition: MobileCondition
}

export const desktopHeights = ['150s', '160s', '170s'] as const
export const desktopShoulders = ['soft', 'straight'] as const
export const desktopProportions = ['balanced', 'longTorso'] as const
export const desktopFits = ['clean', 'relaxed'] as const
export const desktopSituations = ['office', 'evening', 'travel'] as const

export type DesktopHeight = (typeof desktopHeights)[number]
export type DesktopShoulder = (typeof desktopShoulders)[number]
export type DesktopProportion = (typeof desktopProportions)[number]
export type DesktopFit = (typeof desktopFits)[number]
export type DesktopSituation = (typeof desktopSituations)[number]

export type DesktopProfile = {
  readonly height: DesktopHeight
  readonly shoulder: DesktopShoulder
  readonly proportion: DesktopProportion
  readonly fit: DesktopFit
  readonly situation: DesktopSituation
}

export const mobileSituationLabels: Record<MobileSituation, readonly [string, string]> = {
  office: ['출근과 미팅', '단정하지만 딱딱하지 않게'],
  weekend: ['주말 산책', '편하고 사진에 남는 균형'],
  evening: ['저녁 약속', '선명한 선과 작은 포인트'],
}

export const mobileSilhouetteLabels: Record<MobileSilhouette, readonly [string, string]> = {
  longLine: ['길게 이어지는 선', '상의는 짧게, 하의는 길게'],
  softVolume: ['부드러운 볼륨', '넉넉하지만 무겁지 않은 비율'],
  clearStructure: ['선명한 구조', '어깨와 신발에 작은 힘'],
}

export const mobileConditionLabels: Record<MobileCondition, readonly [string, string]> = {
  walk: ['많이 걷는 날', '신발과 밑단을 가볍게'],
  heat: ['덥고 밝은 날', '통풍과 밝은 면적을 우선'],
  rain: ['비가 오는 날', '아래쪽 안정감부터'],
}

export const desktopLabels = {
  height: { '150s': '150대', '160s': '160대', '170s': '170대' },
  shoulder: { soft: '부드러움', straight: '직선' },
  proportion: { balanced: '균형형', longTorso: '상체 긴 편' },
  fit: { clean: '정돈된 핏', relaxed: '여유 핏' },
  situation: { office: '출근', evening: '저녁', travel: '여행' },
} as const

export const looks: Record<LookId, Look> = {
  city: {
    id: 'city',
    number: '01',
    title: '시티 워크 균형',
    shortTitle: '짧은 상의선',
    silhouette: '짧은 상의 + 넓은 하의',
    formula: '크롭 셔츠 + 와이드 팬츠 + 낮은 스니커즈',
    rationale: '상체의 시작점을 높이고 하의는 발등 가까이 이어서, 걷는 동안에도 다리선이 길게 읽힙니다.',
    adjustment: '상의 끝은 허리선 근처에서 멈추고, 신발은 낮은 형태부터 고르면 전체가 가벼워져요.',
    keywords: ['크롭 셔츠', '핀턱 팬츠', '낮은 스니커즈'],
    score: '92%',
    figure: 'crop-wide',
    tone: 'sky',
  },
  office: {
    id: 'office',
    number: '02',
    title: '오피스 직선 레이어',
    shortTitle: '긴 재킷선',
    silhouette: '긴 재킷 + 직선 팬츠',
    formula: '롱 재킷 + 탱크톱 + 스트레이트 팬츠',
    rationale: '재킷 길이를 길게 두어 어깨선과 골반선을 한 번에 연결하고, 안쪽은 가볍게 남깁니다.',
    adjustment: '재킷이 길어질수록 이너는 단순하게 두면 선이 복잡해지지 않습니다.',
    keywords: ['롱 재킷', '탱크톱', '스트레이트 팬츠'],
    score: '88%',
    figure: 'long-jacket',
    tone: 'sand',
  },
  dress: {
    id: 'dress',
    number: '03',
    title: '원피스의 작은 신발',
    shortTitle: '원피스 + 작은 신발',
    silhouette: '원피스 + 얇은 벨트',
    formula: '셔츠 드레스 + 얇은 벨트 + 미니멀 플랫',
    rationale: '허리선을 높게 두고 신발 부피를 줄여 전체 실루엣이 한 줄로 읽힙니다.',
    adjustment: '원피스가 길다면 발목 주변은 밝거나 얇은 소재로 남기는 편이 편안합니다.',
    keywords: ['셔츠 드레스', '얇은 벨트', '미니멀 플랫'],
    score: '86%',
    figure: 'dress',
    tone: 'stone',
  },
  weekend: {
    id: 'weekend',
    number: '04',
    title: '주말의 부드러운 볼륨',
    shortTitle: '넓은 하의',
    silhouette: '루즈 니트 + 와이드 데님',
    formula: '루즈 니트 + 와이드 데님 + 메리제인',
    rationale: '낮은 채도의 상의와 넓은 하의가 편안한 부피를 만들고, 신발은 작게 정리합니다.',
    adjustment: '넉넉한 상의를 고를 때는 손목이나 발목 중 한 곳을 가볍게 남겨요.',
    keywords: ['루즈 니트', '와이드 데님', '메리제인'],
    score: '84%',
    figure: 'knit-wide',
    tone: 'moss',
  },
  evening: {
    id: 'evening',
    number: '05',
    title: '저녁의 작은 광택',
    shortTitle: '작은 광택',
    silhouette: '블랙 상의 + 새틴 스커트',
    formula: '블랙 슬리브리스 + 새틴 스커트 + 얇은 샌들',
    rationale: '실루엣은 단순하게 두고 한 소재만 반짝이게 해 저녁 약속의 집중점을 만듭니다.',
    adjustment: '광택 소재는 한 지점만 쓰면 선명하지만 부담스럽지 않습니다.',
    keywords: ['블랙 탑', '새틴 스커트', '얇은 샌들'],
    score: '83%',
    figure: 'black-satin',
    tone: 'rose',
  },
  rain: {
    id: 'rain',
    number: '06',
    title: '비 오는 날의 낮은 무게',
    shortTitle: '낮은 무게',
    silhouette: '라이트 파카 + 테크 팬츠',
    formula: '방수 아우터 + 테크 팬츠 + 방수 로퍼',
    rationale: '아래쪽 안정감을 먼저 확보하고, 아우터는 들고 다니기 쉬운 무게로 둡니다.',
    adjustment: '비가 오는 날에는 긴 밑단보다 발목 주변이 정리된 길이가 움직이기 좋습니다.',
    keywords: ['라이트 파카', '테크 팬츠', '방수 로퍼'],
    score: '80%',
    figure: 'rain-parka',
    tone: 'sage',
  },
}

export const desktopRunwayIds = ['city', 'office', 'dress'] as const

export function resolveMobileLook(profile: MobileProfile): Look {
  if (profile.condition === 'rain') return looks.rain
  if (profile.situation === 'evening') return looks.evening
  if (profile.situation === 'weekend' || profile.silhouette === 'softVolume') return looks.weekend
  if (profile.silhouette === 'clearStructure') return looks.office
  return looks.city
}
