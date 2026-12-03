/**
 * Paleta de la página: los colores escritos en las hojas de estilo del prototipo y dónde se usa cada uno,
 * para cambiar un color en todas sus reglas de una vez.
 */

import { rgbToHex } from './styleprops';

export interface ColorUse {
  /** Selector de la regla; para una variable, el de la regla que la define (normalmente `:root`). */
  selector: string;
  prop: string;
  /** Valor completo de la declaración, p. ej. "1px solid rgb(229, 229, 229)". */
  value: string;
}

export interface PaletteColor {
  hex: string;
  uses: ColorUse[];
  /** Variables (--azul) que valen este color. */
  vars: string[];
}

const COLOR_RE = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi;

/** Un color escrito como #abc, #aabbcc o rgb()/rgba() opaco, en #aabbcc. Los semitransparentes no cuentan. */
export function opaqueHex(color: string): string | null {
  const c = color.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(c)) return '#' + c.slice(1).split('').map((x) => x + x).join('');
  if (/^#[0-9a-f]{6}$/.test(c)) return c;
  if (/^#[0-9a-f]{8}$/.test(c)) return c.endsWith('ff') ? c.slice(0, 7) : null;
  const m = c.match(/^rgba?\(([^)]*)\)$/);
  if (!m) return null;
  const parts = m[1].split(/[\s,/]+/).filter(Boolean);
  if (parts.length > 3 && parseFloat(parts[3]) < 1) return null;
  return rgbToHex(`rgb(${parts.slice(0, 3).join(', ')})`);
}

/** Sustituye en un valor CSS cada aparición del color `from` (en cualquier notación opaca) por `to`. */
export function replaceColor(value: string, from: string, to: string): string {
  return value.replace(COLOR_RE, (m) => (opaqueHex(m) === from ? to : m));
}

/**
 * Declaraciones de una regla tal como las escribe el navegador, con los atajos agrupados
 * («border: 1px solid …» en vez de sus doce propiedades), para que el CSS copiado quede corto.
 */
function declarations(cssText: string): [string, string][] {
  const out: [string, string][] = [];
  for (const decl of cssText.split(/;(?![^(]*\))/)) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const value = decl.slice(i + 1).replace(/!important/i, '').trim();
    if (prop && value) out.push([prop, value]);
  }
  return out;
}

/** Colores de las reglas de nivel superior (fuera de @media) de las hojas legibles, de más a menos usados. */
export function collectPalette(doc: Document): PaletteColor[] {
  const byHex = new Map<string, PaletteColor>();
  const entry = (hex: string) => {
    if (!byHex.has(hex)) byHex.set(hex, { hex, uses: [], vars: [] });
    return byHex.get(hex)!;
  };
  for (const sheet of Array.from(doc.styleSheets)) {
    if ((sheet.ownerNode as Element | null)?.id?.startsWith('css-workout')) continue;
    let rules: CSSRuleList;
    try { rules = sheet.cssRules; } catch { continue; /* hoja de otro dominio */ }
    for (const r of Array.from(rules)) {
      const rule = r as CSSStyleRule;
      if (!rule.selectorText || !rule.style) continue;
      for (const [prop, value] of declarations(rule.style.cssText)) {
        const found = new Set(Array.from(value.matchAll(COLOR_RE), (m) => opaqueHex(m[0])).filter(Boolean) as string[]);
        for (const hex of found) {
          const e = entry(hex);
          if (prop.startsWith('--')) e.vars.push(prop);
          e.uses.push({ selector: rule.selectorText, prop, value });
        }
      }
    }
  }
  return Array.from(byHex.values()).sort((a, b) => b.uses.length - a.uses.length);
}

/**
 * El color que ocupa ahora el lugar de `hex`: compara el valor original de la declaración con el actual
 * y toma el color que está en la misma posición.
 */
export function currentColor(original: string, current: string, hex: string): string {
  const before = Array.from(original.matchAll(COLOR_RE), (m) => m[0]);
  const after = Array.from(current.matchAll(COLOR_RE), (m) => m[0]);
  const i = before.findIndex((c) => opaqueHex(c) === hex);
  return (i >= 0 && after[i] && opaqueHex(after[i])) || hex;
}
