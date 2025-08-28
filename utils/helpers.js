function calculateStartingPoints(difference) {
  if (difference >= 650 && difference <= 699) return 6.5;
  if (difference >= 600 && difference <= 649) return 6;
  if (difference >= 550 && difference <= 599) return 5.5;
  if (difference >= 500 && difference <= 549) return 5;
  if (difference >= 450 && difference <= 499) return 4.5;
  if (difference >= 400 && difference <= 449) return 4;
  if (difference >= 350 && difference <= 399) return 3.5;
  if (difference >= 300 && difference <= 349) return 3;
  if (difference >= 250 && difference <= 299) return 2.5;
  if (difference >= 200 && difference <= 249) return 2;
  if (difference >= 150 && difference <= 199) return 1.5;
  if (difference >= 100 && difference <= 149) return 1;
  if (difference >= 50 && difference <= 99) return 0.5;
  if (difference >= 0 && difference <= 49) return 0;
  return 0; // catch-all fallback
}
module.exports = { calculateStartingPoints };