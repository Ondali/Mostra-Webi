'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './Photo.module.css';

/**
 * next/image yerine kullanılır (aynı prop'lar).
 * Dosya yoksa tasarımlı bir yer tutucu gösterir; fotoğrafı
 * public/images/ içine, yer tutucuda yazan isimle koyman yeterli.
 */
export default function Photo({ src, alt = '', fill, width, height, className = '', style, priority, quality, sizes, ...rest }) {
    const [failed, setFailed] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (el && el.complete && el.naturalWidth === 0) setFailed(true);
    }, []);

    const name = decodeURIComponent(String(src || '').split('/').pop() || 'foto');
    const box = fill
        ? { position: 'absolute', inset: 0, width: '100%', height: '100%' }
        : { width, height };

    if (failed) {
        return (
            <div
                className={`${styles.placeholder} ${className}`}
                style={{ ...box, ...style }}
                role="img"
                aria-label={alt}
            >
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <circle cx="9" cy="10" r="1.8" />
                    <path d="M21 16l-5-5-8 8" />
                </svg>
                <span>{name}</span>
            </div>
        );
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            ref={ref}
            src={src}
            alt={alt}
            className={className}
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            style={{ ...(fill ? { ...box, objectFit: 'cover' } : { width, height }), ...style }}
            {...rest}
        />
    );
}
