import { motion } from 'framer-motion'
import {
  History,
  Cpu,
  Network,
  ShieldCheck,
  ArrowRight,
  Anchor,
} from 'lucide-react'
import {
  MAINFRAME_HISTORY_INTRO,
  MAINFRAME_TIMELINE,
  MAINFRAME_HISTORY_OUTRO,
} from '../../data/history'

export function HistorySection() {
  return (
    <section className="w-full mt-14 sm:mt-24 relative z-10">
      <div className="mainframe-chassis rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-10 border border-slate-800/90 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16 relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 border border-slate-800 text-emerald-400 mb-3 font-mono text-xs">
            <History size={13} />
            <span>SYS.CHRONOLOGY // ARCHIVAL TIMELINE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 sm:mb-4 text-white tracking-tight leading-tight font-sans">
            {MAINFRAME_HISTORY_INTRO.title}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-3xl mx-auto leading-relaxed font-light px-2 font-sans">
            {MAINFRAME_HISTORY_INTRO.description}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto mb-12 sm:mb-16">
          <div className="absolute top-0 bottom-0 left-3.5 sm:left-6 md:left-1/2 w-px bg-gradient-to-b from-emerald-500/10 via-emerald-500/40 to-emerald-500/10 md:-translate-x-1/2" />

          {MAINFRAME_TIMELINE.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.06 }}
              className={`relative flex items-center mb-8 sm:mb-10 last:mb-0 ${idx % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} flex-row`}
            >
              {/* Center Dot */}
              <div className="absolute left-3.5 sm:left-6 md:left-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-slate-950 border-2 border-emerald-400 -translate-x-1/2 shadow-[0_0_15px_rgba(16,185,129,0.6)] z-10 shrink-0 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>

              <div className="w-full md:w-1/2 pl-8 sm:pl-14 md:pl-0 md:px-8 flex flex-col">
                <div
                  className={`flex flex-col ${idx % 2 === 0 ? 'md:items-start text-left' : 'md:items-end md:text-right'}`}
                >
                  <span className="text-emerald-400 font-mono font-bold text-xs sm:text-sm mb-1.5 flex items-center gap-2 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                    {idx % 2 !== 0 && (
                      <ArrowRight
                        size={13}
                        className="hidden md:block text-emerald-400"
                      />
                    )}
                    <span>ERA: {event.year}</span>
                    {idx % 2 === 0 && (
                      <ArrowRight
                        size={13}
                        className="hidden md:block text-emerald-400 rotate-180"
                      />
                    )}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-100 mb-2 font-sans">
                    {event.title}
                  </h3>
                  <div className="bg-slate-950/80 rounded-xl sm:rounded-2xl border border-slate-800 overflow-hidden flex flex-col w-full shadow-xl shadow-black/40 group-hover:border-emerald-500/40 transition-colors">
                    {event.image && (
                      <div className="relative w-full h-36 sm:h-44 md:h-52 bg-slate-950 border-b border-slate-800 overflow-hidden">
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-full h-full object-cover opacity-85 hover:opacity-100 hover:scale-105 transition-all duration-500"
                        />
                        {event.source && (
                          <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-mono text-slate-400 border border-white/10">
                            SOURCE: {event.source}
                          </div>
                        )}
                        <div className="absolute inset-0 ring-1 ring-inset ring-white/5 pointer-events-none" />
                      </div>
                    )}
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed p-3.5 sm:p-4 font-light">
                      {event.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Outro Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-slate-950/90 border border-slate-800 rounded-2xl p-4 sm:p-6 md:p-8 relative"
        >
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-sans">
              {MAINFRAME_HISTORY_OUTRO.title}
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto font-light">
              {MAINFRAME_HISTORY_OUTRO.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
            {MAINFRAME_HISTORY_OUTRO.points.map((point, idx) => (
              <div
                key={idx}
                className="flex gap-3 p-3.5 sm:p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-colors"
              >
                <div className="shrink-0 mt-0.5 p-1.5 rounded bg-slate-950 border border-slate-800">
                  {idx === 0 ? (
                    <ShieldCheck className="text-emerald-400 size-full" />
                  ) : idx === 1 ? (
                    <Cpu className="text-emerald-400 size-full" />
                  ) : idx === 2 ? (
                    <Anchor className="text-emerald-400 size-full" />
                  ) : (
                    <Network className="text-emerald-400 size-full" />
                  )}
                </div>
                <div>
                  <h4 className="text-slate-200 font-bold text-xs sm:text-sm mb-1 font-sans">
                    {point.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-light">
                    {point.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center p-3.5 sm:p-4 bg-emerald-950/30 rounded-xl border border-emerald-500/30 relative overflow-hidden font-mono">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent pointer-events-none" />
            <p className="text-emerald-300 text-xs sm:text-sm relative z-10 leading-relaxed">
              &gt; {MAINFRAME_HISTORY_OUTRO.conclusion}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
