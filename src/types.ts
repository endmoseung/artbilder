export type LookId = 'city' | 'office' | 'weekend' | 'evening' | 'rain' | 'dress'

export type LookPhotoVariant = 'soft' | 'city' | 'balance'
export type LookMatte = 'plain' | 'soft' | 'accent'

export type Look = {
  readonly id: LookId
  readonly number: string
  readonly title: string
  readonly shortTitle: string
  readonly silhouette: string
  readonly formula: string
  readonly rationale: string
  readonly adjustment: string
  readonly keywords: readonly string[]
  readonly score: string
  readonly photo: LookPhotoVariant
  readonly matte: LookMatte
}
