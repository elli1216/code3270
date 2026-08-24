export type PhosphorColor = 'green' | 'amber' | 'cyan'

export interface TerminalSnippet {
  title: string
  lang: string
  code: string
}

export const TERMINAL_SNIPPETS: Record<
  'cobol' | 'jcl' | 'vsam' | 'ipl',
  TerminalSnippet
> = {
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
