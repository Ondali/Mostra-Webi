import styles from './SectionTicker.module.css';

const words = ['Robotik', 'Elektrikli Araçlar', 'Otonom Teknoloji', 'FRC 10396', 'Eğitim', 'Toplumsal Etki', 'Mentörlük', 'Girişimcilik'];

export default function SectionTicker() {
    const row = [...words, ...words];
    return (
        <div className={styles.ticker} id="devam" aria-hidden="true">
            <div className={styles.track}>
                {[0, 1].map((k) => (
                    <div className={styles.group} key={k}>
                        {row.map((w, i) => (
                            <span key={i} className={styles.item}>
                                {w}
                                <i />
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
