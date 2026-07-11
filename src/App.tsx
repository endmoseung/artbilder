import { useMemo, useState } from 'react'
import './App.css'
import { ContextPanel, ProfilePanel } from './ProfileControls'
import { AlternativeLooks, HeroSection, MembershipPanel, ResultPanel } from './RecommendationSections'
import { rankLooks } from './stylingEngine'
import {
  readStoredContext,
  readStoredFavoriteId,
  readStoredProfile,
  writeStoredContext,
  writeStoredFavoriteId,
  writeStoredProfile,
} from './storage'
import type {
  BodyProfile,
  FitPreference,
  HeightBand,
  Proportion,
  ShoulderShape,
  StyleContext,
} from './stylingTypes'

export function App() {
  const [profile, setProfile] = useState<BodyProfile>(() => readStoredProfile())
  const [context, setContext] = useState<StyleContext>(() => readStoredContext())
  const [favoriteId, setFavoriteId] = useState<string | null>(() => readStoredFavoriteId())

  const rankedLooks = useMemo(() => rankLooks(profile, context), [profile, context])
  const bestLook = rankedLooks[0]
  const alternatives = rankedLooks.slice(1, 4)
  const isFavorite = favoriteId === bestLook.look.id

  function commitProfile(nextProfile: BodyProfile): void {
    setProfile(nextProfile)
    writeStoredProfile(nextProfile)
  }

  function updateHeightBand(heightBand: HeightBand): void {
    commitProfile({ ...profile, heightBand })
  }

  function updateShoulderShape(shoulderShape: ShoulderShape): void {
    commitProfile({ ...profile, shoulderShape })
  }

  function updateProportion(proportion: Proportion): void {
    commitProfile({ ...profile, proportion })
  }

  function updateFitPreference(fitPreference: FitPreference): void {
    commitProfile({ ...profile, fitPreference })
  }

  function commitContext(nextContext: StyleContext): void {
    setContext(nextContext)
    writeStoredContext(nextContext)
  }

  function toggleFavorite(): void {
    const nextFavoriteId = isFavorite ? null : bestLook.look.id
    setFavoriteId(nextFavoriteId)
    writeStoredFavoriteId(nextFavoriteId)
  }

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Artbilder navigation">
        <a className="brand" href="#top" aria-label="Artbilder home">
          <span className="brand-mark">A</span>
          <span>Artbilder</span>
        </a>
        <div className="topbar-meta">
          <span>body profile local</span>
          <span>rule-based styling</span>
        </div>
      </nav>

      <HeroSection bestLook={bestLook} />
      <ProfilePanel
        onFitPreference={updateFitPreference}
        onHeightBand={updateHeightBand}
        onProportion={updateProportion}
        onShoulderShape={updateShoulderShape}
        profile={profile}
      />
      <ContextPanel
        context={context}
        onSituation={(situation) => commitContext({ ...context, situation })}
        onVibe={(vibe) => commitContext({ ...context, vibe })}
        onWeather={(weather) => commitContext({ ...context, weather })}
      />
      <ResultPanel bestLook={bestLook} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />
      <AlternativeLooks alternatives={alternatives} />
      <MembershipPanel />
    </main>
  )
}
