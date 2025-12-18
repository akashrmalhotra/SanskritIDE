export class SanskritInterpreter {
  private variables: Map<string, any> = new Map()
  private output: string[] = []

  execute(code: string): string {
    this.output = []
    this.variables.clear()

    const lines = code.split('\n')
      .map(line => line.trimEnd())
      .filter(line => line.trim().length > 0)

    try {
      this.parseAndExecute(lines)
      return this.output.join('\n')
    } catch (error: any) {
      throw new Error(error.message || 'अज्ञात त्रुटि')
    }
  }

  private parseAndExecute(lines: string[]): void {
    let i = 0
    while (i < lines.length) {
      const line = lines[i].trim()

      if (line.startsWith('प्रारंभः')) {
        // Start of program
      } else if (line.startsWith('समाप्तिः')) {
        break
      } else if (line.includes('लिख(') && line.includes(')')) {
        const content = this.extractPrintContent(line)
        if (content !== '') {
          this.output.push(content)
        }
      } else if (line.includes('=') && !line.startsWith('//')) {
        this.handleAssignment(line)
      }

      i++
    }
  }

  private extractPrintContent(line: string): string {
    const startIdx = line.indexOf('लिख(')
    if (startIdx === -1) return ''
    
    let parenCount = 0
    let contentStart = startIdx + 5
    let contentEnd = contentStart
    
    for (let i = contentStart; i < line.length; i++) {
      if (line[i] === '(') parenCount++
      else if (line[i] === ')') {
        if (parenCount === 0) {
          contentEnd = i
          break
        }
        parenCount--
      }
    }
    
    const content = line.substring(contentStart, contentEnd).trim()
    
    // Simple string literal
    const stringMatch = content.match(/^["'](.+?)["']$/)
    if (stringMatch) {
      return stringMatch[1]
    }
    
    // Simple variable
    if (!content.includes('+') && !content.includes('(')) {
      const value = this.variables.get(content)
      return value !== undefined ? String(value) : content
    }
    
    // Complex expression - evaluate it
    return this.evaluateStringExpression(content)
  }

  private evaluateStringExpression(expr: string): string {
    // First, handle all parentheses
    let processed = expr
    while (processed.includes('(')) {
      const match = processed.match(/\(([^()]+)\)/)
      if (!match) break
      
      const inner = match[1].trim()
      let replacement: string
      
      try {
        replacement = String(this.evaluateExpression(inner))
      } catch {
        const val = this.variables.get(inner)
        replacement = val !== undefined ? String(val) : inner
      }
      
      processed = processed.replace(match[0], replacement)
    }
    
    // Now split by + and evaluate each part
    if (!processed.includes('+')) {
      return this.getValue(processed)
    }
    
    const parts = this.splitExpression(processed)
    return parts.map(part => this.getValue(part.trim())).join('')
  }

  private splitExpression(expr: string): string[] {
    const parts: string[] = []
    let current = ''
    let inString = false
    let quoteChar = ''
    
    for (let i = 0; i < expr.length; i++) {
      const char = expr[i]
      const isQuote = char === '"' || char === "'"
      const isEscaped = i > 0 && expr[i - 1] === '\\'
      
      if (isQuote && !isEscaped) {
        if (!inString) {
          inString = true
          quoteChar = char
        } else if (char === quoteChar) {
          inString = false
          quoteChar = ''
        }
        current += char
      } else if (char === '+' && !inString) {
        if (current.trim()) {
          parts.push(current.trim())
        }
        current = ''
      } else {
        current += char
      }
    }
    
    if (current.trim()) {
      parts.push(current.trim())
    }
    
    return parts.filter(p => p)
  }

  private getValue(expr: string): string {
    const trimmed = expr.trim()
    if (!trimmed) return ''
    
    // String literal
    const strMatch = trimmed.match(/^["'](.+?)["']$/)
    if (strMatch) {
      return strMatch[1]
    }
    
    // Variable
    const varValue = this.variables.get(trimmed)
    if (varValue !== undefined) {
      return String(varValue)
    }
    
    // Number
    if (!isNaN(Number(trimmed)) && /^-?\d+\.?\d*$/.test(trimmed)) {
      return trimmed
    }
    
    // Try arithmetic expression
    try {
      return String(this.evaluateExpression(trimmed))
    } catch {
      return trimmed
    }
  }

  private handleAssignment(line: string): void {
    const equalIdx = line.indexOf('=')
    if (equalIdx === -1) return
    
    const varName = line.substring(0, equalIdx).trim()
    const expression = line.substring(equalIdx + 1).trim()
    
    if (expression.startsWith('"') && expression.endsWith('"')) {
      this.variables.set(varName, expression.slice(1, -1))
    } else if (expression.startsWith("'") && expression.endsWith("'")) {
      this.variables.set(varName, expression.slice(1, -1))
    } else if (!isNaN(Number(expression)) && !expression.includes('+') && !expression.includes('*') && !expression.includes('-') && !expression.includes('/')) {
      this.variables.set(varName, Number(expression))
    } else if (expression.includes('+') || expression.includes('-') || expression.includes('*') || expression.includes('/')) {
      const hasString = /["']/.test(expression)
      if (hasString) {
        this.variables.set(varName, this.evaluateStringExpression(expression))
      } else {
        try {
          this.variables.set(varName, this.evaluateExpression(expression))
        } catch {
          this.variables.set(varName, this.evaluateStringExpression(expression))
        }
      }
    } else {
      const value = this.variables.get(expression)
      if (value !== undefined) {
        this.variables.set(varName, value)
      } else {
        try {
          this.variables.set(varName, this.evaluateExpression(expression))
        } catch {
          this.variables.set(varName, expression)
        }
      }
    }
  }

  private evaluateExpression(expr: string): number {
    let processed = expr.trim()
    
    // Replace variables with their numeric values
    const sortedVars = Array.from(this.variables.entries())
      .sort((a, b) => b[0].length - a[0].length)
    
    const replacements: Array<{start: number, end: number, value: string}> = []
    
    for (const [varName, value] of sortedVars) {
      if (typeof value === 'number') {
        let idx = 0
        while ((idx = processed.indexOf(varName, idx)) !== -1) {
          const before = idx === 0 ? '' : processed[idx - 1]
          const after = idx + varName.length >= processed.length ? '' : processed[idx + varName.length]
          
          const isValidBefore = !before || !/[a-zA-Z0-9\u0900-\u097F]/.test(before)
          const isValidAfter = !after || !/[a-zA-Z0-9\u0900-\u097F]/.test(after)
          
          if (isValidBefore && isValidAfter) {
            replacements.push({
              start: idx,
              end: idx + varName.length,
              value: String(value)
            })
          }
          idx++
        }
      }
    }
    
    replacements.sort((a, b) => b.start - a.start)
    
    for (const rep of replacements) {
      processed = processed.substring(0, rep.start) + rep.value + processed.substring(rep.end)
    }
    
    processed = processed.replace(/\s+/g, '')
    
    try {
      const result = Function(`"use strict"; return (${processed})`)()
      if (typeof result === 'number' && !isNaN(result)) {
        return result
      }
      throw new Error('Invalid result')
    } catch {
      throw new Error(`अवैध अभिव्यक्ति: ${expr}`)
    }
  }
}
