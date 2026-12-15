export type BodyProfile = {
  age?: number | null; heightCm?: number | null; weightKg?: number | null;
  sex?: 'male' | 'female' | null; waistCm?: number | null; neckCm?: number | null;
  activityFactor?: number | null; calorieIntake?: number | null;
  averageIntake?: number | null; weightChangeKg?: number | null; trackingDays?: number | null;
};
export const activities = [
  { label: 'Sedentary · little exercise', factor: 1.2 },
  { label: 'Light · 1–3 days/week', factor: 1.375 },
  { label: 'Moderate · 3–5 days/week', factor: 1.55 },
  { label: 'Heavy · 6–7 days/week', factor: 1.725 },
  { label: 'Extremely active', factor: 1.9 },
];
export function bodyEstimates(p: BodyProfile | null) {
  if (!p || !p.age || p.age < 18) return { bodyFat: null, bmr: null, tdee: null, deficit: null, monthlyLoss: null, observed: null };
  const { heightCm: h, weightKg: w, waistCm: waist, neckCm: neck } = p;
  const rawFat = p.sex === 'male' && h && waist && neck && waist > neck
    ? 86.010 * Math.log10((waist - neck) / 2.54) - 70.041 * Math.log10(h / 2.54) + 36.76 : null;
  const bodyFat = rawFat !== null && rawFat > 0 && rawFat < 100 ? rawFat : null;
  const bmr = h && w && p.sex ? 10 * w + 6.25 * h - 5 * p.age + (p.sex === 'male' ? 5 : -161) : null;
  const tdee = bmr !== null && p.activityFactor ? bmr * p.activityFactor : null;
  const deficit = tdee !== null && p.calorieIntake != null ? tdee - p.calorieIntake : null;
  const monthlyLoss = deficit !== null ? deficit * 30 / 7700 : null;
  const observed = p.averageIntake != null && p.weightChangeKg != null && p.trackingDays ? p.averageIntake - p.weightChangeKg * 7700 / p.trackingDays : null;
  return { bodyFat, bmr, tdee, deficit, monthlyLoss, observed };
}
