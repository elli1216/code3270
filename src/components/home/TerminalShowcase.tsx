import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { TERMINAL_SNIPPETS, type PhosphorColor } from '../../data/terminalSnippets'

interface TerminalShowcaseProps {
  phosphor: PhosphorColor
}

export function TerminalShowcase({ phosphor }: TerminalShowcaseProps) {
  const [activeSnippetKey, setActiveSnippetKey] = useState<keyof typeof TERMINAL_SNIPPETS>('cobol')
  const [copied, setCopied] = useState(false)

  const handleCopyCode = () => {
    navigator.clipboard.writeText(TERMINAL_SNIPPETS[activeSnippetKey].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const phosphorTextColor =
    phosphor === 'green' ? 'text-emerald-400' : phosphor === 'amber' ? 'text-amber-400' : 'text-cyan-400'

  const phosphorGlowClass =
    phosphor === 'green' ? 'mainframe-glow-green' : phosphor === 'amber' ? 'mainframe-glow-amber' : 'mainframe-glow-cyan'

  const phosphorBorderColor =
    phosphor === 'green' ? 'border-emerald-500/40' : phosphor === 'amber' ? 'border-amber-500/40' : 'border-cyan-500/40'

  const phosphorBgTint =
    phosphor === 'green' ? 'bg-emerald-500/10' : phosphor === 'amber' ? 'bg-amber-500/10' : 'bg-cyan-500/10'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full max-w-5xl mx-auto mb-16 sm:mb-24"
    >
      <div className={`mainframe-chassis rounded-xl sm:rounded-2xl p-2 sm:p-4 border ${phosphorBorderColor} shadow-2xl relative`}>
        {/* Terminal Hardware Top Bezel */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-950/90 border border-slate-800 rounded-t-lg text-[10px] sm:text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="font-bold text-slate-200">IBM 3278 MODEL 2</span>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-bold">ONLINE (LU-02)</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-400 hidden sm:inline">COL 80 // ROW 24</span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="text-slate-300 font-bold">CP037 EBCDIC</span>
          </div>
        </div>

        {/* Terminal Tab Switcher (Workflows) */}
        <div className="flex items-center bg-[#070d10] border-x border-slate-800 px-2 pt-2 gap-1.5 overflow-x-auto">
          {(['cobol', 'jcl', 'vsam', 'ipl'] as const).map((key) => {
            const isActive = activeSnippetKey === key
            return (
              <button
                key={key}
                onClick={() => setActiveSnippetKey(key)}
                className={`px-3 py-1.5 rounded-t text-xs font-mono transition-all flex items-center gap-2 border-t border-x ${
                  isActive
                    ? `${phosphorBgTint} ${phosphorTextColor} ${phosphorBorderColor} font-bold border-b-transparent shadow-[0_-4px_10px_rgba(0,0,0,0.5)]`
                    : 'bg-slate-950/60 text-slate-400 border-slate-800/80 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                <span>{TERMINAL_SNIPPETS[key].title}</span>
              </button>
            )
          })}

          <div className="ml-auto pb-1 pl-2">
            <button
              onClick={handleCopyCode}
              className="px-2.5 py-1 text-[11px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded border border-slate-700/60 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Copy code snippet"
            >
              {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>
        </div>

        {/* 3270 CRT Screen Area */}
        <div className="mainframe-crt border border-slate-800/80 rounded-b-lg p-4 sm:p-6 overflow-x-auto min-h-[260px] sm:min-h-[320px] font-mono text-xs sm:text-[13px] leading-relaxed relative">
          {/* Column Marker Bar */}
          <div className="text-slate-600 select-none pb-2 mb-2 border-b border-emerald-950/60 text-[11px] hidden sm:block">
            <span>001...006|007|008...011(A)|012......................................072(B)|073...080</span>
          </div>

          {/* Terminal Code Text */}
          <pre className={`${phosphorTextColor} ${phosphorGlowClass} font-mono tracking-normal whitespace-pre leading-relaxed`}>
            <code>{TERMINAL_SNIPPETS[activeSnippetKey].code}</code>
          </pre>

          {/* Blinking 3270 block cursor */}
          <div className="mt-3 flex items-center gap-2 text-slate-500 text-xs">
            <span className="terminal-cursor" />
            <span className="opacity-75 font-mono text-[11px]">READY FOR NEXT COMMAND...</span>
          </div>

          {/* Fast test in sandbox CTA button */}
          <div className="mt-4 pt-3 border-t border-emerald-950/50 flex justify-end">
            <Link
              to="/syntax"
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded text-xs font-mono font-bold transition-all border ${phosphorBorderColor} ${phosphorBgTint} ${phosphorTextColor} hover:brightness-125 shadow-[0_0_15px_rgba(0,0,0,0.5)]`}
            >
              <span>EXECUTE IN SANDBOX &gt;&gt;</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
