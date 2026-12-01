'use client';

import { Fragment } from 'react';
import type { CSSProperties } from 'react';
import { useViewportEntrance } from '@/lib/use-viewport-entrance';
import styles from './company-sections.module.css';

export function ScrollStatement({ text }: { text: string }) {
  const statement = useViewportEntrance<HTMLParagraphElement>();
  const words = text.split(' ');

  return (
    <p ref={statement} className={styles.statement}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <Fragment key={index}>
            {index > 0 && ' '}
            <span className={styles.word} style={{ '--word-index': index } as CSSProperties}>{word}</span>
          </Fragment>
        ))}
      </span>
    </p>
  );
}
