import { lintCOBOL } from './cobolLinter'
import { lintJCL } from './jclLinter'
import type { ValidationResult, Diagnostic } from './schemas'

/**
 * Lint COBOL or JCL code and return diagnostics.
 */
export function lintSourceCode(
  lang: 'cobol' | 'jcl' | string,
  code: string,
): Diagnostic[] {
  if (lang === 'jcl') {
    return lintJCL(code)
  }
  return lintCOBOL(code)
}

/**
 * Format a standard validation result with diagnostics and realistic mainframe return codes.
 */
export function buildExecutionResult(
  lang: 'cobol' | 'jcl' | string,
  diagnostics: Diagnostic[],
): ValidationResult {
  const success = diagnostics.length === 0

  let output: string | undefined
  if (success) {
    output =
      lang === 'jcl'
        ? 'JOB SUBMITTED SUCCESSFULLY.\nRC = 0000\nIEF404I IEBGENER - ENDED - TIME=14.22.34'
        : 'COMPILATION SUCCESSFUL. 0 WARNINGS, 0 ERRORS.'
  }

  return {
    success,
    diagnostics,
    output,
  }
}
