'use client';

import Image from 'next/image';
import { useViewportEntrance } from '@/lib/use-viewport-entrance';
import styles from './company-sections.module.css';

export function DirectorCard({ name, role, portrait }: {
  name: string;
  role: string;
  portrait: string;
}) {
  const card = useViewportEntrance<HTMLLIElement>();

  return (
    <li ref={card} className={styles.director}>
      <div className={styles.portrait}>
        <Image src={portrait} alt="" fill sizes="(max-width: 620px) 85vw, 30vw" unoptimized />
      </div>
      <div className={styles.directorCaption}>
        <h4>{name}</h4>
        <p>{role}</p>
      </div>
    </li>
  );
}
