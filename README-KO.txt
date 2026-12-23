Chess Analysis Bench — iPhone Edition

이 버전은 Node.js 없이 정적 웹 호스팅에서 실행되는 PWA입니다.
iOS 16 이상 Safari의 WebAssembly 지원을 대상으로 합니다.

배포:
1. ZIP 압축을 풉니다.
2. 폴더 안의 index.html, engine-loader.js, manifest.webmanifest, sw.js를 HTTPS 정적 호스팅에 올립니다.
3. iPhone Safari에서 배포된 HTTPS 주소를 엽니다.
4. 공유 버튼 → 홈 화면에 추가를 선택합니다.

주의:
- Stockfish 19 Lite 단일 스레드 엔진과 chess.js를 CDN에서 불러오므로 최초 실행에는 인터넷이 필요합니다.
- 엔진 파일은 약 1.8MB WASM이며 최초 분석 전 다운로드됩니다.
- iOS의 메모리/발열/백그라운드 제한으로 깊은 분석은 느릴 수 있습니다.
- 실제 iPhone 기기에서 실행 검증은 아직 하지 않았습니다.
- Stockfish는 GPL-3.0 라이선스입니다.
