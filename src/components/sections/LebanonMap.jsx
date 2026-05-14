import { useState, useRef, useEffect, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { cities } from '../../data/cities'

function TerrainMesh() {
  const meshRef = useRef()
  const size = 8
  const segs = 80

  const geometry = new THREE.PlaneGeometry(size, size * 1.4, segs, segs)
  const posAttr = geometry.attributes.position

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i) / size
    const y = posAttr.getY(i) / (size * 1.4)
    // Lebanon terrain: mountains in east, coast in west
    const mountain = Math.max(0,
      Math.exp(-((x - 0.15) ** 2 + (y + 0.05) ** 2) / 0.08) * 1.2 + // Mount Lebanon range
      Math.exp(-((x - 0.3) ** 2 + (y - 0.1) ** 2) / 0.06) * 0.9 +   // Anti-Lebanon
      Math.exp(-((x + 0.05) ** 2 + (y - 0.3) ** 2) / 0.04) * 0.5 +   // South peaks
      Math.random() * 0.08
    )
    posAttr.setZ(i, mountain * 0.9)
  }

  geometry.computeVertexNormals()

  const colors = new Float32Array(posAttr.count * 3)
  for (let i = 0; i < posAttr.count; i++) {
    const z = posAttr.getZ(i)
    const x = posAttr.getX(i) / size
    if (x < -0.35) {
      // Sea
      colors[i * 3] = 0.1; colors[i * 3 + 1] = 0.18; colors[i * 3 + 2] = 0.32
    } else if (z < 0.05) {
      // Coastal plain
      colors[i * 3] = 0.22; colors[i * 3 + 1] = 0.19; colors[i * 3 + 2] = 0.12
    } else if (z < 0.3) {
      // Foothills
      colors[i * 3] = 0.15; colors[i * 3 + 1] = 0.2; colors[i * 3 + 2] = 0.1
    } else if (z < 0.7) {
      // Mountain slopes
      colors[i * 3] = 0.12; colors[i * 3 + 1] = 0.14; colors[i * 3 + 2] = 0.09
    } else {
      // High peaks (with slight snow suggestion)
      colors[i * 3] = 0.45; colors[i * 3 + 1] = 0.42; colors[i * 3 + 2] = 0.38
    }
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x = -Math.PI / 2.5
    }
  })

  return (
    <mesh ref={meshRef} geometry={geometry} receiveShadow>
      <meshLambertMaterial vertexColors side={THREE.DoubleSide} />
    </mesh>
  )
}

function CityMarker({ city, onClick, isSelected }) {
  const meshRef = useRef()
  const ringRef = useRef()
  const normalizedX = (city.position.x - 0.5) * 5
  const normalizedY = (city.position.y - 0.5) * -6

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = 0.35 + Math.sin(state.clock.elapsedTime * 1.5 + city.position.x * 10) * 0.04
    }
    if (ringRef.current) {
      ringRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.15)
      ringRef.current.material.opacity = 0.4 + Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })

  const color = isSelected ? '#E8C96A' : city.color

  return (
    <group position={[normalizedX, 0.3, normalizedY]}
      onClick={e => { e.stopPropagation(); onClick(city) }}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}
    >
      {/* Glow ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]}>
        <ringGeometry args={[0.12, 0.22, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
      {/* Orb */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.1, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isSelected ? 1.5 : 0.8}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>
      {/* Pole */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.008, 0.003, 0.3, 6]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function SeaPlane() {
  const meshRef = useRef()
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.opacity = 0.55 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05
    }
  })
  return (
    <mesh ref={meshRef} position={[-3.5, -0.05, 0]} rotation={[-Math.PI / 2.5, 0, 0]}>
      <planeGeometry args={[3, 8]} />
      <meshBasicMaterial color="#0d1e3d" transparent opacity={0.55} />
    </mesh>
  )
}

