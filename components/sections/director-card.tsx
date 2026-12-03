'use client';

import Image from 'next/image';
import type { Director } from '@/lib/config';
import { useViewportEntrance } from '@/lib/use-viewport-entrance';
import styles from './company-sections.module.css';

export function DirectorCard({ name, role, portrait, email, phone, phoneHref }: Director) {
  const card = useViewportEntrance<HTMLLIElement>();

  return (
    <li ref={card} className={styles.director}>
      <div className={styles.portrait}>
        <Image src={portrait} alt="" fill sizes="(max-width: 390px) 78vw, (max-width: 620px) 19rem, (max-width: 1120px) 29vw, 20rem" />
      </div>
      <div className={styles.directorCaption}>
        <h4>{name}</h4>
        <p>{role}</p>
        <address className={styles.directorContact}>
          <a href={`mailto:${email}`}>{email}</a>
          <a href={`tel:${phoneHref}`}>{phone}</a>
        </address>
      </div>
    </li>
  );
}
