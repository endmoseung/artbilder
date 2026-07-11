import { useMemo, useState } from 'react'
import { mobileConditionLabels, mobileConditions, mobileSilhouetteLabels, mobileSilhouettes, mobileSituationLabels, mobileSituations, resolveMobileLook } from './artbilderData'
import { Button } from './components/ui/button'
import { LookFigure } from './LookFigure'
import { readStoredOption, readStoredString, removeStoredValue, writeStoredValue } from './storage'
import type { MobileProfile } from './artbilderData'

const mobileStorage = {
  condition: 'artbilder.mobile.profile.condition',
  favorite: 'artbilder.mobile.favorite',
  silhouette: 'artbilder.mobile.profile.silhouette',
  situation: 'artbilder.mobile.profile.situation',
} as const

const mobileSteps = ['situation', 'silhouette', 'condition', 'verdict'] as const
type MobileStep = (typeof mobileSteps)[number]

export function MobileExperience() {
  const [step, setStep] = useState<MobileStep>('situation')
  const [expanded, setExpanded] = useState(false)
  const [profile, setProfile] = useState<MobileProfile>(() => ({
    condition: readStoredOption(mobileStorage.condition, mobileConditions, 'walk'),
    silhouette: readStoredOption(mobileStorage.silhouette, mobileSilhouettes, 'longLine'),
    situation: readStoredOption(mobileStorage.situation, mobileSituations, 'office'),
  }))
  const [favoriteId, setFavoriteId] = useState<string | null>(() => readStoredString(mobileStorage.favorite))
  const look = useMemo(() => resolveMobileLook(profile), [profile])
  const isFavorite = favoriteId === look.id

  function updateProfile(nextProfile: MobileProfile): void {
    setProfile(nextProfile)
    writeStoredValue(mobileStorage.situation, nextProfile.situation)
    writeStoredValue(mobileStorage.silhouette, nextProfile.silhouette)
    writeStoredValue(mobileStorage.condition, nextProfile.condition)
  }

  function nextStep(): void {
    const index = mobileSteps.indexOf(step)
    setStep(mobileSteps[Math.min(index + 1, mobileSteps.length - 1)])
    setExpanded(false)
  }

  function toggleFavorite(): void {
    if (isFavorite) {
      removeStoredValue(mobileStorage.favorite)
      setFavoriteId(null)
      return
    }
    writeStoredValue(mobileStorage.favorite, look.id)
    setFavoriteId(look.id)
  }

  return (
    <main className="mobile-route" aria-label="Artbilder mobile product">
      <section className="mobile-screen">
        <MobileHeader step={step} />
        {step === 'verdict' ? (
          <MobileVerdict expanded={expanded} isFavorite={isFavorite} look={look} onExpand={() => setExpanded(!expanded)} onFavorite={toggleFavorite} />
        ) : (
          <MobileDecision look={look} onNext={nextStep} onProfile={updateProfile} profile={profile} step={step} />
        )}
      </section>
    </main>
  )
}

function MobileHeader({ step }: { readonly step: MobileStep }) {
  return (
    <header className="mobile-topbar">
      <a href="/" aria-label="비교 런처로 돌아가기">ARTBILDER</a>
      <span>{step === 'verdict' ? '룩 리포트' : `${mobileSteps.indexOf(step) + 1} / 03`}</span>
    </header>
  )
}

function MobileDecision({ look, onNext, onProfile, profile, step }: MobileDecisionProps) {
  return (
    <>
      <section className="mobile-look-plate" data-tone={look.tone} aria-label="현재 전신 실루엣">
        <span className="mobile-kicker">오늘의 선</span>
        <span className="mobile-look-number">{look.number}</span>
        <LookFigure className="mobile-figure" label={`${look.title} 전신 룩`} variant={look.photo} />
        <div className="mobile-look-copy">
          <h1>{look.title}</h1>
          <p>{look.rationale}</p>
        </div>
      </section>
      <section className="mobile-decision-sheet" aria-label="프로필 입력">
        <h2>{mobileQuestion(step)}</h2>
        <div className="mobile-choice-list">{renderMobileChoices(step, profile, onProfile)}</div>
        <p className="mobile-local-note">선택한 스타일 프로필은 이 브라우저에만 저장됩니다.</p>
        <Button className="mobile-fixed-cta" size="mobileCta" variant="primaryInk" onClick={onNext} data-testid="mobile-next">
          {step === 'condition' ? '오늘의 전신 룩 보기' : '다음 선택'}
        </Button>
      </section>
    </>
  )
}

