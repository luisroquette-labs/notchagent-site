import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
const home = read('../public/pt-br.html')
const privacy = read('../public/privacy/index.html')
const support = read('../public/support/index.html')
const englishHome = read('../public/index.html')
const englishPrivacy = read('../public/en/privacy.html')
const englishSupport = read('../public/en/support.html')

describe('páginas exigidas pela Mac App Store', () => {
  it('publica links visíveis no rodapé', () => {
    expect(home).toContain('href="/privacy"')
    expect(home).toContain('href="/support"')
  })

  it('oferece suporte e privacidade em inglês na home internacional', () => {
    expect(englishHome).toContain('<html lang="en">')
    expect(englishHome).toContain('href="/en/privacy"')
    expect(englishHome).toContain('href="/en/support"')
    expect(englishHome).toContain('href="/pt-br" lang="pt-BR"')
    expect(englishPrivacy).toContain('https://notchagent.app/en/privacy')
    expect(englishSupport).toContain('https://notchagent.app/en/support')
    expect(privacy).toContain('href="/en/privacy"')
    expect(support).toContain('href="/en/support"')
  })

  it('explica processamento, terceiros, exclusão e contato', () => {
    expect(privacy).toMatch(/Dados processados no Mac/)
    expect(privacy).toMatch(/Serviços de terceiros/)
    expect(privacy).toMatch(/Retenção e exclusão/)
    expect(privacy).toContain('lfrprojects.ai@gmail.com')
    expect(privacy).toContain('settings.json')
    expect(privacy).toContain('Revogar o acesso impede a leitura')
  })

  it('oferece contato humano identificável', () => {
    expect(support).toContain('Luis Fernando Roquette')
    expect(support).toContain('mailto:lfrprojects.ai@gmail.com')
  })
})
