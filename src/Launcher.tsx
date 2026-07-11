import { Button } from './components/ui/button'

export function Launcher() {
  return (
    <main className="launcher-route" aria-label="Artbilder concept launcher">
      <section className="launcher-panel">
        <p>ARTBILDER 최종 리빌드</p>
        <h1>두 개의 독립 제품 경험</h1>
        <p>
          `/mobile`은 390x844에서 한 화면 한 결정을 내리는 모바일 앱이고, `/desktop`은 1440x1000에서 세 가지 전신 룩을 동시에 비교하는 데스크톱 워크스페이스입니다.
          두 화면은 같은 반응형 레이아웃이 아니라 별도 정보 구조와 컴포넌트 트리로 구현되었습니다.
        </p>
        <div className="launcher-actions">
          <Button asChild size="launcher" variant="primaryInk">
            <a href="/mobile">모바일 경험 열기</a>
          </Button>
          <Button asChild size="launcher" variant="outlineFilter">
            <a href="/desktop">데스크톱 경험 열기</a>
          </Button>
        </div>
      </section>
    </main>
  )
}
