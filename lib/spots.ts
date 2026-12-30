// `spots` is free text typed by the admin ("12", "Poslední 3 místa", "Plno").
// The first number in it, if there is one, is the count of free places.

export const isWorkshopFull = (spots?: string) => {
  if (!spots) return false;
  const s = spots.trim().toLowerCase();
  if (s === 'plno' || s === 'plně obsazeno') return true;
  const count = s.match(/\d+/);
  return count !== null && parseInt(count[0], 10) === 0;
};

export const adjustSpots = (spots: string, delta: number) =>
  spots.replace(/\d+/, (n) => Math.max(0, parseInt(n, 10) + delta).toString());
