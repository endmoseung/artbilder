import {
  fitPreferenceOptions,
  heightBandOptions,
  proportionOptions,
  shoulderShapeOptions,
  situationOptions,
  vibeOptions,
  weatherOptions,
} from './stylingData'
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

type ChoiceGroupProps<T extends string> = {
  readonly label: string
  readonly eyebrow: string
  readonly options: readonly ChoiceOption<T>[]
  readonly selected: T
  readonly onSelect: (value: T) => void
  readonly testPrefix: string
}

type ProfilePanelProps = {
  readonly profile: BodyProfile
  readonly onFitPreference: (value: FitPreference) => void
  readonly onHeightBand: (value: HeightBand) => void
  readonly onProportion: (value: Proportion) => void
  readonly onShoulderShape: (value: ShoulderShape) => void
}

type ContextPanelProps = {
  readonly context: StyleContext
  readonly onSituation: (value: Situation) => void
  readonly onVibe: (value: Vibe) => void
  readonly onWeather: (value: Weather) => void
}

function ChoiceGroup<T extends string>(props: ChoiceGroupProps<T>) {
  const { label, eyebrow, options, selected, onSelect, testPrefix } = props

  return (
    <div className="choice-group">
      <div className="choice-heading">
        <span className="mono-label">{eyebrow}</span>
        <strong>{label}</strong>
      </div>
      <div className="choice-grid">
        {options.map((option) => (
          <button
            aria-pressed={selected === option.id}
            className={selected === option.id ? 'choice-button active' : 'choice-button'}
            data-testid={`${testPrefix}-${option.id}`}
            key={option.id}
            onClick={() => onSelect(option.id)}
            type="button"
          >
            <span>{option.label}</span>
            <small>{option.detail}</small>
          </button>
        ))}
      </div>
    </div>
  )
}

export function ProfilePanel(props: ProfilePanelProps) {
  const { profile, onFitPreference, onHeightBand, onProportion, onShoulderShape } = props

  return (
    <section className="profile-panel" id="profile" aria-labelledby="profile-title">
      <div className="section-heading">
        <p className="kicker">01 · Body profile</p>
        <h2 id="profile-title">존중하는 언어로 비율 변수만 선택합니다.</h2>
        <p>
          어떤 체형도 고쳐야 할 대상이 아닙니다. 선택값은 옷의 길이, 구조, 여백을 더 편하게 맞추기 위한 스타일링
          기준으로만 사용합니다.
        </p>
      </div>

      <div className="profile-grid">
        <ChoiceGroup
          eyebrow="height band"
          label="키 범위"
          onSelect={onHeightBand}
          options={heightBandOptions}
          selected={profile.heightBand}
          testPrefix="height"
        />
        <ChoiceGroup
          eyebrow="shoulder line"
          label="어깨선"
          onSelect={onShoulderShape}
          options={shoulderShapeOptions}
          selected={profile.shoulderShape}
          testPrefix="shoulder"
        />
        <ChoiceGroup
          eyebrow="proportion"
          label="상체와 다리 비율"
          onSelect={onProportion}
          options={proportionOptions}
          selected={profile.proportion}
          testPrefix="proportion"
        />
        <ChoiceGroup
          eyebrow="fit preference"
          label="선호 핏"
          onSelect={onFitPreference}
          options={fitPreferenceOptions}
          selected={profile.fitPreference}
          testPrefix="fit"
        />
      </div>
    </section>
  )
}

export function ContextPanel(props: ContextPanelProps) {
  const { context, onSituation, onVibe, onWeather } = props

  return (
    <section className="agent-panel" id="agent" aria-labelledby="agent-title">
      <div className="decision-console">
        <div className="console-heading">
          <div>
            <p className="kicker">02 · Context</p>
            <h2 id="agent-title">상황, 날씨, 무드까지 더해 룩을 재정렬합니다.</h2>
          </div>
          <span className="saved-chip" data-testid="profile-status">
            프로필 저장됨
          </span>
        </div>
        <div className="controls-grid">
          <ChoiceGroup
            eyebrow="situation"
            label="상황"
            onSelect={onSituation}
            options={situationOptions}
            selected={context.situation}
            testPrefix="situation"
          />
          <ChoiceGroup
            eyebrow="weather"
            label="날씨"
            onSelect={onWeather}
            options={weatherOptions}
            selected={context.weather}
            testPrefix="weather"
          />
          <ChoiceGroup
            eyebrow="vibe"
            label="무드"
            onSelect={onVibe}
            options={vibeOptions}
            selected={context.vibe}
            testPrefix="vibe"
          />
        </div>
      </div>
    </section>
  )
}
