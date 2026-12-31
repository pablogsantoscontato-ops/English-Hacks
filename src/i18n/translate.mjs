/**
 * Turns a page built with Portuguese content into a Portuguese page: menus, buttons, headings and attributes
 * come from the dictionary in pt.mjs. Anything inside lang="en" is an example and is left alone.
 */
import { esc, smart } from '../lib/markdown.mjs';
import { pt, patterns } from './pt.mjs';

const decode = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
/** Quotes, spaces and numbers don't have to match: "42 lessons" is looked up as "# lessons". */
export const keyOf = (s) => decode(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/\s+/g, ' ').trim().replace(/\d+(?:[.,]\d+)?/g, '#');
const table = new Map(Object.entries(pt).map(([k, v]) => [keyOf(k), v]));
const VOID = new Set(['meta', 'link', 'input', 'br', 'wbr', 'img', 'circle', 'path', 'line', 'rect', 'polyline', 'polygon', 'ellipse', 'base']);
const ATTRS = /(\s(?:aria-label|placeholder|title|data-label)=")([^"]*)(")/g;

/** The Portuguese for one piece of plain text, or undefined. */
export function lookup(text) {
  const found = table.get(keyOf(text));
  if (found !== undefined) {
    const numbers = decode(text).match(/\d+(?:[.,]\d+)?/g) || [];
    return smart(found.replace(/#/g, () => numbers.shift() ?? '#'));
  }
  // Lists of labels, such as "Beginner, 4 min"
  const list = decode(text).split(', ');
  if (list.length > 1 && list.every((x) => table.has(keyOf(x)))) return list.map(lookup).join(', ');
  for (const [re, to] of patterns) {
    const hit = decode(text).trim().match(re);
    if (hit) return smart(to.replace(/\$(\d)/g, (_, n) => lookup(hit[n]) ?? hit[n]));
  }
  return undefined;
}

function walk(html, onText, onTag, marks = false) {
  const stack = [];
  return html.split(/(<!doctype[^>]*>|<\/?[a-zA-Z][^>]*>)/i).map((piece) => {
    const top = stack.at(-1);
    if (/^<!/.test(piece)) return piece;
    const close = piece.match(/^<\/([a-zA-Z0-9]+)/);
    if (close) { while (stack.length && stack.pop().name !== close[1]) { /* unclosed child */ } return piece; }
    const open = piece.match(/^<([a-zA-Z0-9]+)/);
    if (!open) return top?.skip || !/\p{L}/u.test(piece) ? piece : onText(piece, top);
    const skip = Boolean(top?.skip) || /\slang="en"/.test(piece) && open[1] !== 'html' || ['script', 'style'].includes(open[1]) || (marks && /^(em|b)$/.test(open[1]));
    if (!VOID.has(open[1]) && !piece.endsWith('/>')) stack.push({ name: open[1], skip, tag: piece });
    return onTag(piece, open[1], skip);
  }).join('');
}

/** `*Turn it off* ou *turn off it*?` in a title: the starred parts are English. */
const starred = (s) => s.replace(/\*([^*]+)\*/g, '<span lang="en">$1</span>');

export function translatePage(html, english) {
  const known = new Set();
  walk(english, (t) => (known.add(keyOf(t)), t), (t) => { for (const [, , v] of t.matchAll(ATTRS)) known.add(keyOf(v)); return t; });
  const misses = new Set();
  const swap = (text) => {
    const found = lookup(text);
    if (found !== undefined) return esc(found);
    if (known.has(keyOf(text)) && /\p{L}{2}/u.test(text)) misses.add(keyOf(text));
    return text;
  };
  // Headings built from separate syllables are replaced whole.
  const whole = html.replace(/(<h1 class="stress[^>]*aria-label="([^"]*)"[^>]*>)[\s\S]*?<\/h1>/g, (all, open, label) => `<h1 class="stress">${esc(lookup(label) ?? label)}</h1>`);
  const out = walk(whole, (text, parent) => {
    const [, before, core, after] = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const tag = parent?.name;
    // Already Portuguese, or the name of someone in a dialogue
    if (/lang="pt-BR"|data-label="Português"|class="who"/.test(parent?.tag) && lookup(core) === undefined) return text;
    // A table cell or a bold term that is the same on both pages is an English example.
    if ((/^(td|th|strong)$/.test(tag) || /class="cell"/.test(parent?.tag)) && lookup(core) === undefined && known.has(keyOf(core))) return `${before}<span lang="en">${core}</span>${after}`;
    if (tag === 'title') return swap(core).replace(/\*/g, '');
    return before + starred(swap(core)) + after;
  }, (tag, name, skip) => {
    // In running text, emphasis marks English on every page of this site.
    if (/^(em|b)$/.test(name) && !/lang=/.test(tag)) return tag.replace(/>$/, ' lang="en">');
    if (skip) return tag;
    let next = tag.replace(ATTRS, (all, a, v, b) => a + (/data-label/.test(a) || /table-wrap/.test(tag) ? lookup(v) ?? v : swap(v)).replace(/\*/g, '') + b);
    if (name === 'meta' && /(name="description"|property="og:(title|description)")/.test(tag)) next = next.replace(/(content=")([^"]*)/, (_, a, v) => a + swap(v).replace(/\*/g, ''));
    return next;
  }, true);
  return { html: out, misses: [...misses] };
}

export function translateData(value) {
  if (typeof value === 'string') return (lookup(value) ?? value).replace(/\*/g, '');
  if (Array.isArray(value)) return value.map(translateData);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, /^(@|url$|timeRequired|citation|author)/.test(k) ? v : translateData(v)]));
  return value;
}
