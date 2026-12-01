'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Tüm sayfalarda ekrana girince yumuşakça beliren öğeler.
const SELECTOR = [
    'main section h2',
    'main section h3',
    'main section > div > p',
    '[class*="card"]',
    '[class*="Card"]',
    '[class*="header"]',
    '[class*="Header"]',
    '[class*="item"]:not(li)',
    '[class*="Item"]:not(li)',
    '[class*="grid"] > *',
    '[class*="Grid"] > *',
].join(',');

export default function PageFX() {
    const pathname = usePathname();

    // Scroll ilerleme çubuğu
    useEffect(() => {
        const bar = document.getElementById('scroll-progress');
        if (!bar) return;
        let raf = 0;
        const update = () => {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
        };
        const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [pathname]);

    // Görünür olunca belirme
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const els = [...document.querySelectorAll(SELECTOR)].filter((el) => {
            if (el.closest('nav, footer, header[class*="navbar"]')) return false;
            if (el.closest('[data-no-fx]') || el.querySelector(SELECTOR + ':not(:scope)') && el.matches('[class*="grid"],[class*="Grid"]')) return false;
            const r = el.getBoundingClientRect();
            return r.top > window.innerHeight * 0.92; // ilk ekrandakilere dokunma
        });

        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                const el = e.target;
                io.unobserve(el);
                const sibs = el.parentElement ? [...el.parentElement.children] : [];
                const delay = Math.min(sibs.indexOf(el), 5) * 80;
                el.style.setProperty('--fx-delay', `${delay}ms`);
                el.classList.add('fx-in');
                setTimeout(() => el.classList.remove('fx-pre', 'fx-in'), 1000 + delay);
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

        els.forEach((el) => { el.classList.add('fx-pre'); io.observe(el); });
        return () => {
            io.disconnect();
            els.forEach((el) => el.classList.remove('fx-pre', 'fx-in'));
        };
    }, [pathname]);

    return <div id="scroll-progress" aria-hidden="true" />;
}
