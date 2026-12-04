import type { GuideBlock } from '@/lib/guides';
import styles from './guides.module.css';

type Example = Extract<GuideBlock, { kind: 'takuzu' | 'tectonic' }>;

/**
 * Une position d'exemple, dessinée en HTML : lisible sans JavaScript, par un
 * lecteur d'écran (chaque case a son libellé) comme par un robot.
 */
export function GuideExample({ block }: { block: Example }) {
  const width = block.rows[0].length;
  const cells = block.rows.join('').split('');
  const regionOf = (i: number) =>
    block.kind === 'tectonic' ? block.regions[Math.floor(i / width)][i % width] : null;

  return (
    <figure className={styles.example}>
      <div
        className={`${styles.board} ${block.kind === 'tectonic' ? styles.tectonic : styles.takuzu}`}
        style={{ gridTemplateColumns: `repeat(${width}, var(--cell))` }}
        role="img"
        aria-label={`${block.caption} — ${block.rows.map((row) => row.replace(/\./g, '·')).join(' / ')}`}
      >
        {cells.map((value, i) => {
          const classes = [styles.cell];
          if (block.deduced.includes(i)) classes.push(styles.deduced);
          if (value === '.') classes.push(styles.empty);
          if (block.kind === 'tectonic') {
            const r = Math.floor(i / width);
            const c = i % width;
            const here = regionOf(i);
            if (c + 1 < width && regionOf(i + 1) !== here) classes.push(styles.wallRight);
            if (r + 1 < block.rows.length && regionOf(i + width) !== here) classes.push(styles.wallBottom);
          }
          return (
            <span key={i} className={classes.join(' ')} aria-hidden="true">
              {value === '.' ? '' : value}
            </span>
          );
        })}
      </div>
      <figcaption>{block.caption}</figcaption>
    </figure>
  );
}
