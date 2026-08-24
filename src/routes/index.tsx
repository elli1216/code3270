import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { useThemeStore } from '../store/themeStore'
import type { PhosphorColor } from '../data/terminalSnippets'

import { SysplexRibbon } from '../components/home/SysplexRibbon'
import { HomeNavbar } from '../components/home/HomeNavbar'
import { HeroSection } from '../components/home/HeroSection'
import { TerminalShowcase } from '../components/home/TerminalShowcase'
import { TelemetryStats } from '../components/home/TelemetryStats'
import { SubsystemsGrid } from '../components/home/SubsystemsGrid'
import { SetupGuideBanner } from '../components/home/SetupGuideBanner'
import { HistorySection } from '../components/home/HistorySection'
import { MainframeFooter } from '../components/home/MainframeFooter'

export const Route = createFileRoute('/')({
  component: LandingPage,
})

function LandingPage() {
  const isRetroMode = useThemeStore((s) => s.isRetroMode)
  const toggleRetroMode = useThemeStore((s) => s.toggleRetroMode)

  const [phosphor, setPhosphor] = useState<PhosphorColor>('green')
  const [liveClock, setLiveClock] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const d = new Date()
      setLiveClock(d.toUTCString().split(' ')[4] + ' UTC')
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-[#060a0d] text-slate-200 selection:bg-emerald-500/30 relative flex flex-col font-sans overflow-x-hidden">
      {/* 1. Mainframe Chassis Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[20%] w-[60%] h-[40%] bg-emerald-950/20 rounded-full blur-[160px] mix-blend-screen" />
        <div className="absolute top-[40%] right-[-10%] w-[50%] h-[40%] bg-teal-950/15 rounded-full blur-[160px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-size:48px_48px mask-[radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />
        <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* 2. Top Sysplex Telemetry Ribbon */}
      <SysplexRibbon
        phosphor={phosphor}
        setPhosphor={setPhosphor}
        liveClock={liveClock}
      />

      {/* 3. Mainframe Navigation Bar */}
      <HomeNavbar isRetroMode={isRetroMode} toggleRetroMode={toggleRetroMode} />

      {/* 4. Mainframe Content Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-8 sm:pt-14 pb-16 relative z-10 flex flex-col">
        {/* Hero Section */}
        <HeroSection phosphor={phosphor} />

        {/* 3270 CRT Screen Terminal Showcase */}
        <TerminalShowcase phosphor={phosphor} />

        {/* Real-time Telemetry Metrics Matrix */}
        <TelemetryStats />

        {/* Mainframe Subsystems Architecture Grid */}
        <SubsystemsGrid />

        {/* Setup Guide Bridge Banner */}
        <SetupGuideBanner />

        {/* Mainframe Evolution History Chronology */}
        <HistorySection />
      </main>

      {/* 5. Authentic Mainframe System Footer */}
      <MainframeFooter />
    </div>
  )
}
