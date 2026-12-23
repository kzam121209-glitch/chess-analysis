// Stockfish 19 Lite single-threaded worker loader.
// The matching WASM file is resolved from the same CDN directory.
const ENGINE_BASE = "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/";
self.Module = { locateFile: (file) => ENGINE_BASE + file };
importScripts(ENGINE_BASE + "stockfish-19-lite-single.js");
