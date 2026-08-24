import { Link } from '@tanstack/react-router'
import { Terminal, MonitorPlay, ChevronRight } from 'lucide-react'

interface HomeNavbarProps {
  isRetroMode: boolean
  toggleRetroMode: () => void
}

export function HomeNavbar({ isRetroMode, toggleRetroMode }: HomeNavbarProps) {
  return (
    <header className="sticky top-0 inset-x-0 z-40 w-full border-b border-slate-800/80 bg-[#070c10]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Logo & Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-emerald-400 font-mono font-bold text-lg sm:text-xl tracking-tight group shrink-0"
        >
          <div className="bg-emerald-950/60 p-1.5 rounded-md border border-emerald-500/30 group-hover:border-emerald-400 group-hover:bg-emerald-900/40 transition-all shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            <Terminal size={18} className="text-emerald-400 sm:w-5 sm:h-5" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-100 font-black tracking-wider group-hover:text-emerald-300 transition-colors">
                CODE3270
              </span>
              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1 py-0.2 rounded font-mono">
                z/OS
              </span>
            </div>
            <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase -mt-0.5">
              Enterprise Core
            </span>
          </div>
        </Link>

        {/* Center Navigation Shortcuts */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-slate-400">
          <Link
            to="/learn"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1"
          >
            <span className="text-emerald-500/60">//</span>CURRICULUM
          </Link>
          <Link
            to="/syntax"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1"
          >
            <span className="text-emerald-500/60">//</span>SANDBOX
          </Link>
          <Link
            to="/setup"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1"
          >
            <span className="text-emerald-500/60">//</span>LOCAL.GNUCOBOL
          </Link>
          <a
            href="#architecture"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1"
          >
            <span className="text-emerald-500/60">//</span>SUBSYSTEMS
          </a>
        </nav>

        {/* Controls & CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleRetroMode}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
              isRetroMode
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                : 'bg-slate-900/80 text-slate-400 border-slate-700/60 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <MonitorPlay size={13} className="sm:w-3.5 sm:h-3.5" />
            <span className="hidden sm:inline">3270 CRT Mode</span>
            <span className="sm:hidden">3270</span>
          </button>

          <Link
            to="/learn"
            className="px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-mono font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 rounded-md transition-all shadow-[0_0_18px_rgba(16,185,129,0.35)] hover:shadow-[0_0_28px_rgba(16,185,129,0.55)] whitespace-nowrap flex items-center gap-1.5 active:scale-95"
          >
            <span>LOGON</span>
            <ChevronRight size={14} className="stroke-3" />
          </Link>
        </div>
      </div>
    </header>
  )
}
