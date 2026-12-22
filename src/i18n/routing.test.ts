import { describe, it, expect } from 'vitest';
import { swapLangPath, langFromPath } from './routing';

describe('swapLangPath', () => {
  it('home: pt → en', () => {
    expect(swapLangPath('/', '', 'en')).toBe('/en');
  });
  it('home: en → pt', () => {
    expect(swapLangPath('/en', '', 'pt')).toBe('/');
  });
  it('mantém hash', () => {
    expect(swapLangPath('/', '#cases', 'en')).toBe('/en#cases');
  });
  it('arquitetura: pt → en mapeia para /en/architecture', () => {
    expect(swapLangPath('/arquitetura', '', 'en')).toBe('/en/architecture');
  });
  it('arquitetura: en → pt mapeia para /arquitetura', () => {
    expect(swapLangPath('/en/architecture', '', 'pt')).toBe('/arquitetura');
  });

  it('nunca devolve URL protocol-relative com várias barras (open redirect)', () => {
    for (const target of ['pt', 'en'] as const) {
      for (const path of [
        '/en//evil.com',
        '/en///evil.com',
        '//evil.com',
        '///evil.com/x',
        '/en/\\evil.com',
        '/\\evil.com',
        '/en\\/evil.com',
        '/en/\\/evil.com',
      ]) {
        const out = swapLangPath(path, '', target);
        expect(out, `${path} -> ${target}`).toMatch(/^\/(?![/\\])/);
        expect(out).not.toContain('\\');
        expect(out).not.toContain('//');
      }
    }
  });
  it('normaliza /en//evil.com para caminho interno', () => {
    expect(swapLangPath('/en//evil.com', '', 'pt')).toBe('/evil.com');
    expect(swapLangPath('/en//evil.com', '', 'en')).toBe('/en/evil.com');
  });
  it('só remove o prefixo /en como segmento inteiro', () => {
    expect(swapLangPath('/english', '', 'en')).toBe('/en/english');
  });
});

describe('langFromPath', () => {
  it('detecta /en/architecture como en', () => {
    expect(langFromPath('/en/architecture')).toBe('en');
  });
  it('detecta /arquitetura como pt', () => {
    expect(langFromPath('/arquitetura')).toBe('pt');
  });
});
