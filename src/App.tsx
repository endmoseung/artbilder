import { DesktopExperience } from './DesktopExperience'
import { Launcher } from './Launcher'
import { MobileExperience } from './MobileExperience'

export function App() {
  const path = window.location.pathname
  const routeParam = new URL(window.location.href).searchParams.get('route')
  if (path === '/mobile' || routeParam === 'mobile') return <MobileExperience />
  if (path === '/desktop' || routeParam === 'desktop') return <DesktopExperience />
  return <Launcher />
}
