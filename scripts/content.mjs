import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

export const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function safeUrl(value, { external = false } = {}) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('A nonempty URL is required');
  if (/^https:\/\//i.test(value)) { new URL(value); return value; }
  if (!external && /^(mailto:[^\s]+|(?:assets\/)[\w./-]+)$/.test(value) && !value.includes('..')) return value;
  throw new Error(`Unsupported URL: ${value}. Use an https:// URL${external ? '' : ' or assets/ path'}.`);
}
export function markdown(source) {
  return sanitizeHtml(marked.parse(source, { gfm: true, breaks: false }), {
    allowedTags: ['p','br','h2','h3','h4','ul','ol','li','strong','em','del','blockquote','pre','code','a','img','hr','table','thead','tbody','tr','th','td'],
    allowedAttributes: { a:['href','title','target','rel'], img:['src','alt','title','loading'], code:['class'] },
    allowedSchemes: ['https','mailto'], allowProtocolRelative: false,
    transformTags: {
      h1: 'h2',
      a: (tag, attrs) => ({ tagName: tag, attribs: { ...attrs, ...(/^https:\/\//.test(attrs.href || '') ? {target:'_blank',rel:'noopener noreferrer'} : {}) } }),
      img: (tag, attrs) => ({tagName:tag,attribs:{...attrs,loading:'lazy'}})
    }
  });
}
const required = (data, key, file) => {
  if (typeof data[key] !== 'string' || !data[key].trim()) throw new Error(`${file}: ${key} must be nonempty text`);
};
export function parseContent(source, file, kind, today = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata'}).format(new Date())) {
  if (!/^---\r?\n/.test(source)) throw new Error(`${file}: start with YAML between --- lines`);
  const { data, content } = matter(source);
  required(data, 'title', file);
  const slug = path.basename(file, '.md');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`${file}: use lowercase words separated by hyphens in the filename`);
  if ('draft' in data && typeof data.draft !== 'boolean') throw new Error(`${file}: draft must be true or false`);
  if ('order' in data && (!Number.isFinite(data.order) || typeof data.order !== 'number')) throw new Error(`${file}: order must be a number`);
  for (const key of ['summary','subtitle','category','role','period','author','validation','issuer','symbol','empty','location']) {
    if (key in data && typeof data[key] !== 'string') throw new Error(`${file}: ${key} must be text`);
  }
  if ('technologies' in data && (!Array.isArray(data.technologies) || data.technologies.some(v => typeof v !== 'string'))) throw new Error(`${file}: technologies must be a list of text`);
  for (const key of ['github','live','url','verification','cover']) if (data[key]) safeUrl(data[key],{external:key !== 'cover'});
  for (const key of ['date','issued','expires']) if (key in data) {
    const date = data[key] instanceof Date ? data[key].toISOString().slice(0,10) : data[key];
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date) throw new Error(`${file}: ${key} must be a valid YYYY-MM-DD date`);
    data[key] = date;
  }
  if (kind === 'posts') required(data, 'date', file);
  if (kind === 'projects') required(data, 'github', file);
  if (kind === 'certifications') { required(data, 'verification', file); required(data, 'issuer', file); }
  if (kind === 'videos') required(data, 'url', file);
  return { ...data, slug, source:content, html:markdown(content), visible:!data.draft && !(kind === 'posts' && data.date > today) };
}
export async function collection(root, kind, today) {
  const folder = path.join(root, kind);
  let files;
  try { files = await fs.readdir(folder); } catch(e) { if (e.code === 'ENOENT') return []; throw e; }
  const result = [];
  for (const file of files.filter(f => f.endsWith('.md')).sort()) {
    const item = parseContent(await fs.readFile(path.join(folder,file),'utf8'),file,kind,today);
    if (item.visible) result.push(item);
  }
  return result.sort((a,b) => kind === 'posts' ? b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug) : (a.order ?? 999)-(b.order ?? 999) || a.slug.localeCompare(b.slug));
}
export const formatDate = date => date ? new Intl.DateTimeFormat('en-IN',{dateStyle:'long',timeZone:'UTC'}).format(new Date(date)) : '';
