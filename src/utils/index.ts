export function formatNumber(num: number) {
  if (num === null || isNaN(num)) return "0.00";
  num = Math.max(0, num); // Ensure non-negative
  if (num < 1000) return num.toFixed(2);
  const units = [
    "",
    "K",
    "M",
    "B",
    "T",
    "Qa",
    "Qi",
    "Sx",
    "Sp",
    "Oc",
    "No",
    "Dec",
  ];
  const exponent = Math.floor(Math.log10(num) / 3);
  const value = num / Math.pow(1000, exponent);
  return `${value.toFixed(2)}${units[exponent]}`;
}
