export const columns = 11;
export const rows = 7;
export const start = 3 * columns + 1;
export const goal = 3 * columns + 9;

// Every move costs one step. The first visit to a cell fixes its shortest path.
export function shortestPath(walls: ReadonlySet<number>) {
  const queue = [start];
  const parent = new Map<number, number>([[start, -1]]);
  for (const cell of queue) {
    if (cell === goal) {
      const path = [];
      for (let at = goal; at !== -1; at = parent.get(at)!) path.push(at);
      return path.reverse();
    }
    const x = cell % columns;
    const adjacent = [cell - columns, cell + columns];
    if (x > 0) adjacent.push(cell - 1);
    if (x < columns - 1) adjacent.push(cell + 1);
    for (const next of adjacent) {
      if (next >= 0 && next < rows * columns && !walls.has(next) && !parent.has(next)) {
        parent.set(next, cell);
        queue.push(next);
      }
    }
  }
  return [];
}

export function sortFrames(values: number[], method: "bubble" | "selection") {
  const bars = [...values];
  const frames = [{ bars: [...bars], swaps: 0, pair: [] as number[] }];
  let swaps = 0;
  function swap(i: number, j: number) {
    [bars[i], bars[j]] = [bars[j], bars[i]];
    swaps++;
  }
  for (let i = 0; i < bars.length - 1; i++) {
    if (method === "bubble") {
      const before = swaps;
      for (let j = 0; j < bars.length - i - 1; j++) {
        if (bars[j] > bars[j + 1]) swap(j, j + 1);
        frames.push({ bars: [...bars], swaps, pair: [j, j + 1] });
      }
      if (before === swaps) break;
    } else {
      let min = i;
      for (let j = i + 1; j < bars.length; j++) {
        const pair = [min, j];
        if (bars[j] < bars[min]) min = j;
        if (j === bars.length - 1 && i !== min) swap(i, min);
        frames.push({ bars: [...bars], swaps, pair });
      }
    }
  }
  return frames;
}
