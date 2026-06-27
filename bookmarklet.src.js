/*
 * HN Favorites -> Netscape bookmark file exporter (bookmarklet source)
 *
 * Scrapes the favorites currently shown on the page you're on and downloads a
 * Netscape-format bookmarks.html that linkding (and every browser) can import.
 * No network requests — it only reads the current page, so no rate limiting.
 *
 * HN paginates favorites 30 at a time via a "More" link. To export everything,
 * run it on each page (click "More", run again). linkding de-dupes on import,
 * so overlapping files are harmless.
 *
 * This is the readable source. The one-line bookmarklet in README.md /
 * bookmarklet.min.txt is just this minified.
 */
(() => {
  const now = Math.floor(Date.now() / 1000);

  // Whose favorites is this? Used only to name the download file.
  const params = new URLSearchParams(location.search);
  const user = params.get('id') || 'hn';

  const links = [];
  const seen = new Set();

  document.querySelectorAll('tr.athing').forEach((row) => {
    // Current markup: span.titleline > a. Older: a.storylink / a.titlelink.
    const a = row.querySelector('.titleline a, a.storylink, a.titlelink');
    if (!a) return;
    // Resolve relative hrefs (Ask HN / internal items) against HN.
    const href = new URL(a.getAttribute('href'), 'https://news.ycombinator.com/').href;
    if (seen.has(href)) return;
    seen.add(href);
    // Submission date lives in the sibling subtext row's .age title,
    // formatted "2026-06-25T06:00:04 1782367204" — grab the unix epoch.
    const ageTitle = row.nextElementSibling?.querySelector('.age')?.getAttribute('title') || '';
    const ts = (ageTitle.split(' ')[1] | 0) || now;
    links.push({ href, title: (a.textContent || href).trim(), ts });
  });

  if (!links.length) {
    alert('No favorites found on this page. Open your HN favorites page first.');
    return;
  }

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const body = links
    .map((l) => `    <DT><A HREF="${esc(l.href)}" ADD_DATE="${l.ts}">${esc(l.title)}</A>`)
    .join('\n');

  const out = [
    '<!DOCTYPE NETSCAPE-Bookmark-file-1>',
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    '<TITLE>Bookmarks</TITLE>',
    '<H1>Bookmarks</H1>',
    '<DL><p>',
    `    <DT><H3 ADD_DATE="${now}">HN Favorites (${esc(user)})</H3>`,
    '    <DL><p>',
    body,
    '    </DL><p>',
    '</DL><p>',
    '',
  ].join('\n');

  const blob = new Blob([out], { type: 'text/html' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `hn-favorites-${user}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
})();
