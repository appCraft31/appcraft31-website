'use client';

import { useState } from 'react';
import styles from './guides.module.css';

import { PRINTABLE_SIZES, type PrintablePuzzle } from './printable';

const COUNTS = [2, 4, 6];

export interface PrintableLabels {
  size: string;
  count: string;
  generate: string;
  generating: string;
  print: string;
  grid: string;
  solutions: string;
  solutionOf: string;
  footer: string;
}

/**
 * Générateur de grilles à imprimer.
 *
 * La page arrive avec une série déjà calculée au build (`initial`), visible et
 * imprimable sans JavaScript. Le bouton « Nouvelles grilles » charge le moteur
 * du jeu web (`/play/binero/js/engine.js`, le portage exact de l'app) et en
 * fabrique d'autres, chacune vérifiée à solution unique.
 */
export function TakuzuPrintable({
  initial,
  initialSize,
  labels,
}: {
  initial: PrintablePuzzle[];
  initialSize: number;
  labels: PrintableLabels;
}) {
  const [size, setSize] = useState(initialSize);
  const [count, setCount] = useState(initial.length);
  const [puzzles, setPuzzles] = useState(initial);
  const [busy, setBusy] = useState(false);

  async function generate(nextSize = size, nextCount = count) {
    setBusy(true);
    try {
      const engine = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ '/play/binero/js/engine.js' as string);
      const difficulty = PRINTABLE_SIZES.find((entry) => entry.size === nextSize)!.difficulty;
      const next: PrintablePuzzle[] = [];
      for (let i = 0; i < nextCount; i++) {
        next.push(engine.generateFree(difficulty));
        // Laisse respirer l'interface entre deux grilles (14×14 : quelques dizaines de ms).
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
      setPuzzles(next);
      try {
        window.va?.('event', { name: 'printable_generate', data: { game: 'takuzu', size: nextSize, count: nextCount } });
      } catch {
        /* La mesure ne doit rien bloquer. */
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.printable}>
      <div className={`${styles.controls} ${styles.noPrint}`}>
        <label>
          {labels.size}
          <select
            value={size}
            onChange={(event) => {
              const next = Number(event.target.value);
              setSize(next);
              generate(next, count);
            }}
          >
            {PRINTABLE_SIZES.map((entry) => (
              <option key={entry.size} value={entry.size}>
                {entry.size}×{entry.size}
              </option>
            ))}
          </select>
        </label>
        <label>
          {labels.count}
          <select
            value={count}
            onChange={(event) => {
              const next = Number(event.target.value);
              setCount(next);
              generate(size, next);
            }}
          >
            {COUNTS.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => generate()} disabled={busy}>
          {busy ? labels.generating : labels.generate}
        </button>
        <button type="button" className={styles.primary} onClick={() => window.print()}>
          {labels.print}
        </button>
      </div>

      <div className={styles.sheet} aria-live="polite">
        {puzzles.map((puzzle, index) => (
          <PrintGrid key={`g${index}-${puzzle.givens.join('')}`} puzzle={puzzle} title={`${labels.grid} ${index + 1}`} />
        ))}
      </div>
      <p className={styles.sheetFooter}>{labels.footer}</p>

      <div className={styles.solutions}>
        <h2 className={styles.solutionsTitle}>{labels.solutions}</h2>
        <div className={styles.sheet}>
          {puzzles.map((puzzle, index) => (
            <PrintGrid
              key={`s${index}-${puzzle.givens.join('')}`}
              puzzle={puzzle}
              title={labels.solutionOf.replace('{n}', String(index + 1))}
              solved
              small
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PrintGrid({
  puzzle,
  title,
  solved = false,
  small = false,
}: {
  puzzle: PrintablePuzzle;
  title: string;
  solved?: boolean;
  small?: boolean;
}) {
  const n = puzzle.size;
  return (
    <figure className={`${styles.printGrid} ${small ? styles.small : ''}`}>
      <figcaption>{title}</figcaption>
      <table style={{ ['--n' as string]: n }}>
        <tbody>
          {Array.from({ length: n }, (_, r) => (
            <tr key={r}>
              {Array.from({ length: n }, (_, c) => {
                const given = puzzle.givens[r * n + c];
                const value = solved ? puzzle.solution[r * n + c] : given;
                return (
                  <td key={c} className={solved && given < 0 ? styles.filled : undefined}>
                    {value >= 0 ? value : ''}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
