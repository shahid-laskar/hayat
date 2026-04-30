// Lightweight Gregorian → Hijri approximation (±1 day)
// Uses the Umm al-Qura epoch offset method.

const HIJRI_MONTHS = [
  "Muḥarram","Ṣafar","Rabīʿ al-Awwal","Rabīʿ al-Thānī",
  "Jumādā al-Ūlā","Jumādā al-Ākhirah","Rajab","Shaʿbān",
  "Ramaḍān","Shawwāl","Dhu al-Qiʿdah","Dhu al-Ḥijjah",
];

export function toHijri(date: Date): string {
  // JDN of the date
  const Y = date.getFullYear();
  const M = date.getMonth() + 1;
  const D = date.getDate();
  const a = Math.floor((14 - M) / 12);
  const y = Y + 4800 - a;
  const m = M + 12 * a - 3;
  const JDN =
    D +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;

  // Convert JDN to Hijri
  const l  = JDN - 1948440 + 10632;
  const n  = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j  = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
             Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
             Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const hMonth = Math.floor((24 * l3) / 709);
  const hDay   = l3 - Math.floor((709 * hMonth) / 24);
  const hYear  = 30 * n + j - 30;

  return `${hDay} ${HIJRI_MONTHS[hMonth - 1]} ${hYear} AH`;
}
