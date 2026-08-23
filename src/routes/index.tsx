import { useState, useEffect } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import { 
  Terminal, 
  Server, 
  Code, 
  ChevronRight, 
  CheckCircle2, 
  MonitorPlay, 
  Cpu, 
  Database, 
  Layers, 
  Activity, 
  Zap, 
  Copy, 
  Check, 
  ShieldCheck, 
  BookOpen
} from 'lucide-react'
import { useThemeStore } from '../store/themeStore'
import { HistorySection } from '../components/home/HistorySection'

export const Route = createFileRoute('/')({ component: LandingPage })

type PhosphorColor = 'green' | 'amber' | 'cyan'

const TERMINAL_SNIPPETS = {
  ipl: {
    title: 'SYS1.IPL (Boot Sequence)',
    lang: 'LOG',
    code: `IEA247I INITIAL SYSTEM LOAD COMPLETE. SYSTEM ID: SYSPLEX1
$HASP373 CODE3270 STARTED - INIT 01 - CLASS A - SYS Z16
IEF403I CODE3270 - STARTED - TIME=16.14.19
IKJ56700A ENTER USERID - HERC01
RACF SECURITY STATUS: LEVEL 4 - ENCRYPTION CPACF ACTIVE
IEA989I SLIP TRAP ID=X133 MATCHED. NO ACTION REQUIRED.
$HASP000 JES2 SPOOL VOLUME INITIALIZED: 2,400 CYLINDERS OK
*** ALL SUBSYSTEMS ONLINE: COBOL 6.4 | JCL JES2 | VSAM KSDS ***
*** READY FOR MAINFRAME SESSION COMMANDS ***`,
  },
  cobol: {
    title: 'BANKPAY.CBL (Enterprise COBOL)',
    lang: 'COBOL',
    code: `----+--*A---B------------------------------------------------------------
       IDENTIFICATION DIVISION.
       PROGRAM-ID.    BANKPAY.
       AUTHOR.        MAINFRAME-SYS.
      *----------------------------------------------------------------*
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  WS-ACCOUNT-RECORD.
           05  WS-CUST-ID        PIC X(08)       VALUE 'AC-99402'.
           05  WS-ACC-BALANCE    PIC S9(7)V99    COMP-3 VALUE +125400.50.
           05  WS-DEPOSIT-AMT    PIC S9(5)V99    COMP-3 VALUE +00520.00.
           05  WS-FORMATTED-BAL  PIC $*,***,**9.99.
      *----------------------------------------------------------------*
       PROCEDURE DIVISION.
       000-PROCESS-LEDGER.
           ADD WS-DEPOSIT-AMT TO WS-ACC-BALANCE.
           MOVE WS-ACC-BALANCE TO WS-FORMATTED-BAL.
           DISPLAY 'TRANSACTION SUCCESS: ID ' WS-CUST-ID.
           DISPLAY 'UPDATED COMP-3 BALANCE: ' WS-FORMATTED-BAL.
           STOP RUN.`,
  },
  jcl: {
    title: 'NIGHTLY.JCL (Batch Orchestration)',
    lang: 'JCL',
    code: `//NIGHTPAY JOB (ACCT101),'PAYROLL RUN',
//             CLASS=A,MSGCLASS=X,NOTIFY=&SYSUID
//*----------------------------------------------------------------*
//* STEP 1: PURGE PREVIOUS WORK DATASET VIA DUMMY UTILITY          *
//*----------------------------------------------------------------*
//STEP01   EXEC PGM=IEFBR14
//WORKFILE DD  DSN=PROD.PAYROLL.TEMP,
//             DISP=(MOD,DELETE,DELETE),SPACE=(TRK,0)
//*----------------------------------------------------------------*
//* STEP 2: EXECUTE COBOL SETTLEMENT PROGRAM                       *
//*----------------------------------------------------------------*
//STEP02   EXEC PGM=BANKPAY
//SYSIN    DD  DSN=PROD.ACCOUNT.MASTER,DISP=SHR
//SYSPRINT DD  SYSOUT=*
//SYSUDUMP DD  SYSOUT=*
//IFOK     IF (STEP02.RC = 0) THEN
//STEP03     EXEC PGM=IEBGENER
//SYSUT1     DD  DSN=PROD.PAYROLL.REPORT(0),DISP=SHR
//SYSUT2     DD  DSN=PROD.PAYROLL.REPORT(+1),DISP=(NEW,CATLG,DELETE)
//ENDIF    ENDIF`,
  },
  vsam: {
    title: 'KSDS.VSAM (Direct Indexed Storage)',
    lang: 'VSAM',
    code: `//DEFVSAM  JOB (ACCT500),'VSAM DEFINE',CLASS=A,MSGCLASS=X
//STEP1    EXEC PGM=IDCAMS
//SYSPRINT DD  SYSOUT=*
//SYSIN    DD  *
  DEFINE CLUSTER ( -
         NAME(PROD.CUSTOMER.KSDS) -
         INDEXED -
         KEYS(8 0) -
         RECORDSIZE(120 120) -
         FREESPACE(15 10) -
         SHAREOPTIONS(2 3) -
         CONTROLINTERVALSIZE(4096) ) -
         DATA (NAME(PROD.CUSTOMER.KSDS.DATA)) -
         INDEX (NAME(PROD.CUSTOMER.KSDS.INDEX))
/*
//* VSAM KSDS ZERO-LATENCY RANDOM KEY RETRIEVAL READY`,
  },
}

