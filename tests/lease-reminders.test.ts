import {test} from 'node:test';
import assert from 'node:assert/strict';
import {leaseReminder} from '../packages/domain/lease-reminders';
import type {TenureData} from '../packages/contracts';
const record=(end:string|null,observedDate='2026-11-20',tenureType:TenureData['tenureType']='leased')=>({data:{kind:'tenure',farmId:'farm',plotId:'plot',observedDate,tenureType,leaseStart:null,leaseEnd:end,notes:'',source:'self_reported'} as TenureData});
test('lease reminders handle inclusive 30-day window, today, expiry, leap day and unknown end',()=>{
 assert.equal(leaseReminder([record('2026-12-20')],'2026-11-20')?.kind,'endingSoon');
 assert.equal(leaseReminder([record('2026-12-21')],'2026-11-20'),null);
 assert.equal(leaseReminder([record('2026-11-20')],'2026-11-20')?.kind,'endsToday');
 assert.equal(leaseReminder([record('2026-11-19')],'2026-11-20')?.kind,'ended');
 assert.deepEqual(leaseReminder([record('2028-03-01','2028-02-28')],'2028-02-28'),{kind:'endingSoon',endDate:'2028-03-01',days:2});
 assert.equal(leaseReminder([record(null)],'2026-11-20')?.kind,'unknownEnd');assert.equal(leaseReminder([],'2026-11-20'),null);
});
test('lease reminders ignore superseded and future tenure and do not guess same-day order',()=>{
 const old=record('2026-11-01','2026-10-01'),renewed=record('2027-01-01');
 assert.equal(leaseReminder([old,renewed],'2026-11-20'),null);assert.equal(leaseReminder([renewed,old],'2026-11-20'),null);
 assert.equal(leaseReminder([old,record(null,'2026-11-20','owned')],'2026-11-20'),null);
 assert.equal(leaseReminder([old,record(null,'2026-11-20','unknown')],'2026-11-20'),null);
 assert.equal(leaseReminder([old,record('2027-01-01','2026-11-21')],'2026-11-20')?.kind,'ended');
 assert.equal(leaseReminder([old,record('2026-12-01'),record(null,'2026-11-20','owned')],'2026-11-20')?.kind,'reviewTenure');
});
test('inactive plots have no lease reminders while earlier dates remain eligible',()=>{
 const rows=[record('2026-12-01')];
 assert.equal(leaseReminder(rows,'2026-11-20','2026-11-20'),null);
 assert.equal(leaseReminder(rows,'2026-11-20','2026-11-19'),null);
 assert.equal(leaseReminder(rows,'2026-11-20','2026-11-21')?.kind,'endingSoon');
 assert.equal(leaseReminder(rows,'2026-11-20')?.kind,'endingSoon');
});
