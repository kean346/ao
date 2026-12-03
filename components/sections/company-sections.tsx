import { directors, siteConfig } from '@/lib/config';
import { DirectorCard } from './director-card';
import { ScrollStatement } from './scroll-statement';
import styles from './company-sections.module.css';

const buyingStatement = 'Send us your specs, quantities and delivery date. We’ll put together an itemised quote, then handle sourcing or printing and coordinate delivery once you approve it.';

export function CompanySections() {
  return (
    <div className={styles.company}>
      <section id="procurement" className={styles.buying} aria-labelledby="procurement-title">
        <div className="frame-width">
          <h2 id="procurement-title" className={styles.eyebrow}>Buying process &amp; supplier information</h2>
          <ScrollStatement text={buyingStatement} />
          <p className={styles.supplierNote}>
            For bulk orders, repeat supply or tenders, you’ll work with one point of contact.
            Tell us if you need CIPC, SARS or CSD documentation for supplier onboarding.
          </p>
        </div>
      </section>

      <section id="about" className={styles.about} aria-labelledby="about-title">
        <div className={styles.aboutPanel}>
          <div className={styles.aboutIntro}>
            <h2 id="about-title">About {siteConfig.name}</h2>
            <p>{siteConfig.legalName} trades as {siteConfig.name}. We help businesses, schools and public institutions source stationery, manage print runs and keep recurring orders on schedule.</p>
          </div>
          <h3 id="directors" className={styles.eyebrow}>Board of Directors</h3>
          <ul className={styles.directors} role="list">
            {directors.map(director => (
              <DirectorCard key={director.name} {...director} />
            ))}
          </ul>
          <dl className={styles.missionVision}>
            <div><dt>Vision</dt><dd>Statement forthcoming.</dd></div>
            <div><dt>Mission</dt><dd>Statement forthcoming.</dd></div>
          </dl>
        </div>
      </section>
    </div>
  );
}
