import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'

const ROOT = process.cwd()

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const num = Number.parseInt(clean, 16)
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255]
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA)
  const l2 = relativeLuminance(hexB)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

test('WCAG AA contrast ratios pass for all primary, gold-text, WhatsApp, and Telegram pairs', () => {
  // Light mode
  assert.ok(contrastRatio('#ffffff', '#6d3ed6') >= 4.5, 'Light primary button contrast >= 4.5')
  assert.ok(contrastRatio('#855e0d', '#ffffff') >= 4.5, 'Gold text on white >= 4.5')
  assert.ok(contrastRatio('#855e0d', '#fbf4e3') >= 4.5, 'Gold text on gold-soft >= 4.5')
  assert.ok(contrastRatio('#ffffff', '#146c3a') >= 4.5, 'White on WhatsApp green >= 4.5')
  assert.ok(contrastRatio('#ffffff', '#136696') >= 4.5, 'White on Telegram blue >= 4.5')
  assert.ok(contrastRatio('#065f46', '#d1fae5') >= 4.5, 'Emerald pill on light >= 4.5')

  // Dark mode
  assert.ok(contrastRatio('#120d26', '#a78bfa') >= 4.5, 'Dark primary button contrast >= 4.5')
  assert.ok(contrastRatio('#a78bfa', '#17132a') >= 4.5, 'Dark primary text on background >= 4.5')
  assert.ok(contrastRatio('#a78bfa', '#211c38') >= 4.5, 'Dark primary text on card >= 4.5')
  assert.ok(contrastRatio('#f0cb6e', '#211c38') >= 4.5, 'Dark gold-text on card >= 4.5')
})

test('next.config.mjs does not silence TypeScript errors and sets security headers', () => {
  const config = readFileSync(path.join(ROOT, 'next.config.mjs'), 'utf8')
  assert.equal(config.includes('ignoreBuildErrors'), false)
  assert.ok(config.includes('X-Frame-Options'))
  assert.ok(config.includes("value: 'SAMEORIGIN'"))
  assert.ok(config.includes('Content-Security-Policy'))
  assert.ok(config.includes("frame-src 'self' https://www.openstreetmap.org"))
  assert.ok(config.includes("frame-ancestors 'self'"))
  assert.ok(config.includes('Referrer-Policy'))
  assert.ok(config.includes("'unsafe-eval'"))
})

test('package.json uses dir-technologies-website name and removes unused cn dependency', () => {
  const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
  assert.equal(pkg.name, 'dir-technologies-website')
  assert.equal(pkg.dependencies.cn, undefined)
  assert.ok(pkg.scripts.typecheck)
})

test('site-config does not ship personal Gmail or bare facebook/linkedin placeholders', () => {
  const siteConfig = readFileSync(path.join(ROOT, 'lib', 'site-config.ts'), 'utf8')
  assert.equal(siteConfig.includes('gmail.com'), false)
  assert.equal(siteConfig.includes("'https://facebook.com'"), false)
  assert.equal(siteConfig.includes("'https://linkedin.com'"), false)
})

test('no sub-12px text classes remain in site components', () => {
  const files = [
    'components/site/hero.tsx',
    'components/site/products.tsx',
    'components/site/contact.tsx',
    'components/site/navbar.tsx',
    'components/site/footer.tsx',
  ]
  for (const file of files) {
    const content = readFileSync(path.join(ROOT, file), 'utf8')
    assert.equal(/text-\[(10|11)px\]/.test(content), false, `${file} must not use 10px/11px text`)
  }
})

test('no mailto-only contact submission or invalid #contact?service= hrefs remain', () => {
  const contactSrc = readFileSync(path.join(ROOT, 'components', 'site', 'contact.tsx'), 'utf8')
  const servicesSrc = readFileSync(path.join(ROOT, 'components', 'site', 'services.tsx'), 'utf8')
  assert.ok(contactSrc.includes("fetch('/api/contact'"))
  assert.equal(contactSrc.includes('window.location.href = `mailto:'), false)
  assert.equal(servicesSrc.includes('#contact?service='), false)
})

test('all English and Amharic routes exist symmetrically', () => {
  const routes = [
    'page.tsx',
    'products/mela-erp/page.tsx',
    'pricing/page.tsx',
    'services/page.tsx',
    'services/[slug]/page.tsx',
    'industries/page.tsx',
    'industries/[slug]/page.tsx',
    'customers/page.tsx',
    'resources/page.tsx',
    'resources/[slug]/page.tsx',
    'about/page.tsx',
    'support/page.tsx',
    'contact/page.tsx',
    'privacy/page.tsx',
    'terms/page.tsx',
    'not-found.tsx',
  ]
  for (const r of routes) {
    assert.ok(readFileSync(path.join(ROOT, 'app', '(en)', r), 'utf8').length > 0, `Missing EN route: ${r}`)
    assert.ok(readFileSync(path.join(ROOT, 'app', 'am', r), 'utf8').length > 0, `Missing AM route: ${r}`)
  }
})
