import { motion } from 'framer-motion'
import { Activity, Code, Zap, ShieldCheck } from 'lucide-react'

const STATS = [
  {
    stat: '85%',
    label: 'Global Business Tx',
    desc: 'Processed globally on COBOL daily',
    icon: <Activity className="w-4 h-4 text-emerald-400" />,
  },
  {
    stat: '220B+',
    label: 'Active Lines in Prod',
    desc: 'Exceeds all other enterprise codebases',
    icon: <Code className="w-4 h-4 text-emerald-400" />,
  },
  {
    stat: '95%',
    label: 'ATM Card Swipes',
    desc: 'Rely on mainframe settlement backbones',
    icon: <Zap className="w-4 h-4 text-emerald-400" />,
  },
  {
    stat: '$3.0T+',
    label: 'Daily Commerce Value',
    desc: 'Settled in absolute, zero-fault stability',
    icon: <ShieldCheck className="w-4 h-4 text-emerald-400" />,
  },
]

export function TelemetryStats() {
  return (
    <div className="w-full mb-16 sm:mb-24">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full font-mono">
        {STATS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08 }}
            className="mainframe-chassis p-4 sm:p-5 rounded-xl border border-slate-800/80 hover:border-emerald-500/40 transition-all flex flex-col justify-between group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest">METRIC 0{idx + 1}</span>
              <div className="p-1 rounded bg-slate-900 border border-slate-800 text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
                {item.icon}
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black text-white font-sans tracking-tight mb-1 group-hover:text-emerald-300 transition-colors">
                {item.stat}
              </div>
              <div className="text-xs font-bold text-slate-300 mb-1">{item.label}</div>
              <div className="text-[11px] text-slate-500 leading-normal font-sans font-light">{item.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
