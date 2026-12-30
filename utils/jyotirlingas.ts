export const JYOTIRLINGAS = [
  'somnath',
  'mallikarjuna',
  'mahakaleshwar',
  'omkareshwar',
  'kedarnath',
  'bhimashankar',
  'kashi-vishwanath',
  'trimbakeshwar',
  'vaidyanath',
  'nageshwar',
  'rameshwar',
  'grishneshwar'
];

export function jyotirlingaLabel(name: string) {
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
