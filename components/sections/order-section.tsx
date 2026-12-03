import { services, siteConfig } from '@/lib/config';
import { getRfqMailer } from '@/lib/rfq-mailer';
import { QuoteForm } from './quote-form';
import styles from './order-section.module.css';

export function OrderSection() {
  return (
    <div className={styles.section}>
      <div className={`frame-width ${styles.frame}`}>
        <section id="contact" aria-labelledby="order-title">
          <div className={styles.intro}>
            <div>
              <h2 id="order-title">Plan your next order.</h2>
              <p>Tell us what you need, where it’s going and when it needs to arrive.</p>
            </div>
            <address className={styles.address}>
              <strong>{siteConfig.name}</strong>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              {siteConfig.phones.map(({ label, display, international }) => (
                <span key={international}>
                  {label}{' '}
                  <a href={`tel:${international}`}>{display}</a>
                </span>
              ))}
            </address>
          </div>
          <div id="quote-form" className={styles.quote}>
            {services.map(service => <span id={`quote-${service.slug}`} key={service.slug} aria-hidden="true" />)}
            <h3>Request a quote</h3>
            <div className={styles.form}>
              <QuoteForm deliveryEnabled={Boolean(getRfqMailer())} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
