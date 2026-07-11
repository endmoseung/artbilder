import type { RankedLook } from './stylingTypes'

type HeroSectionProps = {
  readonly bestLook: RankedLook
}

type ResultPanelProps = {
  readonly bestLook: RankedLook
  readonly isFavorite: boolean
  readonly onToggleFavorite: () => void
}

type AlternativeLooksProps = {
  readonly alternatives: readonly RankedLook[]
}

function FormulaRow(props: { readonly label: string; readonly value: string }) {
  return (
    <div className="formula-row">
      <span className="mono-label">{props.label}</span>
      <p>{props.value}</p>
    </div>
  )
}

export function HeroSection(props: HeroSectionProps) {
  const { bestLook } = props

  return (
    <section className="hero-section" id="top">
      <div className="hero-copy">
        <p className="kicker">Premium Korean styling service</p>
        <h1>체형을 평가하지 않고, 비율에 맞는 오늘의 실루엣을 정합니다.</h1>
        <p className="lead">
          Artbilder는 키 범위, 어깨선, 상하 비율, 선호 핏을 로컬에 저장하고 상황·날씨·무드에 맞춰 레퍼런스 사진과
          룩 공식을 제안하는 룰 기반 스타일링 서비스입니다.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#profile">
            프로필 설정
          </a>
          <a className="button button-secondary" href="#result">
            추천 보기
          </a>
        </div>
        <p className="privacy-note">
          체형 정보는 장단점 판단이 아니라 길이와 여백을 맞추기 위한 스타일 변수입니다. 모든 프로필과 즐겨찾기는 이
          브라우저의 localStorage에만 남습니다.
        </p>
      </div>

      <div className="visual-stack" aria-label="Primary styling reference">
        <article className="hero-photo-card primary-photo">
          <img src={bestLook.look.image} alt={bestLook.look.title} />
          <div className="photo-overlay">
            <span>Best reference</span>
            <strong>{bestLook.look.title}</strong>
            <p>{bestLook.look.subtitle}</p>
          </div>
        </article>
        <article className="agent-status-card">
          <span className="mono-label">match score</span>
          <strong data-testid="match-score">{bestLook.confidence}%</strong>
          <p>{bestLook.silhouette}</p>
        </article>
      </div>
    </section>
  )
}

export function ResultPanel(props: ResultPanelProps) {
  const { bestLook, isFavorite, onToggleFavorite } = props

  return (
    <section className="result-panel" id="result" aria-labelledby="result-title">
      <article className="verdict-card">
        <div className="image-pane">
          <img src={bestLook.look.image} alt={bestLook.look.title} />
          <a href={bestLook.look.imageLink} target="_blank" rel="noreferrer">
            {bestLook.look.sourceLabel}
          </a>
        </div>

        <div className="verdict-copy">
          <div className="verdict-topline">
            <span className="mono-label">ranked outfit</span>
            <span className="score">{bestLook.confidence}%</span>
          </div>
          <h2 id="result-title" data-testid="best-title">
            {bestLook.look.title}
          </h2>
          <p className="subtitle">{bestLook.look.subtitle}</p>
          <p className="silhouette">
            <span>추천 실루엣</span>
            {bestLook.silhouette}
          </p>

          <div className="formula-list" aria-label="Recommended outfit formula">
            <FormulaRow label="top" value={bestLook.formula.top} />
            <FormulaRow label="bottom" value={bestLook.formula.bottom} />
            <FormulaRow label="outer" value={bestLook.formula.outer} />
            <FormulaRow label="shoes" value={bestLook.formula.shoes} />
          </div>

          <div className="rationale-grid">
            <div>
              <span className="mono-label">why it works</span>
              <p>{bestLook.whyItWorks}</p>
            </div>
            <div>
              <span className="mono-label">adjust positively</span>
              <p>{bestLook.positiveAdjust}</p>
            </div>
          </div>

          <div className="query-box">
            <span className="mono-label">searchable shopping keywords</span>
            <code>{bestLook.shoppingKeywords}</code>
          </div>

          <button className="button favorite-button" data-testid="favorite-button" onClick={onToggleFavorite} type="button">
            {isFavorite ? '즐겨찾기 저장됨' : '이 룩 즐겨찾기'}
          </button>
        </div>
      </article>
    </section>
  )
}

export function AlternativeLooks(props: AlternativeLooksProps) {
  const { alternatives } = props

  return (
    <section className="reference-board" aria-label="Alternative outfit references">
      <div className="board-heading">
        <div>
          <p className="kicker">03 · Alternative looks</p>
          <h2>다른 선택지도 3개까지만 보여줍니다.</h2>
        </div>
        <p>현재 버전은 실제 AI API가 아니라 공개 레퍼런스 사진과 룰 기반 점수표로 추천 순위를 계산합니다.</p>
      </div>
      <div className="outfit-grid">
        {alternatives.map((rankedLook) => (
          <article className="outfit-tile" key={rankedLook.look.id}>
            <img src={rankedLook.look.image} alt={rankedLook.look.title} />
            <div>
              <span className="mono-label">{rankedLook.confidence}% match</span>
              <strong>{rankedLook.look.title}</strong>
              <p>{rankedLook.look.subtitle}</p>
              <code>{rankedLook.shoppingKeywords}</code>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function MembershipPanel() {
  return (
    <section className="membership-panel" aria-label="Free and Pro boundary">
      <div>
        <p className="kicker">04 · Free vs Pro</p>
        <h2>결제 없이 경계를 보여주는 현실적인 제품 계약</h2>
        <p>
          Free는 현재 화면의 프로필 저장, 오늘의 추천, 대안 3개, 쇼핑 키워드까지 제공합니다. Pro는 실제 결제 없이
          잠긴 영역으로만 표시하며 옷장 업로드, 계절별 캡슐, 저장 룩 비교가 다음 단계입니다.
        </p>
      </div>
      <div className="plan-grid">
        <article>
          <span className="mono-label">free</span>
          <strong>오늘의 비율 맞춤 추천</strong>
          <p>프로필 localStorage 저장, 추천 공식, 긍정 조정 가이드, 레퍼런스 사진 포함.</p>
        </article>
        <article className="pro-card" aria-disabled="true">
          <span className="mono-label">pro preview</span>
          <strong>옷장 기반 캡슐 스타일링</strong>
          <p>실제 결제는 없으며 API나 계정 기능이 붙기 전까지는 잠금 상태로 유지합니다.</p>
        </article>
      </div>
    </section>
  )
}
