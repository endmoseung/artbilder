import { useMemo, useState } from 'react'
import './App.css'

type Occasion = 'daily' | 'date' | 'work' | 'weekend'
type Weather = 'warm' | 'mild' | 'cold' | 'rain'
type Vibe = 'minimal' | 'street' | 'smart' | 'soft'

type Outfit = {
  id: string
  title: string
  subtitle: string
  occasion: Occasion[]
  weather: Weather[]
  vibe: Vibe[]
  keywords: string[]
  image: string
  imageCredit: string
  imageLink: string
  formula: string[]
  why: string
  shoppingQuery: string
}

const outfits: Outfit[] = [
  {
    id: 'quiet-luxury',
    title: '조용한 고급감, 실패 없는 데일리',
    subtitle: '베이지 니트 + 와이드 울 팬츠 + 레더 스니커즈',
    occasion: ['daily', 'work', 'date'],
    weather: ['mild', 'cold'],
    vibe: ['minimal', 'smart'],
    keywords: ['minimal outfit', 'beige knit', 'wide trousers'],
    image:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=82',
    imageCredit: 'Unsplash fashion reference',
    imageLink: 'https://unsplash.com/s/photos/minimal-outfit',
    formula: ['상·하의 톤을 2단계 안에서 맞추기', '신발은 흰색보다 크림/가죽 톤', '가방은 검정 미니멀로 마감'],
    why: '튀지 않는데 정돈돼 보여서 첫인상 리스크가 낮습니다. 옷을 잘 못 고르는 날 기본값으로 좋습니다.',
    shoppingQuery: 'beige knit wide wool trousers leather sneakers',
  },
  {
    id: 'seoul-street',
    title: '서울 스트릿, 과하지 않게 힙한 룩',
    subtitle: '오버셔츠 + 블랙 데님 + 실버 포인트',
    occasion: ['daily', 'weekend', 'date'],
    weather: ['mild', 'rain'],
    vibe: ['street', 'minimal'],
    keywords: ['korean street fashion', 'black denim', 'overshirt'],
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=82',
    imageCredit: 'Unsplash streetwear reference',
    imageLink: 'https://unsplash.com/s/photos/streetwear-outfit',
    formula: ['상체는 한 사이즈 크게', '바지는 검정 스트레이트로 안정감', '목걸이/시계 하나만 금속 포인트'],
    why: '스트릿을 입고 싶지만 부담스러울 때 안전한 조합입니다. 실루엣만 살리고 색은 절제합니다.',
    shoppingQuery: 'overshirt black straight denim silver accessories',
  },
  {
    id: 'date-soft',
    title: '데이트용 부드러운 인상',
    subtitle: '소프트 셔츠 + 라이트 데님 + 스웨이드 슈즈',
    occasion: ['date', 'weekend'],
    weather: ['warm', 'mild'],
    vibe: ['soft', 'minimal'],
    keywords: ['soft date outfit', 'light denim', 'linen shirt'],
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=82',
    imageCredit: 'Unsplash casual fashion reference',
    imageLink: 'https://unsplash.com/s/photos/date-outfit',
    formula: ['셔츠는 빳빳한 화이트보다 아이보리/블루', '청바지는 워싱 약한 라이트 톤', '향수/시계보다 신발 청결 우선'],
    why: '날카로움보다 편안함이 필요한 자리에서 좋습니다. 사진도 밝게 나와 SNS/프로필용으로도 무난합니다.',
    shoppingQuery: 'linen shirt light denim suede loafers',
  },
  {
    id: 'rain-agent',
    title: '비 오는 날에도 무너지지 않는 룩',
    subtitle: '나일론 자켓 + 테크 팬츠 + 방수 스니커즈',
    occasion: ['daily', 'work', 'weekend'],
    weather: ['rain', 'mild'],
    vibe: ['street', 'smart'],
    keywords: ['rainy day outfit', 'nylon jacket', 'tech pants'],
    image:
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=82',
    imageCredit: 'Unsplash outerwear reference',
    imageLink: 'https://unsplash.com/s/photos/rain-jacket-outfit',
    formula: ['겉감은 면보다 나일론/폴리', '바지 밑단은 끌리지 않게', '양말은 어두운 톤으로 물자국 숨기기'],
    why: '비 오는 날은 소재가 스타일입니다. 기능성 소재를 쓰면 꾸민 느낌보다 실용적인 센스가 납니다.',
    shoppingQuery: 'nylon rain jacket tech pants waterproof sneakers',
  },
  {
    id: 'office-smart',
    title: '회사에서 안 튀고 좋아 보이는 룩',
    subtitle: '니트 폴로 + 테이퍼드 슬랙스 + 더비슈즈',
    occasion: ['work', 'date'],
    weather: ['mild', 'cold'],
    vibe: ['smart', 'minimal'],
    keywords: ['smart casual outfit', 'knit polo', 'tapered trousers'],
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=82',
    imageCredit: 'Unsplash smart-casual reference',
    imageLink: 'https://unsplash.com/s/photos/smart-casual-outfit',
    formula: ['카라가 있는 니트로 티셔츠보다 정돈', '벨트와 신발 색 맞추기', '바지 기장은 발등을 덮지 않게'],
    why: '업무 미팅·소개팅·저녁 약속까지 이어지는 날에 좋습니다. 포멀함과 편안함의 중간값입니다.',
    shoppingQuery: 'knit polo tapered slacks derby shoes',
  },
  {
    id: 'summer-clean',
    title: '더운 날 깔끔하게 버티는 룩',
    subtitle: '오픈카라 셔츠 + 버뮤다 쇼츠 + 캔버스 슈즈',
    occasion: ['daily', 'weekend', 'date'],
    weather: ['warm'],
    vibe: ['soft', 'minimal'],
    keywords: ['summer outfit', 'open collar shirt', 'bermuda shorts'],
    image:
      'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=82',
    imageCredit: 'Unsplash summer style reference',
    imageLink: 'https://unsplash.com/s/photos/summer-outfit',
    formula: ['상체는 린넨/레이온 혼방', '쇼츠는 무릎 위 3~5cm', '샌들보다 캔버스화가 안전'],
    why: '더울 때는 레이어링보다 비율이 핵심입니다. 짧은 바지라도 셔츠를 쓰면 성의 있어 보입니다.',
    shoppingQuery: 'open collar shirt bermuda shorts canvas sneakers',
  },
]

