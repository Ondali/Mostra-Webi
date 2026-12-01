import Reveal, { Counter } from '@/components/Reveal';
import styles from './SectionStats.module.css';

const stats = [
    { number: '10396', label: 'FRC Takım Numarası' },
    { number: '50+', label: 'Aktif Üye' },
    { number: '10+', label: 'Proje' },
    { number: '5+', label: 'Farklı Yarışma' },
];

export default function SectionStats() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {stats.map((s, i) => (
                    <Reveal key={s.label} delay={i * 90} className={styles.stat}>
                        <strong><Counter value={s.number} /></strong>
                        <span>{s.label}</span>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
