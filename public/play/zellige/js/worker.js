/**
 * Génération hors du fil principal, comme l'isolate de l'app : une 12×12 se
 * compte en centaines de millisecondes, et la page se figerait sans cela.
 */
import { generateDaily } from './engine.js';

self.onmessage = ({ data }) => {
  const puzzle = generateDaily(data.dayKey);
  self.postMessage({ id: data.id, puzzle });
};
