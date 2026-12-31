import { state } from '../state.js';

// Offline copy and updates. Looks for a new version at every start and shows it in the first seconds,
// or the next time the app is left, never in the middle of using it.
export let updating = false;
export function startServiceWorker(openTab) {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker,
    had = !!sw.controller,
    born = Date.now();
  let ready = false;
  const swapIn = () => {
    if (!ready || state.setup || state.player || state.sheet || (!document.hidden && Date.now() - born > 15000)) return;
    ready = false;
    location.reload();
  };
  sw.addEventListener('message', (e) => openTab(e.data?.go));
  sw.addEventListener('controllerchange', () => {
    ready = had;
    swapIn();
  });
  document.addEventListener('visibilitychange', swapIn);
  sw.register('sw.js', { updateViaCache: 'none' })
    .then((r) => {
      r.addEventListener('updatefound', () => {
        updating = had;
      });
      return r.update();
    })
    .catch(() => {});
}
