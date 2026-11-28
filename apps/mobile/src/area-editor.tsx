import { useControls } from './control-styles';
import { usePalette, type Colors } from './design-tokens';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { areaToSquareMetres, squareMetresToArea, validAreaUnit, type AreaUnit } from '../../../packages/domain';
import { todayInKenya } from '../../../packages/domain/land';
import type { MessageKey } from '../../../packages/translations';
import { useApp } from './app-state';
import { DateField } from './date-field';
type Draft = {amount: string; unit: AreaUnit; effectiveDate: string; reason: 'correction' | 'expansion' | 'reduction' | 'partialSale'};
const reasons = ['correction', 'expansion', 'reduction', 'partialSale'] as const;
export function AreaEditor({farmId, plotId, onClose}: {farmId: string; plotId?: string; onClose: () => void}) {
  const controls=useControls(); const colors=usePalette(); const styles=makeStyles(controls,colors);
  const {repo, areaUnit, busy, text, action, sync, setMessage, displayArea} = useApp();
  const farm = plotId ? repo!.plots(farmId).find(row=>row.id===plotId)! : repo!.get(farmId)!;
  const draftKey='draftAreaRevision:'+(plotId??farmId);
  const [draft, setDraft] = useState<Draft>(() => {
    const saved = repo!.meta(draftKey);
    if (saved) {
      try { const value = JSON.parse(saved); if (typeof value.amount === 'string' && typeof value.effectiveDate === 'string' && reasons.includes(value.reason)) return {...value, unit: validAreaUnit(value.unit)}; } catch { /* Retain malformed metadata; offer a fresh form. */ }
    }
    return {amount: (farm.data.kind === 'farm' || farm.data.kind === 'plot') && farm.data.areaM2 !== null ? String(squareMetresToArea(farm.data.areaM2, areaUnit)) : '', unit: areaUnit, effectiveDate: todayInKenya(), reason: 'correction'};
  });
  const [error, setError] = useState<MessageKey | null>(null);
  const update = (value: Partial<Draft>) => {
    const next = {...draft, ...value};
    try {repo!.setMeta(draftKey, JSON.stringify(next)); setDraft(next); setError(null);} catch {setError('error');}
  };
  const save = () => void action(() => {
    const value = Number(draft.amount);
    if (!draft.amount.trim() || !Number.isFinite(value) || value <= 0) {setError('invalidArea'); return;}
    const area = areaToSquareMetres(value, draft.unit);
    if (area > 1e9) {setError('invalidArea'); return;}
    try {
      if(plotId)repo!.revisePlotArea(farmId,plotId,area,draft.effectiveDate,draft.reason);else if(draft.reason !== 'partialSale') repo!.reviseFarmArea(farmId, area, draft.effectiveDate, draft.reason); else throw new Error('AREA_REASON_INVALID');
      repo!.setMeta(draftKey, ''); setMessage('saved'); onClose(); void sync();
    } catch (error) {
      const errors: Record<string, MessageKey> = {PLOT_AREA_EXCEEDS_FARM:'plotAreaExceedsFarm', AREA_DATE_INVALID: 'areaDateInvalid', AREA_REASON_INVALID: 'areaReasonInvalid', AREA_UNCHANGED: 'areaUnchanged'};
      setError(errors[error instanceof Error ? error.message : ''] ?? 'error');
    }
  });
  return <View style={styles.card}>
    <Text style={styles.heading}>{text(plotId?'changePlotArea':'changeArea')}</Text>
    <Text style={styles.body}>{text('currentArea')}: {(farm.data.kind === 'farm' || farm.data.kind === 'plot') ? displayArea(farm.data.areaM2) : text('unknown')}</Text>
    <Text style={styles.label}>{text('newArea')} · {text(draft.unit)}</Text>
    <TextInput accessibilityLabel={text('newArea') + ' ' + text(draft.unit)} editable={!busy} style={styles.input} value={draft.amount} onChangeText={amount => update({amount})} keyboardType="decimal-pad" maxLength={30} />
    <DateField label={text('effectiveDate')} value={draft.effectiveDate} onChange={effectiveDate => update({effectiveDate})} maximum={todayInKenya()} />
    <Text style={styles.body}>{text('areaDateHelp')}</Text>
    <Text style={styles.label}>{text('changeReason')}</Text>
    {reasons.filter(reason => plotId || reason !== 'partialSale').map(reason => <Pressable key={reason} accessibilityRole="radio" accessibilityState={{checked: draft.reason === reason, disabled: busy}} disabled={busy} onPress={() => update({reason})} style={({pressed}) => [styles.choice, draft.reason === reason && styles.selected, pressed && controls.pressed]}><Text style={styles.label}>{draft.reason === reason ? '●  ' : '○  '}{text(reason)}</Text></Pressable>)}
    {draft.reason === 'partialSale' && <Text style={styles.body}>{text('partialSaleHelp')}</Text>}
    {error && <Text accessibilityRole="alert" style={styles.error}>{text(error)}</Text>}
    <Pressable accessibilityRole="button" disabled={busy} onPress={save} style={({pressed}) => [styles.button, busy && controls.disabled, pressed && controls.pressed]}><Text style={styles.buttonText}>{text('saveChanges')}</Text></Pressable>
    <Pressable accessibilityRole="button" disabled={busy} onPress={onClose} style={({pressed}) => [styles.button, controls.secondary, busy && controls.disabled, pressed && controls.pressed]}><Text style={[controls.buttonText, controls.secondaryText]}>{text('cancel')}</Text></Pressable>
  </View>;
}
const makeStyles = (controls:ReturnType<typeof useControls>, colors:Colors) => StyleSheet.create({
  card: {padding: 20, borderRadius: 20, backgroundColor: colors.surface, gap: 14, borderWidth: 1, borderColor: colors.border},
  heading: {fontSize: 23, fontWeight: '700', color: colors.textPrimary}, label: {fontSize: 16, fontWeight: '600', color: colors.textPrimary}, body: {fontSize: 17, lineHeight: 26, color: colors.textSecondary},
  input: controls.input,
  choice: controls.choice, selected: controls.selected,
  button: controls.button, buttonText: controls.buttonText, error: {fontSize: 15, color: colors.danger},
});
