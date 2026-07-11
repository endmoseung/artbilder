import { useState } from 'react'
import { desktopFits, desktopHeights, desktopLabels, desktopProportions, desktopRunwayIds, desktopShoulders, desktopSituations, looks } from './artbilderData'
import { Button } from './components/ui/button'
import { LookFigure } from './LookFigure'
import { readStoredOption, readStoredString, removeStoredValue, writeStoredValue } from './storage'
import type { DesktopProfile } from './artbilderData'
import type { Look, LookId } from './types'

const desktopStorage = {
  favorite: 'artbilder.desktop.favorite',
  fit: 'artbilder.desktop.profile.fit',
  height: 'artbilder.desktop.profile.height',
  look: 'artbilder.desktop.activeLook',
  proportion: 'artbilder.desktop.profile.proportion',
  shoulder: 'artbilder.desktop.profile.shoulder',
  situation: 'artbilder.desktop.profile.situation',
} as const

export function DesktopExperience() {
  const [profile, setProfile] = useState<DesktopProfile>(() => ({
    fit: readStoredOption(desktopStorage.fit, desktopFits, 'clean'),
    height: readStoredOption(desktopStorage.height, desktopHeights, '160s'),
    proportion: readStoredOption(desktopStorage.proportion, desktopProportions, 'longTorso'),
    shoulder: readStoredOption(desktopStorage.shoulder, desktopShoulders, 'straight'),
    situation: readStoredOption(desktopStorage.situation, desktopSituations, 'office'),
  }))
  const [activeLookId, setActiveLookId] = useState<LookId>(() => readStoredOption(desktopStorage.look, desktopRunwayIds, 'city'))
  const [favoriteId, setFavoriteId] = useState<string | null>(() => readStoredString(desktopStorage.favorite))
  const activeLook = looks[activeLookId]
  const isFavorite = favoriteId === activeLook.id

  function commitProfile(nextProfile: DesktopProfile): void {
    setProfile(nextProfile)
    writeStoredValue(desktopStorage.height, nextProfile.height)
    writeStoredValue(desktopStorage.shoulder, nextProfile.shoulder)
    writeStoredValue(desktopStorage.proportion, nextProfile.proportion)
    writeStoredValue(desktopStorage.fit, nextProfile.fit)
    writeStoredValue(desktopStorage.situation, nextProfile.situation)
  }

  function selectLook(lookId: LookId): void {
    setActiveLookId(lookId)
    writeStoredValue(desktopStorage.look, lookId)
  }

  function toggleFavorite(): void {
    if (isFavorite) {
      removeStoredValue(desktopStorage.favorite)
      setFavoriteId(null)
      return
    }
    writeStoredValue(desktopStorage.favorite, activeLook.id)
    setFavoriteId(activeLook.id)
  }

  return (
    <main className="desktop-route" aria-label="Artbilder desktop product">
      <header className="desktop-top">
        <a href="/">ARTBILDER</a>
        <nav aria-label="작업 영역"><span>룩 스테이지</span><span>프로필</span><span>공식</span><span>검색어</span></nav>
        <p>프로필은 브라우저에만 저장</p>
      </header>
      <div className="desktop-workspace">
        <ProfileRail onProfile={commitProfile} profile={profile} />
        <RunwayStage activeLookId={activeLookId} onSelect={selectLook} />
        <RationaleRail isFavorite={isFavorite} lookId={activeLookId} onFavorite={toggleFavorite} profile={profile} />
      </div>
    </main>
  )
}

function ProfileRail({ onProfile, profile }: ProfileRailProps) {
  return (
    <aside className="profile-rail" aria-label="조건과 프로필">
      <small>프로필</small>
      <h1>오늘의 조건</h1>
      <DesktopGroup label="키 범위">{desktopHeights.map((id) => <RailButton key={id} active={profile.height === id} label={desktopLabels.height[id]} testId={`desktop-height-${id}`} onClick={() => onProfile({ ...profile, height: id })} />)}</DesktopGroup>
      <DesktopGroup label="어깨선">{desktopShoulders.map((id) => <RailButton key={id} active={profile.shoulder === id} label={desktopLabels.shoulder[id]} testId={`desktop-shoulder-${id}`} onClick={() => onProfile({ ...profile, shoulder: id })} />)}</DesktopGroup>
      <DesktopGroup label="상하 비율">{desktopProportions.map((id) => <RailButton key={id} active={profile.proportion === id} label={desktopLabels.proportion[id]} testId={`desktop-proportion-${id}`} onClick={() => onProfile({ ...profile, proportion: id })} />)}</DesktopGroup>
      <DesktopGroup label="선호 핏">{desktopFits.map((id) => <RailButton key={id} active={profile.fit === id} label={desktopLabels.fit[id]} testId={`desktop-fit-${id}`} onClick={() => onProfile({ ...profile, fit: id })} />)}</DesktopGroup>
      <DesktopGroup label="상황">{desktopSituations.map((id) => <RailButton key={id} active={profile.situation === id} label={desktopLabels.situation[id]} testId={`desktop-situation-${id}`} onClick={() => onProfile({ ...profile, situation: id })} />)}</DesktopGroup>
      <p className="desktop-privacy">프로필은 룩의 길이, 볼륨, 실루엣 계산에만 쓰이며 브라우저에만 남습니다.</p>
    </aside>
  )
}

