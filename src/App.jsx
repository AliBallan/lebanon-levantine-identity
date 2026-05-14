import { Suspense, lazy } from 'react'
import Navbar from './components/ui/Navbar'
import Hero from './components/sections/Hero'
import LoadingFallback from './components/ui/LoadingFallback'

const TheClaim = lazy(() => import('./components/sections/TheClaim'))
const Genetics = lazy(() => import('./components/sections/Genetics'))
const Linguistics = lazy(() => import('./components/sections/Linguistics'))
const LebanonMap = lazy(() => import('./components/sections/LebanonMap'))
const Timeline = lazy(() => import('./components/sections/Timeline'))
const Culture = lazy(() => import('./components/sections/Culture'))
const IdentityQuestion = lazy(() => import('./components/sections/IdentityQuestion'))
const Sources = lazy(() => import('./components/sections/Sources'))

export default function App() {
  return (
    <div style={{ background: '#080808', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <Suspense fallback={<LoadingFallback />}>
        <TheClaim />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Genetics />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Linguistics />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <LebanonMap />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Timeline />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Culture />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <IdentityQuestion />
      </Suspense>
      <Suspense fallback={<LoadingFallback />}>
        <Sources />
      </Suspense>
    </div>
  )
}
