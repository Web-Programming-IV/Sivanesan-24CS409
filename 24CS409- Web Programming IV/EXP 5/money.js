export const paiseToRupees = (paise = 0) => Number(paise) / 100;
export const rupeesToPaise = (rupees) => Math.round(Number(rupees) * 100);
export const formatINR = (paise) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paiseToRupees(paise));
