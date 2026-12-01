import { services, siteConfig } from '@/lib/config';
import { getRfqEndpoint } from '@/lib/rfq-endpoint';
import { QuoteForm } from './quote-form';
import styles from './order-section.module.css';

export function OrderSection() {
  const email = process.env.AO_CONTACT_EMAIL;
  const phone = process.env.AO_CONTACT_PHONE;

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
              <span>{process.env.AO_CONTACT_ADDRESS || siteConfig.location}</span>
              {email && <a href={`mailto:${email}`}>{email}</a>}
              {phone && <a href={`tel:${phone.replace(/[^+0-9]/g, '')}`}>{phone}</a>}
            </address>
          </div>
          <div id="quote-form" className={styles.quote}>
            {services.map(service => <span id={`quote-${service.slug}`} key={service.slug} aria-hidden="true" />)}
            <h3>Request a quote</h3>
            <div className={styles.form}>
              <QuoteForm deliveryEnabled={Boolean(getRfqEndpoint())} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
