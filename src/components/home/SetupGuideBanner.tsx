import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { BookOpen, ChevronRight } from 'lucide-react'

export function SetupGuideBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="w-full mainframe-chassis p-6 sm:p-8 rounded-2xl border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-emerald-500/50 transition-all relative overflow-hidden"
    >
      <div className="relative z-10 flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
            SYS1.LINKLIB // COMPILER BRIDGE
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white">
          Compile &amp; Run COBOL Locally with GnuCOBOL &amp; VS Code
        </h3>
        <p className="text-slate-400 text-xs sm:text-sm font-light max-w-2xl mb-3">
          Want to run COBOL natively on your Windows workstation? Learn how to
          configure your System Environment Variables, compile using{' '}
          <code className="text-emerald-300">cobc -x -free</code>, and debug in
          VS Code.
        </p>
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-950 rounded border border-slate-800 text-[11px] font-mono text-emerald-400">
          <span>$ cobc -x -free hello.cob -o hello.exe</span>
        </div>
      </div>

      <div className="relative z-10 shrink-0 w-full md:w-auto">
        <Link
          to="/setup"
          className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs sm:text-sm rounded-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] active:scale-95"
        >
          <BookOpen size={16} />
          <span>VIEW SETUP GUIDE</span>
          <ChevronRight size={16} className="stroke-3" />
        </Link>
      </div>
    </motion.div>
  )
}
