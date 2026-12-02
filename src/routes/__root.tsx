import { createRootRoute, Outlet } from '@tanstack/react-router'
import React, { Suspense } from 'react'
// import { Scene } from '../components/Canvas/Scene'
import { Navbar } from '../components/UI/Navbar'
import { LoadingScreen } from '../components/UI/LoadingScreen'
import { Cursor } from '../components/UI/Cursor'
import { ScrollProgressRail } from '../components/Common/ScrollProgressRail'
import { PageTransition } from '../components/Common/PageTransition'
import { useLenisGSAP } from '../hooks/useLenisGSAP'
import { LoadingProvider } from '../context/LoadingProvider'

const TanStackRouterDevtools = import.meta.env.PROD
  ? () => null
  : React.lazy(() =>
      import('@tanstack/react-router-devtools').then((res) => ({
        default: res.TanStackRouterDevtools,
      }))
    )

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  useLenisGSAP()

  return (
    <LoadingProvider minDurationMs={1600}>
      <div className="relative min-h-screen w-full bg-[#050507] text-[#f3f3f6] selection:bg-indigo-600 selection:text-white overflow-x-hidden">
        {/* Scroll Progress Hairline */}
        <ScrollProgressRail />

        {/* Fluid Route Transition Curtain */}
        <PageTransition />

        {/* Custom Trailing Magnetic Cursor with Context Badges */}
        <Cursor />

        {/* Act 1: Shutter-Belt Preloader with SVG Monogram & Slot Counter */}
        <LoadingScreen />

        {/* Background WebGL 3D Scene Layer */}
        {/* <div className="fixed inset-0 pointer-events-none z-0">
          <Scene />
        </div> */}

        {/* Minimalist Overlay Header */}
        <Navbar />

        {/* Main Routed Narrative Content */}
        <main className="relative z-10 w-full">
          <Outlet />
        </main>

        {/* TanStack Router Devtools (Dev Only) */}
        <Suspense>
          <TanStackRouterDevtools position="bottom-right" />
        </Suspense>
      </div>
    </LoadingProvider>
  )
}