function LandingPage() {
  const isRetroMode = useThemeStore((s) => s.isRetroMode)
  const toggleRetroMode = useThemeStore((s) => s.toggleRetroMode)

  const [activeSnippetKey, setActiveSnippetKey] = useState<keyof typeof TERMINAL_SNIPPETS>('cobol')
  const [phosphor, setPhosphor] = useState<PhosphorColor>('green')
  const [copied, setCopied] = useState(false)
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

  const handleCopyCode = () => {
    navigator.clipboard.writeText(TERMINAL_SNIPPETS[activeSnippetKey].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const phosphorTextColor = 
    phosphor === 'green' ? 'text-emerald-400' : 
    phosphor === 'amber' ? 'text-amber-400' : 'text-cyan-400'

  const phosphorGlowClass =
    phosphor === 'green' ? 'mainframe-glow-green' :
    phosphor === 'amber' ? 'mainframe-glow-amber' : 'mainframe-glow-cyan'

  const phosphorBorderColor =
    phosphor === 'green' ? 'border-emerald-500/40' :
    phosphor === 'amber' ? 'border-amber-500/40' : 'border-cyan-500/40'

  const phosphorBgTint =
    phosphor === 'green' ? 'bg-emerald-500/10' :
    phosphor === 'amber' ? 'bg-amber-500/10' : 'bg-cyan-500/10'

  return (
    <div className="min-h-screen bg-[#060a0d] text-slate-200 selection:bg-emerald-500/30 relative flex flex-col font-sans overflow-x-hidden">
      
      {/* 1. Mainframe Chassis Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Subtle radial glows */}
        <div className="absolute top-[-10%] left-[20%] w-[60%] h-[40%] bg-emerald-950/20 rounded-full blur-[160px] mix-blend-screen" />
        <div className="absolute top-[40%] right-[-10%] w-[50%] h-[40%] bg-teal-950/15 rounded-full blur-[160px] mix-blend-screen" />
        
        {/* Mainframe Matrix Grid */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" 
        />
        {/* Punch card column registration marks */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      </div>

      {/* 2. Top Sysplex Telemetry Ribbon */}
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

      {/* 3. Mainframe Navigation Bar */}
      <header className="sticky top-0 inset-x-0 z-40 w-full border-b border-slate-800/80 bg-[#070c10]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center gap-2.5 text-emerald-400 font-mono font-bold text-lg sm:text-xl tracking-tight group shrink-0">
            <div className="bg-emerald-950/60 p-1.5 rounded-md border border-emerald-500/30 group-hover:border-emerald-400 group-hover:bg-emerald-900/40 transition-all shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <Terminal size={18} className="text-emerald-400 sm:w-5 sm:h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-100 font-black tracking-wider group-hover:text-emerald-300 transition-colors">CODE3270</span>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1 py-0.2 rounded font-mono">z/OS</span>
              </div>
              <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase -mt-0.5">Enterprise Core</span>
            </div>
          </Link>

          {/* Center Navigation Shortcuts */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-slate-400">
            <Link to="/learn" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              <span className="text-emerald-500/60">//</span>CURRICULUM
            </Link>
            <Link to="/syntax" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              <span className="text-emerald-500/60">//</span>SANDBOX
            </Link>
            <Link to="/setup" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              <span className="text-emerald-500/60">//</span>LOCAL.GNUCOBOL
            </Link>
            <a href="#architecture" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              <span className="text-emerald-500/60">//</span>SUBSYSTEMS
            </a>
          </nav>

          {/* Controls & CTA */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleRetroMode}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-all border ${isRetroMode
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
              <ChevronRight size={14} className="stroke-[3]" />
            </Link>
          </div>
        </div>
      </header>

      {/* 4. Main Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-24 flex flex-col items-center flex-1 w-full">
        
        {/* System Header Banner */}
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
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${phosphor === 'green' ? 'from-emerald-400 via-teal-300 to-emerald-200' : phosphor === 'amber' ? 'from-amber-400 via-yellow-300 to-amber-200' : 'from-cyan-400 via-blue-300 to-cyan-200'}`}>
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

        {/* 5. Live Interactive 3270 Terminal Screen Showcase */}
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
                  className="px-2.5 py-1 text-[11px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded border border-slate-700/60 flex items-center gap-1.5 transition-colors"
                  title="Copy code snippet"
                >
                  {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>

            {/* 3270 CRT Screen Area */}
            <div className="mainframe-crt border border-slate-800/80 rounded-b-lg p-4 sm:p-6 overflow-x-auto min-h-[260px] sm:min-h-[320px] font-mono text-xs sm:text-[13px] leading-relaxed relative">
              
              {/* Column Marker Bar (Top of 3270 terminal) */}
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

              {/* Fast test in sandbox CTA button on the bottom right */}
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

        {/* 6. Mainframe Telemetry Matrix (Vital Statistics) */}
        <div className="w-full mb-16 sm:mb-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full font-mono">
            {[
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
            ].map((item, idx) => (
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

        {/* 7. Subsystem Architecture Grid (4 Core Pillars) */}
        <section id="architecture" className="w-full mb-16 sm:mb-24">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-900 border border-slate-800 text-emerald-400 mb-3 font-mono text-xs">
              <Layers size={13} />
              <span>SUBSYSTEM DIRECTORY // IBM z/OS ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
              Mission-Critical Infrastructure
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-light">
              Mainframes are not legacy—they are continuous high-throughput evolution. Experience the exact engineering principles that power global systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 w-full">
            {/* Subsystem 1: COBOL */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="mainframe-chassis p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 text-emerald-400 shadow-md">
                  <Code size={22} />
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  SUBSYS: CBL64
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-100 font-sans">
                Enterprise COBOL Engine
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                Engineered for absolute mathematical precision. Using packed decimal (<code className="text-emerald-300">COMP-3</code>), COBOL eliminates floating-point rounding errors that plague modern languages.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Fixed-Column Margins (Area A Col 8, Area B Col 12)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Exact memory allocation via Picture (<code className="text-emerald-300">PIC</code>) clauses</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>String operations with <code className="text-emerald-300">INSPECT</code>, <code className="text-emerald-300">STRING</code>, and <code className="text-emerald-300">UNSTRING</code></span>
                </li>
              </ul>
            </motion.div>

            {/* Subsystem 2: JCL */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mainframe-chassis p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 text-emerald-400 shadow-md">
                  <Cpu size={22} />
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  SUBSYS: JES2
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-100 font-sans">
                Job Control Language (JCL)
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                The master pipeline orchestrator for IBM z/OS. Coordinates multi-step batch executions, controls dataset allocations, and manages disaster recovery.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>The Holy Trinity: <code className="text-emerald-300">//JOB</code>, <code className="text-emerald-300">//EXEC</code>, <code className="text-emerald-300">//DD</code> statements</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Automated versioning with Generation Data Groups (<code className="text-emerald-300">GDG</code>)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Return Code (<code className="text-emerald-300">RC 0/4/8/12</code>) conditional routing</span>
                </li>
              </ul>
            </motion.div>

            {/* Subsystem 3: VSAM & Storage */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="mainframe-chassis p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 text-emerald-400 shadow-md">
                  <Database size={22} />
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  STORAGE: VSAM/DASD
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-100 font-sans">
                VSAM Direct Access Storage (DASD)
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                High-speed key-sequenced storage (KSDS) allowing random, sequential, and dynamic records access with zero indexing lag.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Primary & Alternate Record Key indexing with duplicate support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span><code className="text-emerald-300">IDCAMS</code> Access Method Services catalog definitions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>High-speed pointer positioning using <code className="text-emerald-300">START KEY</code></span>
                </li>
              </ul>
            </motion.div>

            {/* Subsystem 4: Modern Web Platform */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mainframe-chassis p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-800 text-emerald-400 shadow-md">
                  <Server size={22} />
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  RUNTIME: CLIENT-SIDE
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-slate-100 font-sans">
                Zero-Friction Web Emulator
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                Write code immediately in your browser without configuring terminal emulators, TN3270 servers, or complex cloud instances.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300 font-mono">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Instant local syntax linting & column error markers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Intelligent Activity Constraint Engine (ACE)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>Resizable Monaco Editor with custom column guidelines</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

        {/* 8. Setup Guide Bridge Banner */}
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
              Want to run COBOL natively on your Windows workstation? Learn how to configure your System Environment Variables, compile using <code className="text-emerald-300">cobc -x -free</code>, and debug in VS Code.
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
              <ChevronRight size={16} className="stroke-[3]" />
            </Link>
          </div>
        </motion.div>

        {/* 9. Dynamic Mainframe Evolution History Section */}
        <HistorySection />

      </main>

      {/* 10. Authentic Mainframe System Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-[#04070a] relative z-20 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs gap-4 text-center md:text-left">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 font-bold">
              <span className="text-emerald-400">&gt;</span>
              <span>CODE3270 SYSTEM RESIDENCE // SYS1.NUCLEUS</span>
            </div>
            <p className="text-[11px] text-slate-600">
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
    </div>
  )
}
