import type { LookPhotoVariant } from './types'

type LookFigureProps = {
  readonly variant: LookPhotoVariant
  readonly label: string
  readonly className?: string
}

type LookPhotoAsset = {
  readonly src: string
  readonly width: number
  readonly height: number
  readonly description: string
}

const photoAssets = {
  city: {
    src: 'models/look-city.jpg',
    width: 1200,
    height: 1661,
    description: '노란 크롭 후디와 조거 팬츠를 입은 인물의 도시형 스타일 참고 사진',
  },
  soft: {
    src: 'models/look-soft.jpg',
    width: 1200,
    height: 1805,
    description: '체크 코트와 와인색 가방을 든 인물의 부드러운 스타일 참고 사진',
  },
  balance: {
    src: 'models/look-balance.jpg',
    width: 1200,
    height: 1800,
    description: '하늘색 코트와 흰 부츠를 입은 인물의 균형감 있는 스타일 참고 사진',
  },
} satisfies Record<LookPhotoVariant, LookPhotoAsset>

export function LookFigure({ className = '', label, variant }: LookFigureProps) {
  const photo = photoAssets[variant]
  const classNames = className.length > 0 ? `look-photo ${className}` : 'look-photo'

  return (
    <figure className={classNames} data-photo-variant={variant}>
      <img
        className="look-photo__image"
        src={photo.src}
        alt={`${label}: ${photo.description}`}
        width={photo.width}
        height={photo.height}
        decoding="async"
        loading="eager"
      />
    </figure>
  )
}
