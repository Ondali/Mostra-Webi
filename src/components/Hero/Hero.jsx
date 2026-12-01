'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Photo from '@/components/Photo';
import styles from './Hero.module.css';

export default function Hero({
    title = "Geleceği Birlikte İnşa Ediyoruz",
    subtitle = "Robotik, Elektrikli Araçlar ve Otonom Teknoloji",
    description = "Team Mostra olarak; teknoloji, mühendislik ve yenilikçilik alanlarında genç yetenekleri bir araya getiriyoruz.",
    backgroundImage = "/images/hero.jpg",
    primaryCta = { text: "Projelerimiz", href: "/projeler" },
    secondaryCta = { text: "Bizi Tanıyın", href: "/hakkimizda" },
}) {
    const heroRef = useRef(null);

    // Fare ile hafif derinlik efekti + scroll'da yumuşak kayma
    useEffect(() => {
        const el = heroRef.current;
        if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let raf = 0;
        const onMove = (e) => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
                el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
            });
        };
        const onScroll = () => {
            raf = requestAnimationFrame(() => el.style.setProperty('--sy', `${Math.min(window.scrollY, 800)}px`));
        };
        el.addEventListener('mousemove', onMove);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            el.removeEventListener('mousemove', onMove);
            window.removeEventListener('scroll', onScroll);
            cancelAnimationFrame(raf);
        };
    }, []);

    const words = title.split(' ');

    return (
        <section className={styles.hero} ref={heroRef}>
            <div className={styles.bg} aria-hidden="true">
                <span className={`${styles.blob} ${styles.blobA}`} />
                <span className={`${styles.blob} ${styles.blobB}`} />
                <span className={styles.grid} />
            </div>

            <div className={styles.container}>
                <div className={styles.text}>
                    <span className={styles.label}>
                        <i className={styles.dot} />
                        {subtitle}
                    </span>

                    <h1 className={styles.title}>
                        {words.map((w, i) => (
                            <span className={styles.wordMask} key={i}>
                                <span className={styles.word} style={{ animationDelay: `${0.15 + i * 0.09}s` }}>
                                    {w}&nbsp;
                                </span>
                            </span>
                        ))}
                    </h1>

                    <p className={styles.description}>{description}</p>

                    <div className={styles.ctaGroup}>
                        <Link href={primaryCta.href} className={styles.primaryBtn}>
                            {primaryCta.text}
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                        <Link href={secondaryCta.href} className={styles.secondaryBtn}>
                            {secondaryCta.text}
                        </Link>
                    </div>
                </div>

                <div className={styles.visual}>
                    <div className={styles.frame}>
                        <Photo src={backgroundImage} alt="Team Mostra" fill priority sizes="(max-width: 900px) 100vw, 45vw" />
                        <span className={styles.frameShine} />
                    </div>
                    <div className={styles.badge}>
                        <strong>10396</strong>
                        <span>FRC Takım No</span>
                    </div>
                </div>
            </div>

            <a href="#devam" className={styles.scrollHint} aria-label="Aşağı kaydır">
                <span />
            </a>
        </section>
    );
}
