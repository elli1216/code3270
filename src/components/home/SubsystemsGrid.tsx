import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import {
  Code,
  FileCode2,
  HardDrive,
  Cpu,
  Layers,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react'

export function SubsystemsGrid() {
  return (
    <section id="architecture" className="w-full mb-16 sm:mb-24">
      {/* Section Header */}
      <div className="text-center mb-10 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 border border-slate-800 text-emerald-400 mb-3 font-mono text-xs">
          <Layers size={13} />
          <span>SUBSYSTEM MATRIX // 4 FOUNDATIONAL PILLARS</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3 font-sans">
          Engineered for Mainframe Mastery
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-400 max-w-2xl mx-auto font-light font-sans">
          The core subsystems running the world's most critical financial and mission-critical workflows.
        </p>
      </div>

      {/* Subsystem Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Pillar 1: Enterprise COBOL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mainframe-chassis p-5 sm:p-7 rounded-2xl border border-slate-800/90 hover:border-emerald-500/50 transition-all flex flex-col justify-between group relative overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:scale-105 transition-transform">
                <Code className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                SYS: CBL64.COMPILER
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-sans">
              COBOL 6.4 Core Curriculum
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed mb-4">
              Master Divisions, Sections, Paragraphs, <code className="text-emerald-300">COMP-3</code> packed decimal arithmetic, file handlers, subprogram linkage, and VSAM operations.
            </p>

            <ul className="space-y-2 text-xs font-mono text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>10 Structured, step-by-step interactive lessons</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Standard 80-column punchcard alignment validation</span>
              </li>
            </ul>
          </div>

          <Link
            to="/learn"
            search={{ track: 'cobol', module: 'anatomy' }}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 group-hover:translate-x-1 transition-all"
          >
            <span>LAUNCH COBOL TRACK</span>
            <ChevronRight size={14} />
          </Link>
        </motion.div>

        {/* Pillar 2: JCL Batch Engine */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mainframe-chassis p-5 sm:p-7 rounded-2xl border border-slate-800/90 hover:border-emerald-500/50 transition-all flex flex-col justify-between group relative overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 group-hover:scale-105 transition-transform">
                <FileCode2 className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                SYS: JES2.BATCH
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-sans">
              JCL &amp; JES2 Batch Processing
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed mb-4">
              Orchestrate multi-step batch job streams, DD parameter mappings, Generation Data Groups (GDGs), return code condition tests, and restart procedures.
            </p>

            <ul className="space-y-2 text-xs font-mono text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-teal-400 shrink-0" />
                <span>6 Batch orchestration deep-dive modules</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-teal-400 shrink-0" />
                <span>Standard utilities: IEFBR14, IEBGENER, IDCAMS</span>
              </li>
            </ul>
          </div>

          <Link
            to="/learn"
            search={{ track: 'jcl', module: 'foundations' }}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-teal-400 hover:text-teal-300 group-hover:translate-x-1 transition-all"
          >
            <span>LAUNCH JCL TRACK</span>
            <ChevronRight size={14} />
          </Link>
        </motion.div>

        {/* Pillar 3: VSAM DASD Datasets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mainframe-chassis p-5 sm:p-7 rounded-2xl border border-slate-800/90 hover:border-emerald-500/50 transition-all flex flex-col justify-between group relative overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 group-hover:scale-105 transition-transform">
                <HardDrive className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                SYS: VSAM.DASD
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-sans">
              VSAM &amp; Enterprise Storage
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed mb-4">
              Understand KSDS, ESDS, RRDS, and LDS dataset structures, cluster definitions via <code className="text-amber-300">IDCAMS</code>, and high-speed key-sequenced records.
            </p>

            <ul className="space-y-2 text-xs font-mono text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-amber-400 shrink-0" />
                <span>Control Interval &amp; Control Area (CI/CA) splits</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-amber-400 shrink-0" />
                <span>Dynamic random-key record lookups in COBOL</span>
              </li>
            </ul>
          </div>

          <Link
            to="/syntax"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-400 hover:text-amber-300 group-hover:translate-x-1 transition-all"
          >
            <span>EXPLORE IN SANDBOX</span>
            <ChevronRight size={14} />
          </Link>
        </motion.div>

        {/* Pillar 4: Web-Native Execution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mainframe-chassis p-5 sm:p-7 rounded-2xl border border-slate-800/90 hover:border-emerald-500/50 transition-all flex flex-col justify-between group relative overflow-hidden"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:scale-105 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                SYS: WASM.RUNTIME
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 font-sans">
              Instant In-Browser Validation
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed mb-4">
              Zero backend latency. Immediate client-side syntax checks, lexical tokenizer verification, and dynamic column alignment markers directly in your browser.
            </p>

            <ul className="space-y-2 text-xs font-mono text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                <span>Intelligent Activity Constraint Engine (ACE)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                <span>Resizable Monaco Editor with custom column guidelines</span>
              </li>
            </ul>
          </div>

          <Link
            to="/learn"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-1 transition-all"
          >
            <span>START LEARNING NOW</span>
            <ChevronRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
