# Chatshelf

Your ChatGPT and Claude history, sorted into buckets and subfolders. Import an export (.zip or conversations.json), and chats sort themselves. Drag to move, search all chat text, collapse what you do not need.

Live: https://is.gd/chatshelfapp

- Parses ChatGPT and Claude exports in the browser (your chats never leave the device)
- Auto buckets plus year subfolders, drag or Move menu to reorganize
- Optional AI sort for chats left in Unsorted
- Single Cloudflare Worker

`index.html` is the whole app. `build.mjs` bundles it into a worker with the `/api/sort` endpoint.

## License

Licensed under the Apache License 2.0. See [LICENSE](LICENSE).
