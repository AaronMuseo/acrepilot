import type { TenureData } from '../contracts';
export type LeaseReminder={kind:'endingSoon'|'endsToday'|'ended';endDate:string;days:number}|{kind:'unknownEnd'|'reviewTenure'};
/** Same-day observations have no reliable order: ask for review instead of guessing. */
export function leaseReminder(rows:ReadonlyArray<{data:TenureData}>,today:string,inactiveSince?:string):LeaseReminder|null {
 if(inactiveSince && inactiveSince<=today)return null;
 const eligible=rows.filter(r=>r.data.observedDate<=today);
 if(!eligible.length)return null;
 const latest=eligible.reduce((date,r)=>r.data.observedDate>date?r.data.observedDate:date,'');
 const current=eligible.filter(r=>r.data.observedDate===latest);
 if(current.length!==1)return {kind:'reviewTenure'};
 const data=current[0].data;
 if(data.tenureType!=='leased')return null;
 if(!data.leaseEnd)return {kind:'unknownEnd'};
 const days=Math.round((Date.parse(data.leaseEnd+'T00:00:00Z')-Date.parse(today+'T00:00:00Z'))/86400000);
 if(days>30)return null;
 return {kind:days<0?'ended':days===0?'endsToday':'endingSoon',endDate:data.leaseEnd,days};
}
