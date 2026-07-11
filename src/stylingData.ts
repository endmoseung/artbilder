import type {
  BodyProfile,
  ChoiceOption,
  FitPreference,
  HeightBand,
  Proportion,
  ShoulderShape,
  Situation,
  StyleContext,
  Vibe,
  Weather,
} from './stylingTypes'

export const defaultProfile: BodyProfile = {
  heightBand: 'regular',
  shoulderShape: 'balanced',
  proportion: 'balanced',
  fitPreference: 'neat',
}

export const defaultContext: StyleContext = {
  situation: 'daily',
  weather: 'mild',
  vibe: 'minimal',
}

export const heightBandOptions: readonly ChoiceOption<HeightBand>[] = [
  { id: 'compact', label: '컴팩트', detail: '짧은 기장과 높은 기준선이 편한 키 범위' },
  { id: 'regular', label: '레귤러', detail: '기본 기장과 균형 잡힌 비율 조정' },
  { id: 'tall', label: '톨', detail: '긴 기장과 레이어 여백을 활용하기 좋은 키 범위' },
]

export const shoulderShapeOptions: readonly ChoiceOption<ShoulderShape>[] = [
  { id: 'soft', label: '부드러운 어깨선', detail: '둥글거나 경사가 있는 라인을 자연스럽게 정돈' },
  { id: 'balanced', label: '균형 어깨선', detail: '기본 어깨선과 자연스러운 드롭 모두 무난' },
  { id: 'straight', label: '직선 어깨선', detail: '수평감이 있어 깔끔한 라인이 잘 보임' },
  { id: 'defined', label: '선명한 어깨선', detail: '어깨 존재감이 있어 소프트한 소재와 궁합이 좋음' },
]

export const proportionOptions: readonly ChoiceOption<Proportion>[] = [
  { id: 'longTorso', label: '상체가 긴 편', detail: '상의 끝점과 허리선을 조금 위로 잡으면 안정적' },
  { id: 'balanced', label: '상하 균형형', detail: '한쪽만 강조해도 전체 비율이 무너지지 않음' },
  { id: 'longLeg', label: '다리가 긴 편', detail: '상의 레이어와 중간 기장 아우터를 여유 있게 사용' },
]

export const fitPreferenceOptions: readonly ChoiceOption<FitPreference>[] = [
  { id: 'neat', label: '정돈된 핏', detail: '몸에 붙지 않는 직선 실루엣과 깔끔한 끝단' },
  { id: 'relaxed', label: '여유핏', detail: '편한 여백은 살리되 볼륨은 한 곳에 집중' },
  { id: 'structured', label: '구조적인 핏', detail: '셔츠·재킷·탄탄한 소재로 선을 세움' },
]

export const situationOptions: readonly ChoiceOption<Situation>[] = [
  { id: 'daily', label: '일상 외출', detail: '카페, 동네 약속, 가벼운 이동' },
  { id: 'date', label: '데이트/약속', detail: '부드럽지만 성의 있어 보이는 균형' },
  { id: 'work', label: '회사/미팅', detail: '튀지 않고 단정한 스마트 캐주얼' },
  { id: 'weekend', label: '주말', detail: '활동성과 사진에 남는 무드' },
]

export const weatherOptions: readonly ChoiceOption<Weather>[] = [
  { id: 'warm', label: '더움', detail: '얇은 소재와 짧은 레이어 중심' },
  { id: 'mild', label: '선선함', detail: '셔츠, 니트, 가벼운 아우터 가능' },
  { id: 'cold', label: '추움', detail: '아우터와 이너 두께를 함께 설계' },
  { id: 'rain', label: '비/흐림', detail: '젖어도 형태가 유지되는 소재 우선' },
]

export const vibeOptions: readonly ChoiceOption<Vibe>[] = [
  { id: 'minimal', label: '미니멀', detail: '색과 장식을 줄이고 비율을 선명하게' },
  { id: 'street', label: '스트릿', detail: '여백과 소재감으로 힘을 주는 방향' },
  { id: 'smart', label: '스마트', detail: '카라, 슬랙스, 낮은 채도의 안정감' },
  { id: 'soft', label: '소프트', detail: '밝은 톤과 부드러운 소재 중심' },
]
