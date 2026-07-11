import type { FigureVariant } from './types'

type LookFigureProps = {
  readonly variant: FigureVariant
  readonly label: string
  readonly className?: string
}

export function LookFigure({ className = '', label, variant }: LookFigureProps) {
  return (
    <svg className={`look-figure ${className}`} viewBox="0 0 210 520" role="img" aria-label={label}>
      <ellipse cx="105" cy="500" rx="62" ry="10" className="figure-shadow" />
      <Head />
      {renderOutfit(variant)}
      <path d="M84 50c4-31 49-33 51 0-17-8-34-9-51 0z" className="figure-hair" />
    </svg>
  )
}

function Head() {
  return <path d="M91 52c0-28 31-30 37-5 4 18-4 37-19 37S90 68 91 52z" className="figure-skin" />
}

function renderOutfit(variant: FigureVariant) {
  switch (variant) {
    case 'crop-wide':
      return (
        <>
          <path d="M77 88h66l15 119H60z" className="figure-cream" />
          <path d="M60 206h99l35 182H29z" className="figure-blue" />
          <Legs left="M63 387h37l-8 94H67z" right="M112 387h37l9 94h-28z" />
        </>
      )
    case 'long-jacket':
      return (
        <>
          <path d="M67 88c20-16 61-17 78 0l28 190H39z" className="figure-coat" />
          <path d="M82 97h50l7 148H73z" className="figure-cream" />
          <Legs left="M65 276h39l-7 205H67z" right="M111 276h38l13 205h-30z" />
        </>
      )
    case 'dress':
      return (
        <>
          <path d="M68 90c25-20 59-20 82 0l28 248H35z" className="figure-cream" />
          <path d="M68 89c-21 54-27 111-20 169 1 11 23 11 24 0 2-57 11-108 25-153zM150 89c21 54 27 111 20 169-1 11-23 11-24 0-2-57-11-108-25-153z" className="figure-cream" />
          <path d="M68 337h33l-8 144H66zM111 337h33l11 144h-28z" className="figure-skin" />
          <Shoes />
        </>
      )
    case 'knit-wide':
      return (
        <>
          <path d="M58 88h94l18 138H40z" className="figure-moss" />
          <path d="M45 226h124l29 162H21z" className="figure-cream" />
          <Legs left="M58 387h37l-8 94H62z" right="M112 387h37l9 94h-28z" />
        </>
      )
    case 'black-satin':
      return (
        <>
          <path d="M76 90h67l15 123H61z" className="figure-black" />
          <path d="M57 213h104l31 171H27z" className="figure-wine" />
          <path d="M62 384h36l-7 96H66zM113 384h36l10 96h-29z" className="figure-skin" />
          <Shoes />
        </>
      )
    case 'rain-parka':
      return (
        <>
          <path d="M52 88c22-17 67-18 85 0l31 150H31z" className="figure-sage" />
          <path d="M66 238h38l-7 243H68zM113 238h38l13 243h-31z" className="figure-dark" />
          <Shoes />
        </>
      )
  }
}

function Legs({ left, right }: { readonly left: string; readonly right: string }) {
  return (
    <>
      <path d={`${left}${right}`} className="figure-dark" />
      <Shoes />
    </>
  )
}

function Shoes() {
  return <path d="M63 482h39v12H57c-5 0-4-9 6-12zM125 482h41c9 3 10 12 5 12h-46z" className="figure-black" />
}
