// Both maps share the research directions and their world axes. The legacy
// goal row studied genetic evolution plus individual learning; it belongs to
// that sub-goal now, not to the new three-process main goal.
export const WORLDS = [
  ['s', 'Simple worlds', 'Moran, matrix games'],
  ['e', 'Ecological worlds', 'Space, resources'],
  ['p', 'PredPreyGrass', 'Main world'],
];

export const PROCESSES = [
  {id: 'evo', category: 'Nature', label: 'Genetic evolution', topics: {
    s: ['Moran models', 'Nowak mechanisms'],
    e: ['Spatial models', 'Helping, hunting'],
    p: ['Evolved cooperation', 'Food gifts, grazing restraint'],
  }},
  {id: 'learn', category: 'Nurture', label: 'Individual learning', topics: {
    s: ['Dilemma games', 'Prisoner’s Dilemma'],
    e: ['Grid dilemmas', 'Cleanup, Harvest'],
    p: ['Learned cooperation', 'Deer, stag hunt'],
  }},
  {id: 'culture', category: 'Nurture', label: 'Cultural learning', topics: {
    s: ['Cultural transmission', 'Boyd models, copying'],
    e: ['Cultural cooperation', 'Grass commons, imitation'],
    p: ['Social learning', 'Transfer of acquired behavior'],
  }},
  {id: 'both', category: 'Nature + Nurture', label: 'Genetic evolution + individual learning', topics: {
    s: ['Search and cooperation', 'Hinton and Nowlan'],
    e: ['Survival and care', 'Ackley and Littman'],
    p: ['Nature and nurture', 'Body traits, cooperation'],
  }},
  {id: 'learnculture', category: 'Nurture', label: 'Individual learning + cultural learning', topics: {
    s: ['Cultural accumulation', 'Innovation and imitation'],
    e: ['Cumulative strategies', 'Social and individual learning'],
    p: ['Cumulative cooperation', 'Fixed biological architecture'],
  }},
  {id: 'combined', category: 'Nature + Nurture', label: 'Genetic evolution + individual learning + cultural learning', topics: {
    s: ['Gene–culture interaction', 'Three-process models'],
    e: ['Adaptive organization', 'Genes, learning and culture'],
    p: ['Main goal', 'Stable and increasingly complex cooperation'],
  }},
];

export function processForEntry(entry) {
  return entry.process === 'goal' ? 'both' : entry.process;
}

export function cellId(process, world) {
  return `map-${process}-${world}`;
}
