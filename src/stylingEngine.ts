import { fitGuidance, heightGuidance, proportionGuidance, shoulderGuidance } from './profileGuidance'
import { stylingLooks } from './stylingLooks'
import type { BodyProfile, OutfitFormula, RankedLook, StyleContext, StylingLook } from './stylingTypes'

type ScoreInput = {
  readonly look: StylingLook
  readonly profile: BodyProfile
  readonly context: StyleContext
}

function scoreLook(input: ScoreInput): number {
  const { look, profile, context } = input

  return (
    (look.situations.includes(context.situation) ? 24 : 0) +
    (look.weather.includes(context.weather) ? 18 : 0) +
    (look.vibes.includes(context.vibe) ? 18 : 0) +
    (look.profileAffinity.heightBand.includes(profile.heightBand) ? 8 : 0) +
    (look.profileAffinity.shoulderShape.includes(profile.shoulderShape) ? 8 : 0) +
    (look.profileAffinity.proportion.includes(profile.proportion) ? 8 : 0) +
    (look.profileAffinity.fitPreference.includes(profile.fitPreference) ? 8 : 0)
  )
}

function clampConfidence(value: number): number {
  return Math.min(98, Math.max(72, value))
}

function buildFormula(profile: BodyProfile, look: StylingLook): OutfitFormula {
  const height = heightGuidance[profile.heightBand]
  const shoulder = shoulderGuidance[profile.shoulderShape]
  const proportion = proportionGuidance[profile.proportion]
  const fit = fitGuidance[profile.fitPreference]

  return {
    top: `${look.baseFormula.top} + ${shoulder.top}`,
    bottom: `${look.baseFormula.bottom} + ${proportion.bottom}`,
    outer: `${look.baseFormula.outer} + ${height.outer}`,
    shoes: `${look.baseFormula.shoes} + ${fit.shoes}`,
  }
}

function buildKeywords(profile: BodyProfile, look: StylingLook): string {
  const keywords = [
    ...look.keywords,
    ...heightGuidance[profile.heightBand].keywords,
    ...shoulderGuidance[profile.shoulderShape].keywords,
    ...proportionGuidance[profile.proportion].keywords,
    ...fitGuidance[profile.fitPreference].keywords,
  ]

  return keywords.join(', ')
}

function buildSilhouette(profile: BodyProfile): string {
  return [
    heightGuidance[profile.heightBand].silhouette,
    proportionGuidance[profile.proportion].silhouette,
    fitGuidance[profile.fitPreference].silhouette,
  ].join(' · ')
}

function buildWhy(profile: BodyProfile, look: StylingLook): string {
  return [
    look.why,
    heightGuidance[profile.heightBand].why,
    shoulderGuidance[profile.shoulderShape].why,
    proportionGuidance[profile.proportion].why,
  ].join(' ')
}

function buildPositiveAdjust(profile: BodyProfile, look: StylingLook): string {
  return [
    look.adjust,
    heightGuidance[profile.heightBand].adjust,
    shoulderGuidance[profile.shoulderShape].adjust,
    proportionGuidance[profile.proportion].adjust,
    fitGuidance[profile.fitPreference].adjust,
  ].join(' ')
}

export function rankLooks(profile: BodyProfile, context: StyleContext): readonly RankedLook[] {
  return stylingLooks
    .map((look) => {
      const score = scoreLook({ look, profile, context })

      return {
        look,
        score,
        confidence: clampConfidence(look.baseConfidence + Math.round(score / 4)),
        silhouette: buildSilhouette(profile),
        formula: buildFormula(profile, look),
        whyItWorks: buildWhy(profile, look),
        positiveAdjust: buildPositiveAdjust(profile, look),
        shoppingKeywords: buildKeywords(profile, look),
      }
    })
    .sort((current, next) => next.score - current.score || next.confidence - current.confidence)
}
