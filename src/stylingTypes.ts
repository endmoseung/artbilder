export type HeightBand = 'compact' | 'regular' | 'tall'
export type ShoulderShape = 'soft' | 'balanced' | 'straight' | 'defined'
export type Proportion = 'longTorso' | 'balanced' | 'longLeg'
export type FitPreference = 'neat' | 'relaxed' | 'structured'

export type Situation = 'daily' | 'date' | 'work' | 'weekend'
export type Weather = 'warm' | 'mild' | 'cold' | 'rain'
export type Vibe = 'minimal' | 'street' | 'smart' | 'soft'

export type BodyProfile = {
  readonly heightBand: HeightBand
  readonly shoulderShape: ShoulderShape
  readonly proportion: Proportion
  readonly fitPreference: FitPreference
}

export type StyleContext = {
  readonly situation: Situation
  readonly weather: Weather
  readonly vibe: Vibe
}

export type ChoiceOption<T extends string> = {
  readonly id: T
  readonly label: string
  readonly detail: string
}

export type OutfitFormula = {
  readonly top: string
  readonly bottom: string
  readonly outer: string
  readonly shoes: string
}

export type ProfileAffinity = {
  readonly heightBand: readonly HeightBand[]
  readonly shoulderShape: readonly ShoulderShape[]
  readonly proportion: readonly Proportion[]
  readonly fitPreference: readonly FitPreference[]
}

export type StylingLook = {
  readonly id: string
  readonly title: string
  readonly subtitle: string
  readonly situations: readonly Situation[]
  readonly weather: readonly Weather[]
  readonly vibes: readonly Vibe[]
  readonly profileAffinity: ProfileAffinity
  readonly image: string
  readonly imageLink: string
  readonly sourceLabel: string
  readonly baseFormula: OutfitFormula
  readonly why: string
  readonly adjust: string
  readonly keywords: readonly string[]
  readonly baseConfidence: number
}

export type ProfileGuidance = {
  readonly silhouette: string
  readonly top: string
  readonly bottom: string
  readonly outer: string
  readonly shoes: string
  readonly why: string
  readonly adjust: string
  readonly keywords: readonly string[]
}

export type RankedLook = {
  readonly look: StylingLook
  readonly score: number
  readonly confidence: number
  readonly silhouette: string
  readonly formula: OutfitFormula
  readonly whyItWorks: string
  readonly positiveAdjust: string
  readonly shoppingKeywords: string
}
