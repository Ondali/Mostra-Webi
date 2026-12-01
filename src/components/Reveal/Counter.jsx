'use client';
import { useEffect, useRef, useState } from 'react';

/** "50+" gibi değerleri görünür olunca sayarak gösterir. */
export default function Counter({ value, duration = 1400 }) {
    const ref = useRef(null);
    const m = String(value).match(/^(\d+)(.*)$/);
    const target = m ? parseInt(m[1], 10) : 0;
    const suffix = m ? m[2] : '';
    const [n, setN] = useState(m ? 0 : null);

    useEffect(() => {
        if (!m) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return; }
        const io = new IntersectionObserver(([e]) => {
            if (!e.isIntersecting) return;
            io.disconnect();
            const t0 = performance.now();
            const tick = (t) => {
                const p = Math.min(1, (t - t0) / duration);
                setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }, { threshold: 0.4 });
        io.observe(ref.current);
        return () => io.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return <span ref={ref}>{n === null ? value : `${n}${suffix}`}</span>;
}
