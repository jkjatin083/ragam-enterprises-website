import type { StudioVariant } from '@/lib/data'
import { ProductStillScene } from '@/three/CordScenes'

const VALID: StudioVariant[] = [
  '3pin',
  '2pin',
  'computer',
  'plastic',
  'audio',
  'harness',
  'multicolor-harness',
  'multicore',
  'ribbon',
]

export default function StudioPage() {
  const params = new URLSearchParams(window.location.search)
  const requested = params.get('studio') as StudioVariant | null
  const variant = requested && VALID.includes(requested) ? requested : '3pin'

  return (
    <div
      data-studio-ready={variant}
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background:
          'radial-gradient(115% 95% at 50% 6%, #fffdf8 0%, #f4f0e8 46%, #e4ded2 100%)',
      }}
    >
      <ProductStillScene variant={variant} />
    </div>
  )
}
