/* HU V5 — 강력 새로고침 알아보기 전용 서비스 워커(2026-12-28). 요청을 가로채거나 저장하지 않는다(fetch 처리 없음).
   평소 새로고침 · 새 탭에서는 이 워커가 페이지를 맡고(controller 있음), 강력 새로고침(⌘⇧R · Ctrl+Shift+R · Shift+F5)은 워커를 건너뛴다(controller 없음).
   js/app.js 「강력 새로고침이면 디바이스 설정 처음으로」가 이 차이로 해상도 미리보기 · 앱 기기 저장값을 지운다 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