const options = {
  occasion: [
    ['daily', '그냥 외출'] as const,
    ['date', '데이트/약속'] as const,
    ['work', '회사/미팅'] as const,
    ['weekend', '주말'] as const,
  ],
  weather: [
    ['warm', '더움'] as const,
    ['mild', '선선함'] as const,
    ['cold', '추움'] as const,
    ['rain', '비/흐림'] as const,
  ],
  vibe: [
    ['minimal', '미니멀'] as const,
    ['street', '스트릿'] as const,
    ['smart', '스마트'] as const,
    ['soft', '부드럽게'] as const,
  ],
}

function scoreOutfit(outfit: Outfit, occasion: Occasion, weather: Weather, vibe: Vibe) {
  return (
    (outfit.occasion.includes(occasion) ? 4 : 0) +
    (outfit.weather.includes(weather) ? 3 : 0) +
    (outfit.vibe.includes(vibe) ? 3 : 0)
  )
}

function App() {
  const [occasion, setOccasion] = useState<Occasion>('daily')
  const [weather, setWeather] = useState<Weather>('mild')
  const [vibe, setVibe] = useState<Vibe>('minimal')

  const ranked = useMemo(
    () =>
      [...outfits]
        .map((outfit) => ({ outfit, score: scoreOutfit(outfit, occasion, weather, vibe) }))
        .sort((a, b) => b.score - a.score),
    [occasion, weather, vibe],
  )

  const best = ranked[0].outfit
  const alternatives = ranked.slice(1, 4).map(({ outfit }) => outfit)

  return (
    <main className="app-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Artbilder · outfit decision agent</p>
          <h1>오늘 뭐 입을지, 사진 레퍼런스로 바로 정해주는 AI 스타일 에이전트</h1>
          <p className="lead">
            상황·날씨·무드만 고르면 웹에서 찾을 법한 패션 레퍼런스 이미지와 함께 지금 입을 조합을 추천합니다.
            실제 AI/검색 API를 붙이기 전, 오픈소스 MVP로 판단 흐름과 화면을 먼저 검증합니다.
          </p>
          <div className="hero-actions">
            <a href="#agent" className="primary-action">룩 추천 받기</a>
            <a href="https://github.com/endmoseung/artbilder" className="secondary-action" target="_blank">
              GitHub
            </a>
          </div>
        </div>
        <div className="hero-board" aria-label="recommended outfit preview">
          <img src={best.image} alt={best.title} />
          <div className="hero-board-card">
            <span>Best pick</span>
            <strong>{best.title}</strong>
            <p>{best.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="agent-panel" id="agent">
        <div className="panel-heading">
          <p className="eyebrow">01 · Tell the agent</p>
          <h2>3개만 고르면 오늘의 룩을 결정합니다</h2>
        </div>

        <div className="controls-grid">
          <div className="control-group">
            <span>상황</span>
            <div className="pill-row">
              {options.occasion.map(([value, label]) => (
                <button key={value} className={occasion === value ? 'active' : ''} onClick={() => setOccasion(value)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="control-group">
            <span>날씨</span>
            <div className="pill-row">
              {options.weather.map(([value, label]) => (
                <button key={value} className={weather === value ? 'active' : ''} onClick={() => setWeather(value)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="control-group">
            <span>무드</span>
            <div className="pill-row">
              {options.vibe.map(([value, label]) => (
                <button key={value} className={vibe === value ? 'active' : ''} onClick={() => setVibe(value)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="recommendation-grid">
          <article className="best-card">
            <div className="image-wrap">
              <img src={best.image} alt={best.title} />
              <a href={best.imageLink} target="_blank" rel="noreferrer">이미지 검색 출처</a>
            </div>
            <div className="best-copy">
              <p className="eyebrow">02 · Agent verdict</p>
              <h2>{best.title}</h2>
              <p className="subtitle">{best.subtitle}</p>
              <p className="why">{best.why}</p>
              <ul>
                {best.formula.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="query-box">
                <span>검색/쇼핑 키워드</span>
                <code>{best.shoppingQuery}</code>
              </div>
            </div>
          </article>

          <aside className="side-stack">
            <div className="mini-note">
              <span>Next MVP</span>
              <p>사용자 옷장 사진 업로드 → 색/카테고리 추출 → 가지고 있는 옷 기준으로 재추천.</p>
            </div>
            {alternatives.map((outfit) => (
              <article className="mini-card" key={outfit.id}>
                <img src={outfit.image} alt={outfit.title} />
                <div>
                  <strong>{outfit.title}</strong>
                  <p>{outfit.subtitle}</p>
                </div>
              </article>
            ))}
          </aside>
        </div>
      </section>

      <section className="roadmap">
        <div>
          <p className="eyebrow">03 · Open-source product direction</p>
          <h2>검색 사진으로 시작하고, 나중에 진짜 에이전트로 확장</h2>
        </div>
        <div className="roadmap-grid">
          <article><span>v0</span><strong>레퍼런스 기반 추천</strong><p>Unsplash 검색 결과 느낌의 사진과 룩 공식을 하드코딩해 빠르게 검증.</p></article>
          <article><span>v1</span><strong>이미지 검색 API</strong><p>Serp/Unsplash/Pexels API로 분위기별 사진을 실시간 수집.</p></article>
          <article><span>v2</span><strong>옷장 에이전트</strong><p>내 옷 사진을 분석해 없는 옷 쇼핑보다 가진 옷 조합을 우선 추천.</p></article>
        </div>
      </section>
    </main>
  )
}

export default App
