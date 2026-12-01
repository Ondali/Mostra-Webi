import Link from 'next/link';
import styles from './SectionApplications.module.css';
import { LISE_APPLICATION_URL } from '@/data/links';

export default function SectionApplications() {
  const applications = [
    {
      id: 'lise-apply',
      title: 'Mostra Başvuru Formu (Lise)',
      subtitle: 'Team Mostra Lise ekibine katıl!',
      description: 'Team Mostra; Mostra-Üniversite, Mostra-Lise , Mostra-İş Geliştirme , Mostra AI ve Mostra Sosyal alt ekiplerinden oluşan bir teknoloji takımıdır. Mostra takımı, 2024 sezonu itibariyle çalışmalarını İstanbul Teknik Üniversitesi’nde yer alan Mostra Teknoloji Merkezi\'nde yürütmektedir.',
      label: 'BAŞVURUYA AÇIK',
      href: LISE_APPLICATION_URL,
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
      )
    },
    {
      id: 'mun',
      title: 'Mostra MUN 2027',
      subtitle: 'Küresel Sorunlara Yerel Çözümler',
      description: 'Model United Nations konferansımızda diplomasi yeteneklerinizi sergileyin. Mostra MUN 2027 gerçekleşecek; tarih, yer ve başvuru detayları çok yakında burada ve sosyal medya hesaplarımızda duyurulacak.',
      label: 'YAKINDA',
      notice: 'Mostra MUN 2027 yolda. Detaylar yakında!',
      icon: (
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
        </svg>
      )
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>FIRSATLARI YAKALA</span>
          <h2 className={styles.title}>Aktif Başvurular</h2>
          <p className={styles.subtitle}>Team Mostra topluluğuna katılmak ve projelerimizde yer almak için aşağıdaki formları doldurabilirsiniz.</p>
        </div>

        <div className={styles.grid}>
          {applications.map((app) => (
            <div key={app.id} className={styles.card}>
              <div className={styles.cardGlow} />
              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <div className={styles.iconWrapper}>
                    {app.icon}
                  </div>
                  <span className={styles.statusLabel}>{app.label}</span>
                </div>
                <h3 className={styles.cardTitle}>{app.title}</h3>
                <h4 className={styles.cardSubtitle}>{app.subtitle}</h4>
                <p className={styles.cardDescription}>{app.description}</p>
                {app.notice ? (
                  <div className={styles.notice}>
                    <i />
                    <span>{app.notice}</span>
                  </div>
                ) : app.href ? (
                  <Link href={app.href} className={styles.btn}>
                    <span>Başvuru Yap</span>
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                ) : (
                  <span className={`${styles.btn} ${styles.btnDisabled}`} aria-disabled="true">
                    <span>Link yakında</span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
