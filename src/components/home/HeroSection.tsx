import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import type { PhosphorColor } from '../../data/terminalSnippets'

interface HeroSectionProps {
  phosphor: PhosphorColor
}

export function HeroSection({ phosphor }: HeroSectionProps) {
  const gradientClass =
    phosphor === 'green'
      ? 'from-emerald-400 via-teal-300 to-emerald-200'
      : phosphor === 'amber'
      ? 'from-amber-400 via-yellow-300 to-amber-200'
      : 'from-cyan-400 via-blue-300 to-cyan-200'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-center max-w-4xl mx-auto mb-10 sm:mb-14"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-5 font-mono text-[11px] sm:text-xs shadow-[0_0_20px_rgba(16,185,129,0.1)]">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
        <span className="tracking-wide">SYS1.PARMLIB(Z16) :: 99.999% FAULTLESS EXECUTION</span>
      </div>

      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 sm:mb-6 text-white leading-tight font-sans">
        Master the Digital Engine of <br className="hidden sm:inline" />
        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${gradientClass}`}>
          Global High-Volume Commerce
        </span>
      </h1>

      <p className="text-sm sm:text-base lg:text-lg text-slate-400 leading-relaxed mb-8 max-w-2xl mx-auto font-light px-2 font-sans">
        An ultra-responsive, interactive terminal workspace to learn, write, and validate
        <strong className="text-emerald-300 font-semibold mx-1 font-mono">COBOL</strong> and
        <strong className="text-emerald-300 font-semibold mx-1 font-mono">JCL</strong> with real-time feedback.
        No Hercules installation required.
      </p>

      {/* Action Button Strip */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0 font-mono">
        <Link
          to="/learn"
          className="group relative inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-bold text-sm sm:text-base transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] overflow-hidden w-full sm:w-auto justify-center active:scale-95"
        >
          <span>[PF1] INITIALIZE WORKSPACE</span>
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform stroke-[2.5]" />
        </Link>

        <Link
          to="/syntax"
          className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 bg-slate-900/90 hover:bg-slate-800 text-slate-200 rounded-lg font-semibold text-sm sm:text-base transition-all border border-slate-700 hover:border-emerald-500/50 w-full sm:w-auto justify-center active:scale-95"
        >
          <span>[PF2] SYNTAX SANDBOX</span>
        </Link>

        <Link
          to="/setup"
          className="group inline-flex items-center gap-2 px-5 py-3 sm:py-3.5 bg-slate-950/60 hover:bg-slate-900 text-slate-400 hover:text-emerald-400 rounded-lg font-medium text-xs sm:text-sm transition-all border border-slate-800/80 hover:border-slate-700 w-full sm:w-auto justify-center"
        >
          <span>[PF3] SETUP LOCAL GNUCOBOL</span>
        </Link>
      </div>
    </motion.div>
  )
}
