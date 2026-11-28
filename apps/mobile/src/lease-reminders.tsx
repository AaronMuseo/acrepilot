import { useEffect, useState } from 'react';
import { AppState, Text, View } from 'react-native';
import { router } from 'expo-router';
import { leaseReminder } from '../../../packages/domain/lease-reminders';
import { todayInKenya } from '../../../packages/domain/land';
import { useApp } from './app-state';
import { Button } from './ui';
import { usePalette, space, type, line, radius, border } from './design-tokens';
export function LeaseReminders(){
 const {repo,text,selectFarm,action,busy}=useApp(); const colors=usePalette();
 const [today,setToday]=useState(todayInKenya);
 useEffect(()=>{const refresh=()=>setToday(todayInKenya());const timer=setInterval(refresh,60000);const listener=AppState.addEventListener('change',state=>{if(state==='active')refresh();});return()=>{clearInterval(timer);listener.remove();};},[]);
 const reminders=repo!.farms().flatMap(farm=>repo!.plots(farm.id).flatMap(plot=>{const reminder=leaseReminder(repo!.tenures(plot.id),today,plot.data.kind==='plot'?plot.data.inactiveSince:undefined);return reminder?[{farm,plot,reminder}]:[];}));
 const label={fontSize:type.body,fontWeight:'600' as const,color:colors.textPrimary};const body={fontSize:type.body,lineHeight:line.body,color:colors.textSecondary};
 return <View style={{padding:space.xl,borderRadius:radius.card,backgroundColor:colors.surface,gap:space.lg,borderWidth:border.hairline,borderColor:colors.border}}>
  <Text accessibilityRole="header" style={{...label,fontSize:type.heading}}>{text('leaseReminders')}</Text>
  <Text style={body}>{text('leaseReminderHelp')}</Text>
  {reminders.map(({farm,plot,reminder})=><View key={plot.id} style={{gap:space.sm,borderTopWidth:border.hairline,borderColor:colors.border,paddingTop:space.md}}>
   <Text style={label}>{farm.data.kind==='farm'?farm.data.name:''} · {plot.data.kind==='plot'?plot.data.name??text('defaultPlot'):text('unknown')}</Text>
   <Text style={{...body,color:colors.warning}}>{text(reminder.kind==='reviewTenure'?'leaseReviewTenure':reminder.kind==='unknownEnd'?'leaseUnknownEnd':reminder.kind==='ended'?'leaseEndedReminder':reminder.kind==='endsToday'?'leaseEndsToday':'leaseEndsSoon')}</Text>
   {'endDate' in reminder&&<Text style={body}>{text('leaseEnd')}: {reminder.endDate}</Text>}
   <Button label={text('leaseReviewPlot')} secondary disabled={busy} onPress={()=>void action(()=>{selectFarm(farm.id);repo!.selectPlot(farm.id,plot.id);router.replace('/farm');})}/>
  </View>)}
  {!reminders.length&&<Text style={body}>{text('noLeaseReminders')}</Text>}
 </View>;
}
