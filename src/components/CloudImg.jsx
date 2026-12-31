import { useEffect, useRef, useState } from 'react';

// Keep one loader per photo, so a photo asked for early is not downloaded twice.
const loading = new Map();
export const want = (src) => {
  let i = loading.get(src);
  if (!i) {
    i = new Image();
    i.crossOrigin = 'anonymous';
    i.onerror = () => loading.delete(src);
    i.src = src;
    loading.set(src, i);
  }
  return i;
};
const loaded = (src) => {
  const i = loading.get(src);
  return !!(i?.complete && i.naturalWidth);
};

// The app opens first, photos follow.
function usePageLoaded() {
  const [ready, setReady] = useState(document.readyState === 'complete');
  useEffect(() => {
    if (ready) return;
    const done = () => setReady(true);
    if (document.readyState === 'complete') done();
    else addEventListener('load', done);
    return () => removeEventListener('load', done);
  }, [ready]);
  return ready;
}
export function CloudImg({ src, at }) {
  return usePageLoaded() ? <Photo key={src} src={src} at={at} /> : null;
}

// A photo downloads only when it is on the screen or close to it. If it fails, the drawing under it stays.
function Photo({ src, at }) {
  const ref = useRef(null);
  const [near, setNear] = useState(() => loaded(src)),
    [ok, setOk] = useState(near),
    [failed, setFailed] = useState(false);
  useEffect(() => {
    if (near) return;
    const seen = new IntersectionObserver(
      (l) => {
        if (l.some((x) => x.isIntersecting)) {
          want(src);
          setNear(true);
        }
      },
      { rootMargin: '300px' },
    );
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, [near, src]);
  if (failed) return null;
  return (
    <img
      ref={ref}
      className={`${ok ? 'ok' : ''}${src.endsWith('#tall') ? ' tall' : ''}`}
      alt=""
      crossOrigin="anonymous"
      src={near ? src : undefined}
      style={at ? { objectPosition: at } : undefined}
      onLoad={() => setOk(true)}
      onError={() => setFailed(true)}
    />
  );
}
