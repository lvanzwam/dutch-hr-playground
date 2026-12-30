import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const game=fs.readFileSync(new URL('../js/game.js',import.meta.url),'utf8');
const phaser=fs.readFileSync(new URL('../js/phaser.min.js',import.meta.url),'utf8');
for(const script of [game,phaser])new vm.Script(script);
const core=game.split('// Original one-shot Foley')[0];
const context=vm.createContext({});
vm.runInContext(core,context);
const result=vm.runInContext(`(()=>{
const complete={profile:true,contract:'T04-A',approver:'Daniel',written:true,cao:true,leave:20,calculated:true,pay:'T06-A',salaryApproved:'T06-A',market:true,band:true,route:true,conditional:true,plan:'T08-A',tax:'T09-A',relocation:2000,relocationDecision:'moving'};
return {empty:audit({}).clear,complete:audit(complete).clear,
salaryMissing:audit({...complete,salaryApproved:null}).clear,
workMissing:audit({...complete,route:false}).clear,
taxPromise:audit({...complete,misled:true}).clear,
leaveInvalid:audit({...complete,leave:18}).clear,
permanent:audit({...complete,contract:'T04-B',approver:'Leadership'}).clear,
sixMonth:audit({...complete,contract:'T04-C',relocationDecision:'housing'}).clear,
wrongProbation:classify('T04-E'),wrongLeave:classify('T04-F'),
unknown:classify('UNKNOWN'),
baseGap:4523-4400,
allRoutesValid:Object.values(routes).every(r=>CHAPTER.scenes[r.from]&&CHAPTER.scenes[r.to])}})()`,context);
assert.equal(result.empty,false);
for(const k of ['complete','permanent','sixMonth','allRoutesValid'])assert.equal(result[k],true,k);
for(const k of ['salaryMissing','workMissing','taxPromise','leaveInvalid'])assert.equal(result[k],false,k);
assert.equal(result.wrongProbation,'Incorrect');assert.equal(result.wrongLeave,'Incorrect');assert.equal(result.unknown,'Pending');assert.equal(result.baseGap,123);
console.log('PASS: JS syntax, route references, offer audit gates, contract alternatives, classifications, salary gap.');

const saves=vm.runInContext(`(()=>{
const f={history:['T01'],log:[{id:'T04-A',scene:'CH01-04',label:'a',result:'Correct',reply:'b'}],mail:[],fixes:[],modulesSeen:[0],coins:10,advised:{}};
const read=(change={},top={})=>readSave(JSON.stringify({version:SAVE_VERSION,id:'CH01-05',f:{...f,...change},...top}));
return {valid:read()?.f.coins===10&&read().id==='CH01-05',pending:read({pending:'T06-A',pay:'T06-A',salaryApproved:'T06-A'})!==null,
missing:readSave(null),empty:readSave(''),damaged:readSave('{"version":1,'),notObject:readSave('[]'),
outdated:read({},{version:0}),unknownScene:read({},{id:'CH09-01'}),inheritedScene:read({},{id:'toString'}),noCase:read({},{f:null}),
noLog:read({log:undefined}),badLog:read({log:[null]}),badCoins:read({coins:'10'}),badTerms:read({contract:'T04-Z'}),
badPay:read({salaryApproved:'T06-A'}),badQuest:read({berlinQuest:'x'}),unearnedSignature:read({signed:true}),unsignedEnd:read({},{id:'CH01-11'})}})()`,context);
const {valid,pending,...rejected}=saves;
assert.equal(valid,true);assert.equal(pending,true);
for(const [k,v] of Object.entries(rejected))assert.equal(v,null,k);
console.log('PASS: saved progress is restored; missing, damaged and outdated saves are ignored.');

const assets=['art/alex.webp','art/alex-wide.webp','art/sophie.webp','art/meeting-room.webp','art/office.webp','art/player.webp','fonts/DMSans.woff2'];
for (const path of assets) assert.ok(fs.statSync(new URL('../assets/'+path,import.meta.url)).size>0,path);
const refs=[...game.matchAll(/assets\/art\/[a-zA-Z0-9_.-]+\.webp/g)].map(m=>m[0]);
for(const path of refs)assert.ok(fs.existsSync(new URL('../'+path,import.meta.url)),path);
console.log('PASS: all seven local asset files present.');
