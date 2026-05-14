import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function ParticleField() {
  const meshRef = useRef()
  const count = 3000

  const [positions, colors] = (() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    // Cedar tree shape silhouette points
    const cedarPoints = []
    for (let i = 0; i < count; i++) {
      const t = i / count
      // Tree trunk
      if (t < 0.1) {
        cedarPoints.push([
          (Math.random() - 0.5) * 0.3,
          -2 + t * 8,
          (Math.random() - 0.5) * 0.3,
        ])
      } else {
        // Cedar branches in triangular layers
        const layer = Math.floor((t - 0.1) / 0.3)
        const layerT = ((t - 0.1) % 0.3) / 0.3
        const h = -0.5 + layer * 1.2 + layerT * 0.8
        const spread = (1.8 - layer * 0.4) * (1 - layerT * 0.6)
        const angle = Math.random() * Math.PI * 2
        const r = Math.random() * spread
        cedarPoints.push([
          r * Math.cos(angle) + (Math.random() - 0.5) * 0.4,
          h,
          r * Math.sin(angle) + (Math.random() - 0.5) * 0.4,
        ])
      }
    }

    for (let i = 0; i < count; i++) {
      const p = cedarPoints[i] || [0, 0, 0]
      pos[i * 3] = p[0]
      pos[i * 3 + 1] = p[1]
      pos[i * 3 + 2] = p[2]

      // Gold-to-purple gradient based on height
      const y = (p[1] + 2) / 5
      const gold = new THREE.Color('#C9A84C')
      const purple = new THREE.Color('#6B2D8B')
      const mixed = gold.clone().lerp(purple, y * 0.5)
      col[i * 3] = mixed.r
      col[i * 3 + 1] = mixed.g
      col[i * 3 + 2] = mixed.b
    }

    return [pos, col]
  })()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.15
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.07) * 0.05
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  )
}

function TopoMesh() {
  const meshRef = useRef()
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = -0.6
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <mesh ref={meshRef} position={[0, -3, 0]}>
      <planeGeometry args={[20, 20, 60, 60]} />
      <meshBasicMaterial
        color="#C9A84C"
        wireframe
        transparent
        opacity={0.04}
      />
    </mesh>
  )
}

export default function Hero() {
  const [textVisible, setTextVisible] = useState([false, false, false, false])

  useEffect(() => {
    const delays = [400, 1000, 1800, 2600]
    delays.forEach((delay, i) => {
      setTimeout(() => {
        setTextVisible(prev => {
          const next = [...prev]
          next[i] = true
          return next
        })
      }, delay)
    })
  }, [])

  return (
    <section id="hero" style={{
      position: 'relative',
      height: '100vh',
      minHeight: '700px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'radial-gradient(ellipse at center top, #0d0608 0%, #080808 60%)',
    }}>
      {/* Three.js Canvas */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 55 }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.5} />
          <ParticleField />
          <TopoMesh />
        </Canvas>
      </div>

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at center, transparent 20%, rgba(8,8,8,0.6) 100%)',
        pointerEvents: 'none',
      }} />

      {/* Text content */}
      <div style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center',
        padding: '0 1.5rem',
        maxWidth: '900px',
      }}>
        <p style={{
          color: '#C9A84C',
          fontSize: '0.75rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
          opacity: textVisible[0] ? 1 : 0,
          transform: textVisible[0] ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
          fontFamily: "'JetBrains Mono', monospace",
        }}>
          𐤋𐤁𐤍𐤍 — A Genetic, Linguistic & Historical Investigation
        </p>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
          fontWeight: 700,
          color: '#F0EDE6',
          lineHeight: 1.05,
          marginBottom: '1rem',
          opacity: textVisible[1] ? 1 : 0,
          transform: textVisible[1] ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 1s ease, transform 1s ease',
        }}>
          Lebanon
        </h1>

        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(1.1rem, 3vw, 1.9rem)',
          fontWeight: 400,
          fontStyle: 'italic',
          marginBottom: '2rem',
          lineHeight: 1.3,
          opacity: textVisible[2] ? 1 : 0,
          transform: textVisible[2] ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 1s ease, transform 1s ease',
        }}>
          <span style={{
            background: 'linear-gradient(135deg, #E8C96A 0%, #C9A84C 50%, #9B4DBB 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            5,000 Years Before the Word "Arab" Existed
          </span>
        </h2>

        <p style={{
          color: '#A09890',
          fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
          lineHeight: 1.7,
          maxWidth: '600px',
          margin: '0 auto 3rem',
          opacity: textVisible[3] ? 1 : 0,
          transform: textVisible[3] ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}>
          A genetic, linguistic, and historical journey into the true roots of the Levantine people —
          grounded in peer-reviewed science and 7,000 years of recorded history.
        </p>

        <div style={{
          display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap',
          opacity: textVisible[3] ? 1 : 0,
          transition: 'opacity 1.2s ease',
        }}>
          <a href="#genetics" style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            background: 'linear-gradient(135deg, #C9A84C, #8A6F2E)',
            color: '#080808',
            fontWeight: 600,
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: '4px',
            transition: 'opacity 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => { e.target.style.opacity = '0.9'; e.target.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)' }}
          >
            Explore the Science
          </a>
          <a href="#timeline" style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            border: '1px solid rgba(201,168,76,0.4)',
            color: '#C9A84C',
            fontWeight: 500,
            fontSize: '0.85rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            borderRadius: '4px',
            transition: 'border-color 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => { e.target.style.borderColor = '#C9A84C'; e.target.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.target.style.borderColor = 'rgba(201,168,76,0.4)'; e.target.style.transform = 'translateY(0)' }}
          >
            7,000 Years of History
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 2, textAlign: 'center',
        opacity: textVisible[3] ? 1 : 0,
        transition: 'opacity 1.5s ease',
      }}>
        <p style={{ color: '#A09890', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Scroll
        </p>
        <div style={{
          width: 1, height: 40, background: 'linear-gradient(to bottom, #C9A84C, transparent)',
          margin: '0 auto',
          animation: 'fadeIn 1s ease infinite alternate',
        }} />
      </div>
    </section>
  )
}
