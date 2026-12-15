// Four HUB diagrams in the deck's palette (diagram-design rules: 4px grid, orthogonal connectors, <=2 accents).
// Writes <slug>.svg (for the deck PNG) and <slug>.html (shareable page). Run: node diagrams/make-diagrams.mjs
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = dirname(fileURLToPath(import.meta.url));
const C = { paper: '#0E1626', paper2: '#121C30', ink: '#E6EDF7', muted: '#93A1BA', soft: '#7C8AA5', rule: '#2A3A5C',
  accent: '#22D3EE', tint: 'rgba(34,211,238,0.10)', link: '#A78BFA', linkTint: 'rgba(167,139,250,0.08)' };
const SANS = "'Segoe UI', system-ui, sans-serif", MONO = "Consolas, 'Cascadia Mono', monospace";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.fill ?? C.ink}" font-size="${o.size ?? 12}" font-family="${o.mono ? MONO : SANS}"${o.weight ? ` font-weight="${o.weight}"` : ''}${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.italic ? ' font-style="italic"' : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(s)}</text>`;
// arrow label on an opaque mask (width estimated from the glyph count)
const label = (cx, y, s, o = {}) => { const w = Math.ceil(s.length * 7.2 / 4) * 4 + 12; return `<rect x="${cx - w / 2}" y="${y - 12}" width="${w}" height="16" rx="2" fill="${C.paper}"/>` + t(cx, y, s, { mono: true, size: 12, fill: o.fill ?? C.muted, anchor: 'middle', ls: '0.06em' }); };
const path = (d, o = {}) => `<path d="${d}" fill="none" stroke="${o.stroke ?? C.muted}" stroke-width="${o.w ?? 1.4}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''} marker-end="url(#${o.marker ?? 'arrow'})"/>`;
const node = (x, y, w, h, name, subs = [], o = {}) => {
  const stroke = o.focal ? C.accent : o.link ? C.link : C.rule, fill = o.focal ? C.tint : o.link ? C.linkTint : C.paper2;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${C.paper}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${o.focal ? 1.6 : 1.2}"/>`;
  const cx = o.center ? x + w / 2 : x + 16, anchor = o.center ? 'middle' : undefined;
  let yy = y + (o.tag ? 24 : 28);
  if (o.tag) { s += t(cx, yy, o.tag, { mono: true, size: 12, fill: o.focal ? C.accent : C.soft, anchor, ls: '0.1em' }); yy += 26; }
  s += t(cx, yy, name, { size: 16, weight: 600, fill: o.focal ? C.accent : C.ink, anchor });
  subs.forEach((sub, i) => { s += t(cx, yy + 20 + i * 18, sub, { mono: true, size: 12, fill: C.muted, anchor }); });
  return s;
};
const zone = (x, y, w, h, name, o = {}) => { const lw = Math.ceil(name.length * 7.6 / 4) * 4 + 16, lx = o.right ? x + w - 12 - lw : x + 12;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="rgba(230,237,247,0.02)" stroke="${o.stroke ?? 'rgba(230,237,247,0.14)'}" stroke-width="1"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>` +
    `<rect x="${lx}" y="${y - 8}" width="${lw}" height="16" rx="2" fill="${C.paper}"/>` + t(lx + 8, y + 4, name, { mono: true, size: 12, fill: o.fill ?? C.soft, ls: '0.1em' }); };
const legend = (items, y = 492) => { let x = 40, s = `<line x1="40" y1="462" x2="1240" y2="462" stroke="${C.rule}" stroke-width="1"/>`;
  for (const [kind, text] of items) {
    if (kind === 'accent' || kind === 'solid' || kind === 'dash') s += `<line x1="${x}" y1="${y - 4}" x2="${x + 28}" y2="${y - 4}" stroke="${kind === 'accent' ? C.accent : C.muted}" stroke-width="${kind === 'accent' ? 2.4 : 1.4}"${kind === 'dash' ? ' stroke-dasharray="5,4"' : ''}/>`;
    if (kind === 'dot') s += `<circle cx="${x + 12}" cy="${y - 4}" r="5" fill="${C.ink}"/>`;
    if (kind === 'hollow') s += `<circle cx="${x + 12}" cy="${y - 4}" r="5" fill="${C.paper}" stroke="${C.muted}" stroke-width="1.6"/>`;
    if (kind === 'accentdot') s += `<circle cx="${x + 12}" cy="${y - 4}" r="6" fill="${C.accent}"/>`;
    if (kind === 'zone') s += `<rect x="${x}" y="${y - 12}" width="28" height="16" rx="3" fill="none" stroke="${C.accent}" stroke-width="1" stroke-dasharray="4,3"/>`;
    s += t(x + 40, y, text, { size: 12, fill: C.muted }); x += 40 + text.length * 7 + 40;
  }
  return s; };
const defs = `<defs>${[['arrow', C.muted], ['arrow-accent', C.accent], ['arrow-link', C.link]].map(([id, c]) => `<marker id="${id}" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="${c}"/></marker>`).join('')}</defs>`;
const svg = (slug, w, h, title, desc, body, standalone) => `<svg ${standalone ? `width="${w}" height="${h}" ` : ''}viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${slug}-title ${slug}-desc"><title id="${slug}-title">${esc(title)}</title><desc id="${slug}-desc">${esc(desc)}</desc>${defs}<rect width="100%" height="100%" fill="${C.paper}"/>${body}</svg>`;
const html = (slug, w, eyebrow, title, svgText) => `<!DOCTYPE html>
<html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${esc(title)}</title>
<style>*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}body{font-family:${SANS};background:#070B14;color:${C.ink};min-height:100vh;display:flex;align-items:center;justify-content:center;padding:3rem 2rem}
.frame{max-width:${w + 40}px;width:100%}.diagram-container{width:100%;overflow-x:auto}.eyebrow{font-family:${MONO};font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:${C.muted};margin-bottom:.5rem}
h1{font-size:1.8rem;font-weight:600;letter-spacing:-.01em;margin-bottom:1.5rem}svg{width:100%;min-width:${w}px;display:block;border:1px solid ${C.rule};border-radius:8px}
@media print{.diagram-container{overflow-x:visible}svg{min-width:0}}</style></head>
<body><div class="frame"><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1><div class="diagram-container">${svgText}</div></div></body></html>`;
const emit = (slug, w, h, eyebrow, title, desc, body) => {
  writeFileSync(join(OUT, `${slug}.svg`), svg(slug, w, h, title, desc, body, true));
  writeFileSync(join(OUT, `${slug}.html`), html(slug, w, eyebrow, title, svg(slug, w, h, title, desc, body, false)));
};

// ---------- 1. Score journey (line chart: best-so-far step + one dot per graded match) ----------
{
  const M = [['2.0.42', '5WUV2IYM', 715], ['2.0.55', 'DGIZV7HV', 0, 'lỗi cài đặt'], ['2.0.58', 'H827NVOR', 387], ['2.0.62', 'HSEOUTC6', 766],
    ['2.0.64', '58WEPR6P', 800, 'hết credit'], ['2.0.64', '1BRFXHHV', 523, 'hết credit'], ['2.0.64', '46G6USM6', 832, null, 'Vòng loại · hạng 1'],
    ['2.0.65', 'GKK47A6H', 654, 'dừng tay'], ['2.0.66', '8TXN1OBL', 793], ['2.0.68', '2XBGMPBF', 858, null, 'Chạy lại cùng bộ đề'],
    ['2.0.68', '9CUBGXPW', 0, 'gpt-6.2 từ chối'], ['2.0.69', '7EIZ7WDT', 289, 'hết hạn mức'], ['2.0.69', 'UN6MZ6BN', 405, 'dừng sớm'],
    ['2.0.69', 'JWIMPSKC', 906, null, '18/18 · đủ 40 phút'], ['2.0.70', 'J4YD65EN', 784, null, null, 'đề mới · Python']];
  const X = i => 120 + i * 74, Y = v => +(392 - v * 0.336).toFixed(1);
  let b = '';
  for (const v of [0, 250, 500, 750, 1000]) b += `<line x1="104" y1="${Y(v)}" x2="1224" y2="${Y(v)}" stroke="${v ? 'rgba(230,237,247,0.07)' : C.rule}" stroke-width="1"/>` + t(92, Y(v) + 4, String(v), { mono: true, fill: C.soft, anchor: 'end' });
  b += t(40, 32, 'ĐIỂM THI ĐẤU / 1000', { mono: true, fill: C.soft, ls: '0.1em' });
  let best = -1, d = '';
  M.forEach(([, , v], i) => { if (v > best) { d += d ? ` H${X(i)} V${Y(v)}` : `M${X(i)},${Y(v)}`; best = v; } });
  b += `<path d="${d} H${X(M.length - 1) + 32}" fill="none" stroke="${C.accent}" stroke-width="2.4" stroke-opacity="0.85"/>`;
  M.forEach(([ver, id, v, why, note, sub], i) => {
    const x = X(i), y = Y(v), focal = !!note, prevBest = Math.max(-1, ...M.slice(0, i).map(m => m[2])), below = v < prevBest && Y(v) - Y(prevBest) < (sub ? 60 : 40);
    b += focal ? `<circle cx="${x}" cy="${y}" r="6" fill="${C.accent}"/>` : why ? `<circle cx="${x}" cy="${y}" r="5" fill="${C.paper}" stroke="${C.muted}" stroke-width="1.6"/>` : `<circle cx="${x}" cy="${y}" r="5" fill="${C.ink}"/>`;
    const ly = below ? y + 24 : y - 14; b += t(x, ly, String(v), { mono: true, size: focal ? 16 : 12, weight: focal ? 600 : undefined, fill: focal ? C.accent : C.ink, anchor: 'middle' });
    if (why) b += t(x, below ? y + 42 : y - 32, why, { size: 12, fill: C.soft, anchor: 'middle', italic: true });
    if (note) b += t(x, y - 40, note, { size: 12, fill: C.ink, anchor: 'middle', italic: true });
    if (sub) b += t(x, y + 42, sub, { size: 12, fill: C.soft, anchor: 'middle', italic: true });
    b += t(x, 420, ver, { mono: true, fill: C.muted, anchor: 'middle' }) + t(x, 438, id, { mono: true, size: 12, fill: C.soft, anchor: 'middle' });
  });
  b += legend([['accent', 'Điểm cao nhất đã đạt'], ['dot', 'Trận chạy đủ 40 phút'], ['hollow', 'Trận dừng sớm (lý do ghi trên điểm)'], ['accentdot', 'Mốc chính']]);
  emit('diem-qua-cac-tran', 1280, 528, 'HUB · hành trình điểm số', 'Mỗi trận nâng trần điểm: 715 → 832 → 858 → 906',
    'Điểm Grader của 15 trận theo thứ tự, từ pack 2.0.42 đến 2.0.70; điểm cao nhất tăng từ 715 lên 906 trên đề đã gặp; trận cuối là đề mới PSCR2A trên Python, 784.', b);
}

// ---------- 2. Improvement loop (6 stations, one hub) ----------
{
  const W = 640, H = 560, cx = 320, cy = 280, R = 200, sw = 152, sh = 64, hw = 196, hh = 88;
  const S = [['Đọc điểm', 'so với đội khác'], ['Root cause', 'bài nộp · log', 'spoke'], ['Replay', 'bằng data thật'],
    ['Fix chung', 'không vá theo đề', 'focal'], ['Regression', 'test cho mọi dạng', 'spoke'], ['Validate', 'trận luyện tập sau']];
  const g4 = v => Math.round(v / 4) * 4, N = S.length;
  const boxes = S.map((_, k) => { const th = (-90 + k * 360 / N) * Math.PI / 180; return { th, x: g4(cx + R * Math.cos(th) - sw / 2), y: g4(cy + R * Math.sin(th) - sh / 2) }; });
  const inside = (b, a) => { const px = cx + R * Math.cos(a), py = cy + R * Math.sin(a); return px >= b.x && px <= b.x + sw && py >= b.y && py <= b.y + sh; };
  const pt = a => `${(cx + R * Math.cos(a)).toFixed(3)},${(cy + R * Math.sin(a)).toFixed(3)}`;
  let b = '';
  boxes.forEach((bx, k) => {
    const nx = boxes[(k + 1) % N], step = 0.0005;
    let a = bx.th; while (inside(bx, a)) a += step;                       // exit of the source box
    let e = nx.th + (k + 1 === N ? 2 * Math.PI : 0); while (inside(nx, e)) e -= step; // entry of the next box
    b += `<path d="M${pt(a)} A${R} ${R} 0 0 1 ${pt(e - 1.2 / R)}" fill="none" stroke="${C.muted}" stroke-width="1.4" marker-end="url(#arrow)"/>`;
  });
  boxes.forEach((bx, k) => { if (S[k][2] !== 'spoke') return;
    const u = [Math.cos(bx.th), Math.sin(bx.th)], dist = (hw2, hh2) => Math.min(hw2 / Math.abs(u[0] || 1e-9), hh2 / Math.abs(u[1] || 1e-9));
    const P = [bx.x + sw / 2, bx.y + sh / 2], ds = dist(sw / 2, sh / 2), dh = dist(hw / 2, hh / 2) + 6;
    b += `<path d="M${(P[0] - ds * u[0]).toFixed(2)},${(P[1] - ds * u[1]).toFixed(2)} L${(cx + dh * u[0]).toFixed(2)},${(cy + dh * u[1]).toFixed(2)}" fill="none" stroke="${C.soft}" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#arrow)"/>`; });
  boxes.forEach((bx, k) => { b += node(bx.x, bx.y, sw, sh, S[k][0], [S[k][1]], { center: true, focal: S[k][2] === 'focal' }); });
  b += `<rect x="${cx - hw / 2}" y="${cy - hh / 2}" width="${hw}" height="${hh}" rx="6" fill="${C.ink}"/>` +
    t(cx, cy - 12, 'BỘ NHỚ CHUNG', { mono: true, size: 12, fill: '#4A5876', anchor: 'middle', ls: '0.1em' }) +
    t(cx, cy + 12, 'MATCH-HISTORY', { size: 16, weight: 600, fill: C.paper, anchor: 'middle' }) +
    t(cx, cy + 32, '35+ trận · 500+ assert', { mono: true, size: 12, fill: '#3A4767', anchor: 'middle' });
  emit('vong-cai-tien', W, H, 'HUB · vòng cải tiến', 'Mỗi điểm mất thành một quy tắc mới',
    'Vòng sáu bước sau mỗi trận: đọc điểm, tìm root cause, replay, sửa ở chỗ dùng chung, thêm regression test, kiểm chứng ở trận sau; bài học và test được ghi vào match history.', b);
}

// ---------- 3. Lost points -> rules (timeline in match order) ----------
{
  const E = [['85WTXFLQ · 2.0.55', '11 agent làm treo máy', ['→ slot theo RAM,', 'checkpoint mỗi 8 phút']],
    ['H827NVOR · 2.0.58', 'Test ẩn dùng mock cũ', ['→ chỉ gọi hàm', 'mà mock có sẵn']],
    ['46G6USM6 · 12/11', 'Vòng loại: 832, hạng 1', ['17/17 ticket,', '0 lần can thiệp'], 'accent'],
    ['GKK47A6H · 2.0.65', 'PI thiếu log: 33/80', ['→ thu đủ 3380/3381 entry,', 'PI-03 lên 100']],
    ['8TXN1OBL · 2.0.66', 'Merge sạch mà không build', ['→ gate MERGE_BROKEN,', 'SOURCE_PENDING, REPRO_MISMATCH']],
    ['2XBGMPBF · 2.0.68', 'Chạy lại: 858, 4/4 PI', ['→ spec agent,', 'review trước T-5'], 'accent'],
    ['9CUBGXPW · 2.0.68', 'gpt-6.2 từ chối 150 lần', ['→ khoá model', 'gpt-6.1-sol']],
    ['7EIZ7WDT · 2.0.69', 'Đọc sai điều khoản: −19', ['→ NOT ASSERT,', 'ca khối lượng lớn']],
    ['27/11 · 2.0.69', 'Dự đoán ticket bẫy', ['→ thứ tự nguồn, NO_CHANGE,', 'test injection giả']],
    ['JWIMPSKC · 2.0.69', '906, đủ 18/18, 40 phút', ['→ 2.0.70: gộp import trùng,', 'merge check không im lặng'], 'accent'],
    ['J4YD65EN · 2.0.70', 'Đề mới: hết Mana, 784', ['→ 2.0.71: giữ ngân sách Mana,', 'CR không NO_CHANGE']]];
  const X = i => 128 + i * 102, BY = 240;
  let b = `<line x1="64" y1="${BY}" x2="1216" y2="${BY}" stroke="${C.muted}" stroke-width="1"/>`;
  E.forEach(([id, title, lines, acc], i) => {
    const x = X(i), up = i % 2 === 0;
    b += up ? `<line x1="${x}" y1="${BY - 28}" x2="${x}" y2="${BY - 8}" stroke="${C.rule}" stroke-width="1"/>` : `<line x1="${x}" y1="${BY + 8}" x2="${x}" y2="${BY + 28}" stroke="${C.rule}" stroke-width="1"/>`;
    b += acc ? `<circle cx="${x}" cy="${BY}" r="7" fill="${C.accent}"/>` : `<circle cx="${x}" cy="${BY}" r="5" fill="${C.ink}"/>`;
    const y0 = up ? BY - 128 : BY + 56;
    b += t(x, y0, id, { mono: true, size: 12, fill: acc ? C.accent : C.soft, anchor: 'middle' });
    b += t(x, y0 + 24, title, { size: 16, weight: 600, fill: C.ink, anchor: 'middle' });
    lines.forEach((l, k) => { b += t(x, y0 + 46 + k * 18, l, { size: 12, fill: C.muted, anchor: 'middle' }); });
  });
  b += legend([['accentdot', 'Mốc điểm'], ['dot', 'Trận mất điểm → luật mới trong pack'], ['solid', 'Thứ tự trận 9/11 → 30/11 (không theo tỉ lệ thời gian)']]);
  emit('mat-diem-thanh-luat', 1280, 528, 'HUB · nhật ký cải tiến', 'Mỗi trận mất điểm sinh ra một luật',
    'Mười một mốc từ trận 85WTXFLQ đến J4YD65EN: mỗi lỗi mất điểm và luật hoặc gate được thêm vào pack, cùng ba mốc 832, 858 và 906.', b);
}

// ---------- 4. Three-layer architecture ----------
{
  let b = '';
  b += zone(40, 56, 420, 220, 'LỚP 1 · AGENT CODEX') + zone(40, 308, 420, 128, 'LỚP 3 · CÔNG CỤ NODE') +
    zone(504, 160, 296, 192, 'LỚP 2 · GIỮ CREDENTIAL', { stroke: C.accent, dash: '4,3', fill: C.accent, right: true });
  // connectors first
  b += path('M428,140 H552 Q560,140 560,148 V200');                                   // orchestrator -> helper
  b += path('M600,200 V112 Q600,104 592,104 H428', { dash: '5,4' });                  // helper -> orchestrator
  b += path('M154,152 V192') + path('M346,152 V192');                                   // spawn worker / reviewer
  b += path('M154,256 V340');                                                           // worker -> tools
  b += path('M428,372 H644 Q652,372 652,364 V312');                                     // tools -> helper
  b += path('M428,224 H536');                                                           // reviewer -> helper
  b += path('M768,232 H848 Q856,232 856,224 V144 Q856,136 864,136 H944', { stroke: C.accent, w: 2.4, marker: 'arrow-accent' });
  b += path('M944,160 H888 Q880,160 880,168 V240 Q880,248 872,248 H768', { dash: '5,4', stroke: C.link, marker: 'arrow-link' });
  b += path('M768,280 H848 Q856,280 856,288 V328 Q856,336 864,336 H944');
  // labels
  b += label(514, 92, 'BRIEF · SPAWN') + label(492, 128, 'TOOL CALL') + label(482, 208, 'REVIEW') + label(193, 288, 'DELIVER') +
    label(540, 358, 'COMMIT') + label(808, 220, 'SUBMIT', { fill: C.accent }) + label(816, 268, 'TICKET', { fill: C.link }) + label(808, 300, 'MERGE');
  // nodes
  b += node(72, 88, 356, 64, 'Orchestrator', ['chờ wait_for_update, không tự poll']);
  b += node(72, 192, 164, 64, 'Worker ×N', ['1 ticket/worktree']);
  b += node(264, 192, 164, 64, 'Reviewer · Spec', ['context sạch']);
  b += node(72, 340, 356, 64, 'deliver · KB · mutate · logkit', ['việc lặp lại, trả JSON']);
  b += node(536, 200, 232, 112, 'Helper mtm_hub', ['đồng hồ · gate · nộp bài', 'brief · slot · thu log'], { focal: true, tag: 'MCP SERVER' });
  b += node(944, 104, 224, 64, 'Game Master', ['ticket · feed · chấm điểm'], { link: true });
  b += node(944, 304, 224, 64, 'Git main', ['ticket/<ID> → main']);
  b += legend([['accent', 'Nộp bài: chỉ helper'], ['solid', 'Gọi, điều khiển'], ['dash', 'Trả về, dữ liệu vào'], ['zone', 'Ranh giới credential']]);
  emit('kien-truc-3-lop', 1280, 528, 'HUB · kiến trúc', 'Ba lớp, chỉ helper chạm được nút nộp bài',
    'Agent Codex, helper mtm_hub và công cụ Node; chỉ helper giữ credential, nói chuyện với Game Master và merge vào Git main.', b);
}
console.log('ok');
