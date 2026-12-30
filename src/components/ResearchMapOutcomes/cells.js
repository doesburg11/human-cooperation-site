// The anchor of one cell of the Experiment Map (process row x world column).
// The front page's research map links each of its cells to this anchor, and
// the Experiment Map puts it on the matching cell.
export function cellId(process, world) {
  return `map-${process}-${world}`;
}
