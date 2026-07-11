import {
  defaultContext,
  defaultProfile,
  fitPreferenceOptions,
  heightBandOptions,
  proportionOptions,
  shoulderShapeOptions,
  situationOptions,
  vibeOptions,
  weatherOptions,
} from './stylingData'
import type { BodyProfile, ChoiceOption, StyleContext } from './stylingTypes'

const PROFILE_STORAGE_KEY = 'artbilder.bodyProfile.v1'
const FAVORITE_STORAGE_KEY = 'artbilder.favoriteLook.v1'
const CONTEXT_STORAGE_KEY = 'artbilder.styleContext.v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isOptionId<T extends string>(options: readonly ChoiceOption<T>[], value: unknown): value is T {
  return typeof value === 'string' && options.some((option) => option.id === value)
}

function isBodyProfile(value: unknown): value is BodyProfile {
  if (!isRecord(value)) return false
  return (
    isOptionId(heightBandOptions, value['heightBand']) &&
    isOptionId(shoulderShapeOptions, value['shoulderShape']) &&
    isOptionId(proportionOptions, value['proportion']) &&
    isOptionId(fitPreferenceOptions, value['fitPreference'])
  )
}

function isStyleContext(value: unknown): value is StyleContext {
  if (!isRecord(value)) return false
  return (
    isOptionId(situationOptions, value['situation']) &&
    isOptionId(weatherOptions, value['weather']) &&
    isOptionId(vibeOptions, value['vibe'])
  )
}

function readJson(value: string): unknown {
  return JSON.parse(value)
}

export function readStoredProfile(): BodyProfile {
  if (typeof window === 'undefined') return defaultProfile
  const rawProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY)
  if (rawProfile === null) return defaultProfile
  try {
    const parsedProfile = readJson(rawProfile)
    return isBodyProfile(parsedProfile) ? parsedProfile : defaultProfile
  } catch (error) {
    if (error instanceof SyntaxError) return defaultProfile
    throw error
  }
}

export function writeStoredProfile(profile: BodyProfile): void {
  window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
}

export function readStoredContext(): StyleContext {
  if (typeof window === 'undefined') return defaultContext
  const rawContext = window.localStorage.getItem(CONTEXT_STORAGE_KEY)
  if (rawContext === null) return defaultContext
  try {
    const parsedContext = readJson(rawContext)
    return isStyleContext(parsedContext) ? parsedContext : defaultContext
  } catch (error) {
    if (error instanceof SyntaxError) return defaultContext
    throw error
  }
}

export function writeStoredContext(context: StyleContext): void {
  window.localStorage.setItem(CONTEXT_STORAGE_KEY, JSON.stringify(context))
}

export function readStoredFavoriteId(): string | null {
  if (typeof window === 'undefined') return null
  const favoriteId = window.localStorage.getItem(FAVORITE_STORAGE_KEY)
  return favoriteId === '' ? null : favoriteId
}

export function writeStoredFavoriteId(favoriteId: string | null): void {
  if (favoriteId === null) {
    window.localStorage.removeItem(FAVORITE_STORAGE_KEY)
    return
  }
  window.localStorage.setItem(FAVORITE_STORAGE_KEY, favoriteId)
}
