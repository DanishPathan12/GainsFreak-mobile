import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { bodyEstimates, BodyProfile } from './body';

export type BodySnapshot = BodyProfile & { date: string };
type Props = { profile: BodyProfile | null; snapshots: BodySnapshot[]; onEdit: () => void };
const display = (n: number | null, unit = '') => n === null ? '—' : `${Math.round(n).toLocaleString()}${unit}`;

export function BodyDashboard({ profile, snapshots, onEdit }: Props) {
  const e = bodyEstimates(profile);
  const today = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() - 5 + i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const latest = snapshots.filter(s => s.date.startsWith(key) && s.date <= localDate(today)).sort((a, b) => b.date.localeCompare(a.date))[0];
    return { key, label: d.toLocaleString('en', { month: 'short' }).toUpperCase(), fat: latest ? bodyEstimates(latest).bodyFat : null, date: latest?.date };
  });
  const fatMax = Math.max(10, ...months.map(m => m.fat ?? 0));
  const values = [{ label: 'RESTING BMR', value: e.bmr, color: '#718466' }, { label: 'MAINTENANCE', value: e.tdee, color: '#c9f56a' }, { label: 'CURRENT INTAKE', value: profile?.calorieIntake ?? null, color: '#f1bd73' }];
  const maxCalories = Math.max(1, ...values.map(v => v.value ?? 0));
  const weekly = e.deficit === null ? null : e.deficit * 7;
  const magnitude = weekly === null ? 0 : Math.abs(weekly);
  return <>
    <Text style={s.eyebrow}>YOUR BODY & NUTRITION</Text><Text style={s.heading}>Body<Text style={s.accent}>.</Text></Text><Text style={s.subtitle}>A visual look at your saved measurements and energy estimates.</Text>
    <View style={[s.card, s.hero]}><Text style={s.eyebrow}>BODY FAT · US NAVY METHOD</Text><Text style={s.big}>{e.bodyFat === null ? '—' : `${e.bodyFat.toFixed(1)}%`}</Text><View style={s.track}><View style={[s.fill, { width: `${e.bodyFat ?? 0}%`, backgroundColor: '#c9f56a' }]}/></View><View style={s.spread}><Text style={s.small}>0%</Text><Text style={s.small}>100%</Text></View><Text style={s.note}>{profile?.sex === 'female' ? 'This Navy estimate uses the male equation; the female equation requires a hip measurement.' : 'Male estimate from height, waist and neck. Measure after a normal exhale.'}</Text></View>
    <View style={s.section}><Text style={s.eyebrow}>LATEST SAVED MEASUREMENT EACH MONTH</Text><Text style={s.title}>Body fat over 6 months</Text></View>
    <View style={s.card}><View style={s.spread}><Text style={s.small}>BODY FAT %</Text><Text style={s.small}>SCALE 0–{Math.ceil(fatMax)}%</Text></View><View style={s.columns}>{months.map(m => <View key={m.key} style={s.column} accessibilityLabel={`${m.label}: ${m.fat === null ? 'no measurement' : `${m.fat.toFixed(1)} percent on ${m.date}`}`}><Text style={s.barValue}>{m.fat === null ? '—' : m.fat.toFixed(1)}</Text><View style={s.barArea}><View style={[s.bar, { height: m.fat === null ? 2 : `${Math.max(2, m.fat / Math.ceil(fatMax) * 100)}%`, backgroundColor: m.fat === null ? '#465041' : '#c9f56a' }]}/></View><Text style={s.small}>{m.label}</Text></View>)}</View><Text style={s.note}>Save your profile as measurements change to build this history. Empty months have no saved measurement.</Text></View>
    <View style={s.section}><Text style={s.eyebrow}>ESTIMATED KCAL / DAY</Text><Text style={s.title}>Your calorie picture</Text></View><View style={s.card}>{values.map(v => <View key={v.label} style={s.compare}><View style={s.spread}><Text style={s.label}>{v.label}</Text><Text style={s.value}>{display(v.value, ' kcal')}</Text></View><View style={s.track}><View style={[s.fill, { width: `${v.value === null ? 0 : v.value / maxCalories * 100}%`, backgroundColor: v.color }]}/></View></View>)}<Text style={s.note}>BMR is energy used at rest. Maintenance uses your activity level, including exercise. Intake is the daily amount saved in your profile.</Text></View>
    <View style={s.section}><Text style={s.eyebrow}>PROJECTED FROM CURRENT DAILY VALUES</Text><Text style={s.title}>Weekly calorie balance</Text></View><View style={s.card}><Text style={s.balance}>{weekly === null ? '—' : `${display(magnitude)} kcal`}</Text><Text style={s.label}>{weekly === null ? 'ADD MAINTENANCE AND INTAKE' : weekly > 0 ? 'ESTIMATED WEEKLY DEFICIT' : weekly < 0 ? 'ESTIMATED WEEKLY SURPLUS' : 'ESTIMATED MAINTENANCE'}</Text><View style={[s.track, { marginTop: 18 }]}><View style={[s.fill, { width: `${weekly === null ? 0 : Math.min(100, magnitude / (Math.max(1, (e.tdee ?? 0) * 7)) * 100)}%`, backgroundColor: weekly !== null && weekly < 0 ? '#f1bd73' : '#c9f56a' }]}/></View><Text style={s.note}>Daily difference × 7. This is a projection, not a record of food eaten. {weekly !== null ? `Roughly ${Math.abs(weekly / 7700).toFixed(2)} kg per week or ${Math.abs(weekly / 7 * 30 / 7700).toFixed(2)} kg per 30 days in fat-equivalent ${weekly < 0 ? 'gain' : 'loss'}; actual changes vary.` : ''}</Text></View>
    <View style={s.section}><Text style={s.eyebrow}>BASED ON TRACKED WEIGHT CHANGE</Text><Text style={s.title}>Observed maintenance</Text></View><View style={s.card}><Text style={s.balance}>{display(e.observed, ' kcal/day')}</Text><Text style={s.note}>From average intake and weight change over your saved tracking period. Use weekly average weights over 3–4 weeks.</Text></View>
    <Text style={[s.note, { marginVertical: 18 }]}>Estimates are for adults. Complete your profile to unlock the charts.</Text><Pressable accessibilityRole="button" onPress={onEdit} style={s.button}><Text style={s.buttonText}>EDIT PROFILE  →</Text></Pressable>
  </>;
}
function localDate(d: Date) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
const s = StyleSheet.create({
  eyebrow: { color: '#9da598', fontSize: 10, fontWeight: '800', letterSpacing: 1.3 }, heading: { color: '#f4f4ee', fontSize: 34, fontWeight: '800', marginTop: 10 }, accent: { color: '#c9f56a' }, subtitle: { color: '#989d94', fontSize: 14, lineHeight: 22, marginTop: 10 },
  card: { backgroundColor: '#1b1f1a', borderColor: '#30372c', borderWidth: 1, borderRadius: 16, padding: 18 }, hero: { marginTop: 24, backgroundColor: '#22291e' }, big: { color: '#f4f4ee', fontSize: 38, fontWeight: '800', marginVertical: 14 }, section: { marginTop: 30, marginBottom: 14 }, title: { color: '#f4f4ee', fontSize: 22, fontWeight: '800', marginTop: 6 },
  track: { height: 9, borderRadius: 6, overflow: 'hidden', backgroundColor: '#353e31', marginTop: 9 }, fill: { height: '100%', borderRadius: 6 }, spread: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }, small: { color: '#899485', fontSize: 9, fontWeight: '700', marginTop: 7 }, note: { color: '#989d94', fontSize: 12, lineHeight: 19, marginTop: 14 },
  columns: { flexDirection: 'row', height: 166, marginTop: 15, justifyContent: 'space-between', gap: 5 }, column: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' }, barArea: { width: '100%', height: 125, alignItems: 'center', justifyContent: 'flex-end', borderBottomWidth: 1, borderBottomColor: '#465041' }, bar: { width: '55%', maxWidth: 30, borderTopLeftRadius: 5, borderTopRightRadius: 5 }, barValue: { color: '#f4f4ee', fontSize: 10, marginBottom: 5 }, compare: { marginBottom: 20 }, label: { color: '#a6ada1', fontSize: 10, fontWeight: '800', letterSpacing: 0.7 }, value: { color: '#f4f4ee', fontSize: 13, fontWeight: '800' }, balance: { color: '#f4f4ee', fontSize: 27, fontWeight: '800', marginBottom: 7 }, button: { padding: 17, borderColor: '#40483b', borderWidth: 1, borderRadius: 12, alignItems: 'center', backgroundColor: '#282e25' }, buttonText: { color: '#f2f1eb', fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
});
