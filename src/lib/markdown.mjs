/** A deliberately small Markdown subset, plus the lesson-specific blocks used in content/lessons. */
export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Straight quotes in the source become typographic quotes on the page. */
export const smart = (s) =>
  String(s)
    .replace(/(^|[\s([{*“])"/g, '$1“').replace(/"/g, '”')
    .replace(/(^|[\s([{*“])'(?=\w)/g, '$1‘').replace(/'/g, '’')
    .replace(/\.\.\./g, '…');

export const inline = (s) =>
  esc(smart(s))
    .replace(/&quot;/g, '"')
    .replace(/`([^`]+)`/g, '<b class="term">$1</b>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

export const plain = (s) => smart(s).replace(/\[([^\]]+)\]\(https:[^)]+\)/g, '$1').replace(/[`*]/g, '');

export const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const cells = (line) => line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

function table(lines) {
  const [head, ...rows] = lines.map(cells);
  const th = head.map((c) => `<th scope="col">${inline(c) || '<span class="sr-only">Category</span>'}</th>`).join('');
  const body = rows
    .map((r) => `<tr>${r.map((c, i) => `<td data-label="${esc(plain(head[i] || ''))}">${/[*`]/.test(c) ? `<span class="cell">${inline(c)}</span>` : inline(c)}</td>`).join('')}</tr>`)
    .join('');
  // Small tables fit a phone as they are. Bigger ones turn into stacked records there.
  const small = head.length <= 3 && [head, ...rows].flat().map(plain).every((c) => c.length <= 24 && c.split(' ').every((w) => w.length <= 13));
  return `<div class="table-wrap${small ? ' table-small' : ''}" tabindex="0" role="region" aria-label="${esc(plain(head.filter(Boolean).join(', ')))}"><table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`;
}

export function blocks(src) {
  const out = [];
  const lines = src.trim().split('\n');
  const take = (re) => {
    const got = [];
    while (lines.length && re.test(lines[0])) got.push(lines.shift());
    return got;
  };
  while (lines.length) {
    const line = lines[0];
    if (!line.trim()) lines.shift();
    else if (line.startsWith('### ')) out.push(`<h3>${inline(lines.shift().slice(4))}</h3>`);
    else if (line.startsWith('|')) out.push(table(take(/^\|/)));
    else if (/^- /.test(line)) out.push(`<ul>${take(/^- /).map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`);
    else if (/^\d+\. /.test(line)) out.push(`<ol>${take(/^\d+\. /).map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`);
    else out.push(`<p>${inline(take(/^(?!### |\||- |\d+\. |\s*$)/).join(' '))}</p>`);
  }
  return out.join('\n');
}
