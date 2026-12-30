'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { enableWebAudio, playWebThrow } from '@/lib/themeSound';
import './scout.css';

type Props = { scale?: number; layer?: number; idle?: boolean; sections?: string[] };

export default function SpiderSwing({ scale = .8, layer = 35, idle = true, sections }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const ids = sections?.join(',');
  useEffect(() => {
    let cancelled = false;
    let unmount: (() => void) | undefined;
    import('../public/spider/scroll.js').then(({ mount }) => {
      if (!cancelled && host.current) unmount = mount(host.current);
    }).catch(console.warn);
    return () => { cancelled = true; unmount?.(); };
  }, [scale, layer, idle, ids, pathname]);

  useEffect(() => {
    const events = new AbortController();
    const options = { signal: events.signal };
    window.addEventListener('pointerdown', enableWebAudio, options);
    window.addEventListener('keydown', enableWebAudio, options);
    window.addEventListener('touchend', enableWebAudio, options);
    window.addEventListener('spider:throw', playWebThrow, options);
    return () => events.abort();
  }, []);

  return <div ref={host} className="spider-swing" aria-hidden="true" data-html2canvas-ignore="true"
    data-layer={layer} data-scale={scale} data-idle={idle ? 'on' : 'off'} data-sections={ids} />;
}
