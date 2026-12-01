import Image from 'next/image';
import type { Service } from '@/lib/config';
import styles from './service-card.module.css';

export function ServiceCard({
  service,
  id,
  className,
  sizes,
}: {
  service: Service;
  id?: string;
  className?: string;
  sizes: string;
}) {
  return (
    <article id={id} className={className ? `${styles.card} ${className}` : styles.card}>
      <h3>{service.title}</h3>
      <div className={styles.media}>
        <Image src={service.image} alt={service.imageAlt} fill sizes={sizes} unoptimized />
      </div>
      <div id={`details-${service.slug}`} className={styles.details}>
        <p>{service.summary}</p>
        <ul aria-label="What we supply">
          {service.capabilities.map(item => <li key={item}>{item}</li>)}
        </ul>
        <a className={styles.quote} href={`#quote-${service.slug}`}>Request a quote</a>
      </div>
    </article>
  );
}
