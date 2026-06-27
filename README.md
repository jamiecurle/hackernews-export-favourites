# HN Favorites → Netscape bookmarks (for linkding)

A one-click **bookmarklet** that exports your Hacker News favorites as a
Netscape-format `bookmarks.html`, which linkding (and any browser) can import.

No extension to install — it's just a bookmark you click once.

## Use it

1. Open `bookmarklet.min.txt`, copy the whole line (starts with `javascript:`).
2. In Brave/Chrome, create a new bookmark (right-click the bookmarks bar →
   *Add page…*). Name it `Export HN favorites` and paste the line as the **URL**.
3. Open your HN favorites page (`news.ycombinator.com/favorites?id=YOU`) and
   click the bookmark. It downloads `hn-favorites-<you>.html` of the favorites
   shown on that page.
4. HN shows 30 favorites per page. To export more, click **More** at the
   bottom and run the bookmarklet again — linkding de-dupes on import, so
   overlapping files are fine.

## Import into linkding

linkding → **Settings → Import** → choose the downloaded file.
(Optionally tick "Mark imported bookmarks as unread" / set a tag.)

## Notes

- Exports favorited **stories** from the current page only — it makes **no
  network requests**, so there's nothing to rate-limit. It de-dupes and
  resolves relative links (Ask HN / internal items) to full URLs.
- `ADD_DATE` is the story's **submission** date (from each row's age tooltip).
  HN doesn't expose *when* you favorited an item, so submission date is the
  closest available.
- Everything happens in your browser; the file is built and downloaded locally.

## Rebuild

`bookmarklet.min.txt` is generated from the readable `bookmarklet.src.js`:

```sh
node build.js
```
