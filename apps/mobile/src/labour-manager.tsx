import { z } from 'zod';
import { Button } from './ui';
import { usePalette, space, type, line, radius, border } from './design-tokens';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { labourSchema, type LabourData } from '../../../packages/contracts';
import { useApp } from './app-state';
import { makeControls } from './control-styles';
type Draft=Pick<LabourData,'name'|'availability'|'plotIds'|'notes'|'skills'> & {count:string};
const draftSchema=labourSchema.pick({name:true,availability:true,plotIds:true,skills:true,notes:true}).extend({name:labourSchema.shape.name.min(0),count:z.string().max(6)});
const fresh=():Draft=>({name:'',availability:'unknown',plotIds:[],notes:'',skills:'',count:''});
export function LabourManager({farmId}:{farmId:string}){
 const colors = usePalette(); const controls = makeControls(colors);

 const {repo,text,busy,action,sync,setMessage}=useApp();const [editing,setEditing]=useState<string|null>(null);const [draft,setDraft]=useState<Draft>(fresh);const [error,setError]=useState<'labourNameInvalid'|'labourCountInvalid'|null>(null);
 const key=(id:string)=>'draftLabour:'+farmId+':'+id;
 const begin=(id:string,data?:LabourData)=>{let next:Draft=data?{name:data.name,availability:data.availability,plotIds:data.plotIds,notes:data.notes,skills:data.skills,count:data.workerCount===null?'':String(data.workerCount)}:fresh();try{const saved=draftSchema.safeParse(JSON.parse(repo!.meta(key(id))??'null'));if(saved.success)next=saved.data;}catch{}setDraft(next);setEditing(id);setError(null);};
 const update=(values:Partial<Draft>)=>{const next={...draft,...values};try{repo!.setMeta(key(editing!),JSON.stringify(next));setDraft(next);setError(null);}catch{setMessage('error');}};
 const label={fontSize:type.body,fontWeight:'600' as const,color:colors.textPrimary};const body={fontSize:type.body,lineHeight:line.body,color:colors.textSecondary};
 const button = (title: string, onPress: () => void, secondary = false) => <Button label={title} onPress={onPress} secondary={secondary} disabled={busy} />;
 const plots=repo!.plots(farmId),rows=repo!.labour(farmId);
 const plotName=(id:string)=>{const plot=plots.find(r=>r.id===id);return plot?.data.kind==='plot'?plot.data.name??text('defaultPlot'):text('unknown');};
 return <View style={{padding:space.xl,borderRadius:radius.card,backgroundColor:colors.surface,gap:space.lg,borderWidth:border.hairline,borderColor:colors.border}}>
  <Text style={{...label,fontSize:type.heading}}>{text('labourHeading')}</Text>
  {button(text('addLabour'),()=>begin('new'))}
  {editing&&<View style={{gap:space.lg}}>
   <Text style={body}>{text('labourHelp')}</Text>
   <Text style={label}>{text('labourName')}</Text><TextInput style={controls.input} accessibilityLabel={text('labourName')} editable={!busy} maxLength={100} value={draft.name} onChangeText={name=>update({name})}/>
   {([{field:'availability',label:'labourAvailability',options:['unknown','available','unavailable','seasonal']}] as const).map(group=><View key={group.field} style={{gap:space.sm}}><Text style={label}>{text(group.label)}</Text>{group.options.map(value=><Pressable key={value} accessibilityRole="radio" accessibilityLabel={text(group.label)+': '+text(value)} accessibilityState={{checked:draft[group.field]===value,disabled:busy}} disabled={busy} onPress={()=>update({[group.field]:value})} style={({pressed})=>[controls.choice,draft[group.field]===value&&controls.selected,pressed&&controls.pressed]}><Text style={label}>{draft[group.field]===value?'●  ':'○  '}{text(value)}</Text></Pressable>)}</View>)}
   <Text style={label}>{text('workerCount')}</Text><Text style={body}>{text('workerCountHelp')}</Text><TextInput style={controls.input} accessibilityLabel={text('workerCount')} editable={!busy} keyboardType="number-pad" maxLength={6} value={draft.count} onChangeText={count=>update({count})}/>
   <Text style={label}>{text('storagePlots')}</Text>{plots.map(plot=><Pressable key={plot.id} accessibilityRole="checkbox" accessibilityLabel={plotName(plot.id)} accessibilityState={{checked:draft.plotIds.includes(plot.id),disabled:busy}} disabled={busy} onPress={()=>update({plotIds:draft.plotIds.includes(plot.id)?draft.plotIds.filter(id=>id!==plot.id):[...draft.plotIds,plot.id]})} style={({pressed})=>[controls.choice,draft.plotIds.includes(plot.id)&&controls.selected,pressed&&controls.pressed]}><Text style={label}>{draft.plotIds.includes(plot.id)?'☑  ':'☐  '}{plotName(plot.id)}</Text></Pressable>)}
   <Text style={label}>{text('labourSkills')}</Text><TextInput style={[controls.input,{minHeight:90,textAlignVertical:'top'}]} accessibilityLabel={text('labourSkills')} multiline editable={!busy} maxLength={500} value={draft.skills} onChangeText={skills=>update({skills})}/>
   <Text style={label}>{text('labourNotes')}</Text><TextInput style={[controls.input,{minHeight:90,textAlignVertical:'top'}]} accessibilityLabel={text('labourNotes')} multiline editable={!busy} maxLength={500} value={draft.notes} onChangeText={notes=>update({notes})}/>
   {error&&<Text accessibilityRole="alert" style={{fontSize:type.body,color:colors.danger}}>{text(error)}</Text>}
   {button(text('saveChanges'),()=>void action(()=>{if(!draft.name.trim()){setError('labourNameInvalid');return;}const count=draft.count.trim();if(count&&(!/^\d+$/.test(count)||Number(count)>100000)){setError('labourCountInvalid');return;}const {count:_,...values}=draft;repo!.saveLabour(farmId,{...values,workerCount:count?Number(count):null},editing==='new'?undefined:editing);repo!.setMeta(key(editing),'');setEditing(null);setMessage('saved');void sync();}))}
   {button(text('cancel'),()=>setEditing(null),true)}
  </View>}
  {(editing || rows.length > 0) && <Text style={body}>{text('labourSelfReported')}</Text>}
  {rows.map(record=><View key={record.id} style={{gap:space.sm,paddingVertical:space.md,borderTopWidth:border.hairline,borderColor:colors.border}}><Text style={label}>{record.data.name}</Text><Text style={body}>{text(record.data.availability)}</Text>
   <Text style={body}>{text('workerCount')}: {record.data.workerCount??text('unknown')}</Text><Text style={body}>{record.data.plotIds.length?text('storagePlots')+': '+record.data.plotIds.map(plotName).join(', '):text('storageUnlinked')}</Text>{!!record.data.skills&&<Text style={body}>{text('labourSkills')}: {record.data.skills}</Text>}{!!record.data.notes&&<Text style={body}>{record.data.notes}</Text>}
   <Text style={label}>{text(repo!.pending().some(r=>r.record_id===record.id&&r.failure)?'attention':repo!.pending().some(r=>r.record_id===record.id)?'pending':'synced')}</Text>
   {button(text('editLabour')+' · '+record.data.name,()=>begin(record.id,record.data),true)}
  </View>)}
  {!rows.length&&<Text style={body}>{text('noLabour')}</Text>}
 </View>;
}