type ProfileRailProps = {
  readonly onProfile: (profile: DesktopProfile) => void
  readonly profile: DesktopProfile
}

function DesktopGroup({ children, label }: { readonly children: React.ReactNode; readonly label: string }) {
  return (
    <section className="desktop-control">
      <h2>{label}</h2>
      <div>{children}</div>
    </section>
  )
}

function RailButton({ active, label, onClick, testId }: RailButtonProps) {
  return <Button aria-pressed={active} className="rail-button" data-testid={testId} size="rail" variant={active ? 'selectedChoice' : 'outlineFilter'} onClick={onClick}>{label}</Button>
}

type RailButtonProps = {
  readonly active: boolean
  readonly label: string
  readonly onClick: () => void
  readonly testId: string
}

function RunwayStage({ activeLookId, onSelect }: RunwayStageProps) {
  return (
    <section className="runway-stage" aria-label="세 가지 전신 룩 비교">
      <div className="stage-intro">
        <h1>세 가지 전신 균형</h1>
        <p>같은 조건에서 선, 길이, 볼륨을 다르게 둔 룩을 한 화면에서 비교합니다.</p>
      </div>
      <div className="runway-grid">
        {desktopRunwayIds.map((id) => {
          const look = looks[id]
          return (
            <RunwayLookButton key={id} active={activeLookId === id} look={look} lookId={id} onSelect={onSelect} />
          )
        })}
      </div>
      <div className="desktop-formula-band" aria-label="실루엣 분석">
        <article><small>선</small><h2>상의는 짧게, 하의는 길게</h2><p>하루의 첫 선택은 비율을 정하는 것입니다. 룩의 분위기는 그 다음에 바꿉니다.</p></article>
        <article><small>볼륨</small><h2>넓은 하의는 낮은 신발과 함께</h2><p>밑단이 넓어질수록 신발은 낮고 단순해야 전체가 가벼워집니다.</p></article>
        <article><small>상황</small><h2>출근 후 저녁까지 버티는 조합</h2><p>실내와 이동을 모두 고려해 아우터는 들고 다니기 쉬운 무게로 둡니다.</p></article>
      </div>
    </section>
  )
}

type RunwayStageProps = {
  readonly activeLookId: LookId
  readonly onSelect: (lookId: LookId) => void
}

function RunwayLookButton({ active, look, lookId, onSelect }: RunwayLookButtonProps) {
  return (
    <Button aria-pressed={active} className="runway-look" data-testid={`desktop-look-${lookId}`} data-tone={look.tone} size="runway" variant={active ? 'selectedRunwayCard' : 'runwayCard'} onClick={() => onSelect(lookId)}>
      <span>{look.silhouette}</span>
      <LookFigure className="desktop-figure" label={`${look.title} 전신 룩`} variant={look.photo} />
      <strong>{look.number}</strong>
    </Button>
  )
}

type RunwayLookButtonProps = {
  readonly active: boolean
  readonly look: Look
  readonly lookId: LookId
  readonly onSelect: (lookId: LookId) => void
}

function RationaleRail({ isFavorite, lookId, onFavorite, profile }: RationaleRailProps) {
  const look = looks[lookId]
  return (
    <aside className="rationale-rail" aria-label="선택 룩 공식과 근거">
      <small>선택 룩</small>
      <h2 data-testid="desktop-selected-title">{look.number} {look.title}</h2>
      <p className="desktop-score">{look.score}</p>
      <section><h3>공식</h3><p>{look.formula}</p></section>
      <section><h3>선택 근거</h3><p>{look.rationale}</p><p>{look.adjustment}</p></section>
      <section><h3>현재 프로필</h3><p>{desktopLabels.height[profile.height]} · {desktopLabels.shoulder[profile.shoulder]} · {desktopLabels.proportion[profile.proportion]} · {desktopLabels.fit[profile.fit]}</p></section>
      <section><h3>검색어</h3><div className="desktop-keywords">{look.keywords.map((word) => <span key={word}>{word}</span>)}</div></section>
      <Button className="desktop-save" size="desktopCta" variant={isFavorite ? 'softEditorial' : 'primaryInk'} onClick={onFavorite} data-testid="desktop-favorite">{isFavorite ? '즐겨찾기 저장됨' : '선택 룩 저장'}</Button>
    </aside>
  )
}

type RationaleRailProps = {
  readonly isFavorite: boolean
  readonly lookId: LookId
  readonly onFavorite: () => void
  readonly profile: DesktopProfile
}
