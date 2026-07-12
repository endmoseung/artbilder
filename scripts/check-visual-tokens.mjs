import { readFileSync } from 'node:fs'

const checkedFiles = [
  'src/styles/base.css',
  'src/styles/mobile.css',
  'src/styles/mobile-result.css',
  'src/styles/desktop.css',
  'src/styles/launcher.css',
  'src/components/ui/button.tsx',
]

const rawColorPattern = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|oklch\(/
const cssFontSizePattern = /font-size:\s*(?!var\(|calc\()[^;]*\b\d+(?:\.\d+)?(?:px|rem|em|vw|vh)\b/
const cssFontWeightPattern = /font-weight:\s*(?!var\()[0-9]+(?:\s+[0-9]+)?/
const cssFontShorthandPattern = /font:\s*[^;]*\b\d+(?:\.\d+)?px\b/
const tailwindFontWeightPattern = /font-\[(?!var\()[^\]]+\]/
const tailwindTextSizePattern = /text-\[(?!var\()[^\]]*(?:\d|px|rem|em|vw|vh)[^\]]*\]/

function isAllowedBaseTokenLine(file, line) {
  if (file !== 'src/styles/base.css') return false
  const trimmed = line.trim()
  return (
    trimmed.startsWith('--color-') ||
    trimmed.startsWith('--type-') ||
    trimmed.startsWith('--shadow-') ||
    trimmed === 'font-weight: 400 700;'
  )
}

const findings = []

for (const file of checkedFiles) {
  const lines = readFileSync(file, 'utf8').split('\n')
  lines.forEach((line, index) => {
    if (isAllowedBaseTokenLine(file, line)) return

    if (rawColorPattern.test(line)) {
      findings.push(`${file}:${index + 1} raw color value must be a semantic token`)
    }
    if (cssFontSizePattern.test(line) || cssFontShorthandPattern.test(line) || tailwindTextSizePattern.test(line)) {
      findings.push(`${file}:${index + 1} font size must use typography tokens`)
    }
    if (cssFontWeightPattern.test(line) || tailwindFontWeightPattern.test(line)) {
      findings.push(`${file}:${index + 1} font weight must use typography tokens`)
    }
  })
}

if (findings.length > 0) {
  console.error('Visual token check failed:')
  for (const finding of findings) console.error(`- ${finding}`)
  process.exit(1)
}

console.log(`Visual token check passed for ${checkedFiles.length} files.`)
