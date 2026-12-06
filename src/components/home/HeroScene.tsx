import { Component, Suspense, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { WireframeGlobe } from '@/components/home/WireframeGlobe'

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

export function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <SceneErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.5], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <Stars radius={70} depth={35} count={2600} factor={2.6} saturation={0} fade speed={0.5} />
            <WireframeGlobe />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  )
}
