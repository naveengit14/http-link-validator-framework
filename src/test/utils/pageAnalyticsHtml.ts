import type { PageAnalytics } from './types';

function esc(s: string): string {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

export function toPageAnalyticsHtml(
  pages: PageAnalytics[],
  meta: { baseUrl: string; generatedAt: string; chunkIndex: number; chunkTotal: number }
): string {
  const rows = pages.map(p => {
    return `<tr>
      <td>${esc(p.timestamp)}</td>
      <td>${esc(p.route)}</td>
      <td><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.url)}</a></td>
      <td>${esc(p.title ?? '')}</td>
      <td>${esc(p.h1 ?? '')}</td>
      <td>${esc(p.canonical ?? '')}</td>
      <td style="text-align:right">${p.linkCount}</td>
      <td style="text-align:right">${p.uniqueLinkCount}</td>
      <td style="text-align:right">${p.navMs ?? ''}</td>
      <td>${p.soft404 ? `⚠️ ${esc(p.soft404Reason ?? 'soft404')}` : ''}</td>
    </tr>`;
  }).join('
');

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Page Analytics Report</title>
  <style>
    body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;margin:24px;}
    .meta{margin-bottom:16px;line-height:1.5}
    table{border-collapse:collapse;width:100%;}
    th,td{border:1px solid #ddd;padding:8px;vertical-align:top;}
    th{position:sticky;top:0;background:#fafafa;text-align:left;}
    tr:nth-child(even){background:#fcfcfc;}
    .small{color:#555;font-size:12px}
  </style>
</head>
<body>
  <h1>Page Analytics Report</h1>
  <div class="meta">
    <div><b>Base URL:</b> ${esc(meta.baseUrl)}</div>
    <div><b>Generated:</b> ${esc(meta.generatedAt)}</div>
    <div><b>Chunk:</b> ${meta.chunkIndex} / ${meta.chunkTotal}</div>
    <div class="small">Tip: This HTML is attached once to the Playwright report at the end of the run.</div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Timestamp</th>
        <th>Route</th>
        <th>URL</th>
        <th>Title</th>
        <th>H1</th>
        <th>Canonical</th>
        <th>Links</th>
        <th>Unique</th>
        <th>Nav ms</th>
        <th>Soft-404</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</body>
</html>`;
}
