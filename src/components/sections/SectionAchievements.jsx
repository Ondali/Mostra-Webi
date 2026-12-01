import Reveal from '@/components/Reveal';
import styles from './SectionAchievements.module.css';

const achievements = [
    {
        id: 'ei',
        tag: 'İstanbul · Yeditepe Regional',
        date: '9–11 Mart 2026',
        award: 'Engineering Inspiration Ödülü',
        text: 'Başakşehir/İstanbul\'da düzenlenen Yeditepe Regional\'da Regional Engineering Inspiration Award\'ın sahibi olduk. Eleme turlarını 8. sırada tamamlayıp finallerde ittifak kaptanı olarak yer aldık.',
        icon: (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4z" />
                <path d="M17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3" />
            </svg>
        ),
    },
    {
        id: 'champ',
        tag: 'Houston, ABD · FIRST Championship',
        date: '29 Nisan – 2 Mayıs 2026',
        award: 'Dünya Şampiyonası\'nda Türkiye\'yi Temsil Ettik',
        text: 'Takımımız ABD\'nin Houston şehrinde düzenlenen FIRST Championship\'e katıldı, Johnson Division\'da dünyanın dört bir yanından takımlarla yarıştı ve Rising All-Star Ödülü\'ne layık görüldü.',
        icon: (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
            </svg>
        ),
    },
];

export default function SectionAchievements() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <Reveal className={styles.header}>
                    <span className={styles.label}>2026 Sezonu</span>
                    <h2 className={styles.title}>
                        Sezonun <span className={styles.highlight}>Öne Çıkanları</span>
                    </h2>
                </Reveal>

                <div className={styles.list}>
                    {achievements.map((a, i) => (
                        <Reveal key={a.id} delay={i * 120} className={styles.item}>
                            <div className={styles.icon}>{a.icon}</div>
                            <div className={styles.body}>
                                <span className={styles.meta}>{a.tag} · {a.date}</span>
                                <h3>{a.award}</h3>
                                <p>{a.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
