import { describe, it, expect } from 'vitest';
import { opaqueHex, replaceColor, collectPalette } from '../../src/palette';

describe('paleta de la página', () => {
  it('normaliza colores opacos y descarta los semitransparentes', () => {
    expect(opaqueHex('#ABC')).toBe('#aabbcc');
    expect(opaqueHex('rgb(37, 99, 235)')).toBe('#2563eb');
    expect(opaqueHex('rgba(37, 99, 235, 1)')).toBe('#2563eb');
    expect(opaqueHex('rgba(0, 0, 0, 0.15)')).toBeNull();
    expect(opaqueHex('#2563ebff')).toBe('#2563eb');
  });

  it('sustituye un color en cualquier notación dentro de un valor', () => {
    expect(replaceColor('1px solid rgb(229, 229, 229)', '#e5e5e5', '#ff0000')).toBe('1px solid #ff0000');
    expect(replaceColor('linear-gradient(#e5e5e5, #fff)', '#e5e5e5', '#000000')).toBe('linear-gradient(#000000, #fff)');
    expect(replaceColor('0 1px 2px rgba(0, 0, 0, 0.1)', '#000000', '#ff0000')).toBe('0 1px 2px rgba(0, 0, 0, 0.1)');
  });

  it('recoge dónde se usa cada color, con las variables aparte', () => {
    document.head.innerHTML = `<style>
      :root { --azul: #2563eb; }
      .btn { background: #2563eb; color: #fff; }
      .card { border: 1px solid #e5e5e5; }
      a { color: #2563eb; }
      @media (max-width: 600px) { .btn { color: #2563eb; } }
    </style>`;
    const pal = collectPalette(document);
    const azul = pal.find((c) => c.hex === '#2563eb')!;
    expect(pal[0].hex).toBe('#2563eb');
    expect(azul.vars).toEqual(['--azul']);
    expect(azul.uses.map((u) => `${u.selector}|${u.prop}`)).toEqual([':root|--azul', '.btn|background', 'a|color']);
    expect(pal.find((c) => c.hex === '#e5e5e5')!.uses[0].prop).toMatch(/^border/);
  });
});
