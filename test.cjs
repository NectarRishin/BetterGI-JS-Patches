const fs=require('fs'),assert=require('assert/strict')
const s=fs.readFileSync(__dirname+'/dist/角色养成一条龙（元素石版）/main.js','utf8').replace(/\r\n/g,'\n')
const files={'completed_tasks.json':'{"legacy":1}'}
const file={isFolder:()=>false,readText:k=>files[k],writeText:(k,v)=>files[k]=v,writeTextSync:(k,v)=>{files[k]=v;return true},readTextSync:k=>files[k]}
const run=new Function('file','settings','genshin','sleep','requireOk','log',s.slice(s.indexOf('async function account()'),s.indexOf('return a;',s.indexOf('async function account()'))+9)+'}\nconst bgiGemUpgrade={account};\n'+s.slice(s.indexOf('let COMPLETED_TASKS_FILE'),s.indexOf('\n}',s.indexOf('async function addCompletedTask'))+2)+s.slice(s.indexOf('async function isTaskCompleted'),s.indexOf('\n}',s.indexOf('async function isTaskCompleted'))+2)+';return {bindCompletionFile,addCompletedTask,isTaskCompleted}')
async function open(id,clear=false){let t=run(file,{ifClearLog:clear},{uid:()=>id,returnMainUi(){}},()=>{},x=>assert(x),console);await t.bindCompletionFile();return t}
;(async()=>{
for(let id of ['111111111','222222222']){
let t=await open(id)
for(let k of ['boss','talent','wepon']){
assert.equal(await t.isTaskCompleted(k,'X',[46]),false)
await t.addCompletedTask(k,'X',[46])
assert(await t.isTaskCompleted(k,'X',[46]))
assert(!await t.isTaskCompleted(k,'X',[47]))
}}
assert(!await (await open('111111111',true)).isTaskCompleted('boss','X',[46]))
assert(await (await open('222222222')).isTaskCompleted('boss','X',[46]))
await assert.rejects(open('',true))
assert.equal(files['completed_tasks.json'],'{"legacy":1}')
console.log('PASS')
})()
