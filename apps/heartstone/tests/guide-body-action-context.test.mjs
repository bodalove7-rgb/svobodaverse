import test from 'node:test';
import assert from 'node:assert/strict';
import {guideBodyAction} from '../lib/guide-body-action.mjs';
import {BODY_CATALOG as C} from '../lib/body-guide-catalog.mjs';
const study=(id,side='right')=>({schema:'svobodaverse-current-study/1',kind:'point',id,side,sourceVersion:C.version,viewMode:'scientific'});
const action=studies=>({schema:'svobodaverse-guide-body-action/1',action:'focus-points',studies});
test('server validates body action and labels it app-reported, not observed',()=>{const result=guideBodyAction(action([study('LU9'),study('LU5'),study('LU7')]));assert.equal(result.studies.length,3);assert.match(result.boundary,/cannot observe/);});
test('server rejects duplicated, mixed, nonexistent and excessive points',()=>{for(const studies of [[study('LU9'),study('LU9')],[study('LU9'),study('LI5')],[study('LU9'),study('LU5','left')],[study('LU99')],[study('LU1'),study('LU2'),study('LU3'),study('LU4')]])assert.throws(()=>guideBodyAction(action(studies)));});

test('point card presence is bounded to matching reported targets, never a visibility claim',()=>{
 const studies=[study('LU9'),study('LU5'),study('LU7')],rows=studies.map(({id,side})=>({id,side}));
 const result=guideBodyAction({...action(studies),cards:{scope:'group-card-presence/1',body:rows,dock:rows}});
 assert.deepEqual(result.cards.body,rows);assert.match(result.boundary,/does not imply expanded state or on-screen visibility/);
 assert.throws(()=>guideBodyAction({...action(studies),cards:{scope:'group-card-presence/1',body:[...rows.slice(0,2),{id:'LU8',side:'right'}]}}));
 assert.throws(()=>guideBodyAction({...action([study('LU9')]),cards:{scope:'group-card-presence/1',body:[rows[0]]}}));
});
