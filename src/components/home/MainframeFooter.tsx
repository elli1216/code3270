import { Link } from '@tanstack/react-router'

export function MainframeFooter() {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#04070a] relative z-20 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs gap-4 text-center md:text-left">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 font-bold">
            <span className="text-emerald-400">&gt;</span>
            <span>CODE3270 SYSTEM RESIDENCE // SYS1.NUCLEUS</span>
          </div>
          <p className="text-[11px] text-slate-600 font-sans">
            Dedicated to preserving &amp; training the next generation of mainframe software engineers.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-400">
          <Link to="/learn" className="hover:text-emerald-400 transition-colors">//CURRICULUM</Link>
          <Link to="/syntax" className="hover:text-emerald-400 transition-colors">//PLAYGROUND</Link>
          <Link to="/setup" className="hover:text-emerald-400 transition-colors">//SETUP</Link>
        </div>
      </div>

      <div className="border-t border-slate-900 px-4 py-2 text-center text-[10px] text-slate-600">
        *** BOTTOM OF DATA *** // END OF SYSIN // 2026 CODE3270 // STATUS: RC=0000
      </div>
    </footer>
  )
}