function CityPanel({ city, onClose }) {
  const [expandedFact, setExpandedFact] = useState(null)
  if (!city) return null

  return (
    <div style={{
      position: 'absolute', top: 0, right: 0, bottom: 0,
      width: 'min(420px, 100%)',
      background: 'rgba(10,10,14,0.97)',
      backdropFilter: 'blur(20px)',
      borderLeft: `1px solid ${city.color}25`,
      overflow: 'hidden auto',
      zIndex: 10,
      animation: 'slideIn 0.3s ease',
    }}>
      <style>{`@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>

      {/* Header */}
      <div style={{
        padding: '2rem 2rem 1.5rem',
        borderBottom: `1px solid ${city.color}15`,
        background: `linear-gradient(135deg, ${city.color}08, transparent)`,
        position: 'relative',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: '1.25rem', right: '1.25rem',
          background: 'none', border: 'none', color: '#A09890',
          cursor: 'pointer', fontSize: '1.1rem', padding: '4px',
        }} aria-label="Close">✕</button>

        {city.phoenicianName && (
          <p style={{ fontFamily: 'serif', fontSize: '1.3rem', color: city.color, marginBottom: '0.5rem', letterSpacing: '0.15em' }}>
            {city.phoenicianName}
          </p>
        )}
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', color: '#F0EDE6', marginBottom: '0.25rem' }}>
          {city.name}
        </h3>
        <p style={{ color: '#A09890', fontSize: '0.85rem', marginBottom: '0.25rem' }}>{city.arabicName}</p>
        <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.72rem', color: '#666', marginBottom: '1rem' }}>
          {city.phoenicianTranslit}
        </p>
        <div style={{
          display: 'inline-block',
          padding: '0.3rem 0.75rem',
          background: `${city.color}15`,
          border: `1px solid ${city.color}30`,
          borderRadius: '100px',
          fontFamily: 'JetBrains Mono', fontSize: '0.75rem', color: city.color,
          marginBottom: '0.75rem',
        }}>
          Founded {city.founded}
        </div>
        <p style={{ color: '#A09890', fontSize: '0.9rem', fontStyle: 'italic', lineHeight: 1.5 }}>{city.tagline}</p>
      </div>

      {/* Facts */}
      <div style={{ padding: '1.5rem 2rem' }}>
        <p style={{ color: '#555', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
          Historical Facts
        </p>
        {city.facts.map((fact, i) => (
          <div key={i} style={{ marginBottom: '1rem' }}>
            <button
              onClick={() => setExpandedFact(expandedFact === i ? null : i)}
              style={{
                width: '100%', background: 'none', border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '8px', padding: '1rem', cursor: 'pointer', textAlign: 'left',
                transition: 'border-color 0.2s', color: '#F0EDE6',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = `${city.color}30`}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{fact.title}</span>
                <span style={{ color: city.color, fontSize: '0.8rem' }}>{expandedFact === i ? '−' : '+'}</span>
              </div>
              {expandedFact === i && (
                <p style={{ color: '#A09890', fontSize: '0.82rem', lineHeight: 1.7, marginTop: '0.75rem' }}>
                  {fact.body}
                </p>
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Historical layers */}
      <div style={{ padding: '0 2rem' }}>
        <p style={{ color: '#555', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
          Who Ruled When
        </p>
        <div style={{ position: 'relative', paddingLeft: '1rem' }}>
          <div style={{ position: 'absolute', left: '3px', top: 0, bottom: 0, width: '2px', background: 'rgba(255,255,255,0.07)' }} />
          {city.layers.map((layer, i) => (
            <div key={i} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start' }}>
              <div style={{
                position: 'absolute', left: 0,
                width: 8, height: 8, borderRadius: '50%',
                background: layer.color, marginTop: '4px',
              }} />
              <div>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: '0.7rem', color: '#666' }}>{layer.period}</span>
                <p style={{ color: '#C8C5BE', fontSize: '0.82rem' }}>{layer.ruler}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Citation */}
      <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '1rem' }}>
        <p style={{ fontFamily: 'JetBrains Mono', fontSize: '0.68rem', color: '#555', lineHeight: 1.6 }}>
          📚 {city.citation}
        </p>
      </div>
    </div>
  )
}

export default function LebanonMap() {
  const [selectedCity, setSelectedCity] = useState(null)
  const sectionRef = useRef()
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold: 0.1 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="map" ref={sectionRef} style={{
      padding: '8rem 0',
      background: '#060608',
      position: 'relative',
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center', marginBottom: '4rem', padding: '0 2rem',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: 'opacity 0.8s ease, transform 0.8s ease',
      }}>
        <p style={{ color: '#C9A84C', fontSize: '0.7rem', letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem', fontFamily: 'JetBrains Mono' }}>
          Interactive 3D Map
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#F0EDE6', marginBottom: '1.25rem' }}>
          9 Cities. 9,000 Years.
        </h2>
        <p style={{ color: '#A09890', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>
          Rotate and explore Lebanon's terrain. Click any glowing city to reveal its
          deep history, genetic significance, and archaeological record.
        </p>
      </div>

      {/* Map container */}
      <div style={{
        position: 'relative',
        height: '80vh', minHeight: '500px',
        maxHeight: '800px',
        margin: '0 2rem',
        borderRadius: '20px',
        overflow: 'hidden',
        border: '1px solid rgba(201,168,76,0.1)',
        background: 'radial-gradient(ellipse at center, #0a0812 0%, #060608 100%)',
        opacity: inView ? 1 : 0,
        transition: 'opacity 1s ease 0.3s',
      }}>
        <Canvas
          camera={{ position: [0, 5, 8], fov: 50 }}
          shadows
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 3]} intensity={1.2} castShadow color="#FFE8C0" />
          <pointLight position={[-4, 3, 0]} intensity={0.4} color="#6B2D8B" />
          <pointLight position={[4, 2, -2]} intensity={0.3} color="#C9A84C" />

          <TerrainMesh />
          <SeaPlane />

          {cities.map(city => (
            <CityMarker
              key={city.id}
              city={city}
              onClick={setSelectedCity}
              isSelected={selectedCity?.id === city.id}
            />
          ))}

          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minDistance={4}
            maxDistance={14}
            maxPolarAngle={Math.PI / 2.2}
            dampingFactor={0.08}
            enableDamping
          />
        </Canvas>

        {/* Instructions overlay */}
        {!selectedCity && (
          <div style={{
            position: 'absolute', bottom: '1.5rem', left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(8,8,8,0.8)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(201,168,76,0.15)',
            borderRadius: '100px', padding: '0.5rem 1.5rem',
            display: 'flex', gap: '1.5rem',
          }}>
            {[
              { icon: '🖱', label: 'Drag to rotate' },
              { icon: '⚙', label: 'Scroll to zoom' },
              { icon: '●', label: 'Click cities' },
            ].map(item => (
              <span key={item.label} style={{ fontSize: '0.72rem', color: '#A09890' }}>
                {item.icon} {item.label}
              </span>
            ))}
          </div>
        )}

        {/* City panel */}
        {selectedCity && (
          <CityPanel city={selectedCity} onClose={() => setSelectedCity(null)} />
        )}
      </div>

      {/* City quick links below */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: '0.75rem',
        justifyContent: 'center', marginTop: '2rem', padding: '0 2rem',
        opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.5s',
      }}>
        {cities.map(city => (
          <button key={city.id} onClick={() => setSelectedCity(city)} style={{
            padding: '0.4rem 1rem',
            border: `1px solid ${selectedCity?.id === city.id ? city.color : 'rgba(255,255,255,0.1)'}`,
            background: selectedCity?.id === city.id ? `${city.color}10` : 'transparent',
            color: selectedCity?.id === city.id ? city.color : '#A09890',
            borderRadius: '100px', cursor: 'pointer',
            fontSize: '0.8rem', fontFamily: 'Inter',
            transition: 'all 0.2s',
          }}>
            {city.name}
          </button>
        ))}
      </div>
    </section>
  )
}
