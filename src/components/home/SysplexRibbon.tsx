import type { PhosphorColor } from '../../data/terminalSnippets'

interface SysplexRibbonProps {
  phosphor: PhosphorColor
  setPhosphor: (color: PhosphorColor) => void
  liveClock: string
}

export function SysplexRibbon({ phosphor, setPhosphor, liveClock }: SysplexRibbonProps) {
  return (
    <div className="w-full bg-[#040709] border-b border-emerald-950/80 text-[10px] sm:text-[11px] font-mono text-slate-400 px-3 sm:px-6 py-1 sm:py-1.5 flex items-center justify-between z-50 overflow-hidden">
      {/* Left Telemetry Status */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
        <span className="flex items-center gap-1.5 text-emerald-400 font-bold tracking-tight shrink-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="hidden xs:inline">SYS:</span> IBM z16
        </span>
        <span className="text-slate-700">|</span>
        <span className="text-slate-300 font-medium">
          <span className="hidden sm:inline">IPL: </span>
          <span className="text-emerald-400/90 font-semibold">NORMAL</span>
        </span>
        <span className="text-slate-700 hidden sm:inline">|</span>
        <span className="text-slate-400 hidden sm:inline">JES2: RDY</span>
        <span className="text-slate-700 hidden md:inline">|</span>
        <span className="text-slate-400 hidden md:inline">SUBSYS: 04/04</span>
        <span className="text-slate-700 hidden lg:inline">|</span>
        <span className="text-slate-400 hidden lg:inline">CPACF: LVL-4</span>
      </div>

      {/* Right Controls (CRT Phosphor Switcher & Live UTC Clock) */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <span className="text-slate-500 font-mono text-[10px] hidden md:inline">{liveClock}</span>
        
        <div className="flex items-center gap-1.5 bg-slate-950 px-2 py-0.5 rounded border border-slate-800/90 text-[10px]">
          <span className="text-slate-400 text-[9px] uppercase font-bold tracking-wider">CRT:</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPhosphor('green')}
              className={`w-3.5 h-3.5 rounded-full bg-emerald-500 transition-all p-0.5 flex items-center justify-center ${
                phosphor === 'green' ? 'ring-2 ring-emerald-400 scale-110 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'opacity-40 hover:opacity-100'
              }`}
              title="P1 Green Phosphor"
              aria-label="Green Phosphor Theme"
            />
            <button
              onClick={() => setPhosphor('amber')}
              className={`w-3.5 h-3.5 rounded-full bg-amber-500 transition-all p-0.5 flex items-center justify-center ${
                phosphor === 'amber' ? 'ring-2 ring-amber-400 scale-110 shadow-[0_0_8px_rgba(245,158,11,0.8)]' : 'opacity-40 hover:opacity-100'
              }`}
              title="P3 Amber Phosphor"
              aria-label="Amber Phosphor Theme"
            />
            <button
              onClick={() => setPhosphor('cyan')}
              className={`w-3.5 h-3.5 rounded-full bg-cyan-400 transition-all p-0.5 flex items-center justify-center ${
                phosphor === 'cyan' ? 'ring-2 ring-cyan-300 scale-110 shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'opacity-40 hover:opacity-100'
              }`}
              title="z16 Cyan Phosphor"
              aria-label="Cyan Phosphor Theme"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