type MobileDecisionProps = {
  readonly look: ReturnType<typeof resolveMobileLook>
  readonly onNext: () => void
  readonly onProfile: (profile: MobileProfile) => void
  readonly profile: MobileProfile
  readonly step: MobileStep
}

function mobileQuestion(step: MobileStep): string {
  if (step === 'situation') return '오늘 어디에 가까운 날인가요?'
  if (step === 'silhouette') return '오늘 원하는 전신 인상은?'
  return '입을 때 가장 중요한 조건은?'
}

function renderMobileChoices(step: MobileStep, profile: MobileProfile, onProfile: (profile: MobileProfile) => void) {
  if (step === 'situation') {
    return mobileSituations.map((id) => (
      <MobileChoice key={id} active={profile.situation === id} label={mobileSituationLabels[id]} testId={`mobile-option-${id}`} onClick={() => onProfile({ ...profile, situation: id })} />
    ))
  }
  if (step === 'silhouette') {
    return mobileSilhouettes.map((id) => (
      <MobileChoice key={id} active={profile.silhouette === id} label={mobileSilhouetteLabels[id]} testId={`mobile-option-${id}`} onClick={() => onProfile({ ...profile, silhouette: id })} />
    ))
  }
  return mobileConditions.map((id) => (
    <MobileChoice key={id} active={profile.condition === id} label={mobileConditionLabels[id]} testId={`mobile-option-${id}`} onClick={() => onProfile({ ...profile, condition: id })} />
  ))
}

function MobileChoice({ active, label, onClick, testId }: MobileChoiceProps) {
  return (
    <Button aria-pressed={active} className="mobile-choice" data-testid={testId} size="choice" variant={active ? 'selectedChoice' : 'choice'} onClick={onClick}>
      <span>
        <strong>{label[0]}</strong>
        <small data-button-secondary>{label[1]}</small>
      </span>
      <span className="mobile-choice-dot" data-button-indicator aria-hidden="true" />
    </Button>
  )
}

type MobileChoiceProps = {
  readonly active: boolean
  readonly label: readonly [string, string]
  readonly onClick: () => void
  readonly testId: string
}

function MobileVerdict({ expanded, isFavorite, look, onExpand, onFavorite }: MobileVerdictProps) {
  return (
    <>
      <section className="mobile-result-stage" data-tone={look.tone} aria-label="오늘의 전신 룩 결과">
        <div className="mobile-result-title">
          <p>서울의 오늘, 많이 걷는 일정</p>
          <h1>{look.shortTitle}의 균형</h1>
        </div>
        <LookFigure className="mobile-result-figure" label={`${look.title} 결과 전신 룩`} variant={look.photo} />
      </section>
      <section className={`mobile-verdict-sheet ${expanded ? 'is-expanded' : ''}`} aria-label="추천 근거">
        <Button className="sheet-handle" size="sheet" variant="ghost" aria-expanded={expanded} onClick={onExpand} data-testid="mobile-rationale-toggle">
          추천 근거 {expanded ? '접기' : '펼치기'}
        </Button>
        <div className="sheet-row">
          <h2 data-testid="mobile-result-title">{look.number} {look.title}</h2>
          <strong>{look.score}</strong>
        </div>
        <p>{look.formula}</p>
        {expanded ? (
          <div className="mobile-rationale" data-testid="mobile-rationale">
            <p>{look.rationale}</p>
            <p>{look.adjustment}</p>
            <div>{look.keywords.map((word) => <span key={word}>{word}</span>)}</div>
          </div>
        ) : null}
        <Button className="mobile-fixed-cta" size="mobileCta" variant={isFavorite ? 'softEditorial' : 'primaryInk'} onClick={onFavorite} data-testid="mobile-favorite">
          {isFavorite ? '즐겨찾기 저장됨' : '이 룩 저장'}
        </Button>
      </section>
    </>
  )
}

type MobileVerdictProps = {
  readonly expanded: boolean
  readonly isFavorite: boolean
  readonly look: ReturnType<typeof resolveMobileLook>
  readonly onExpand: () => void
  readonly onFavorite: () => void
}
