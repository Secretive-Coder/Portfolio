import { Canvas } from '@react-three/fiber'
import { InteractiveMesh } from './InteractiveMesh'

export function Scene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 55 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[12, 12, 12]} intensity={2.0} color="#818cf8" />
        <pointLight position={[-12, -12, -12]} intensity={1.2} color="#c084fc" />
        <InteractiveMesh />
      </Canvas>
    </div>
  )
}
