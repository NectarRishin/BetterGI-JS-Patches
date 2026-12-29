const fs=require('node:fs'),p=require('node:path'),{execFileSync:exec}=require('node:child_process')

const repo=p.resolve(process.argv[2]||'upstream')
const out=p.join(__dirname,'dist')
const trees = {
  bag: '5fded4e2d6474395bef234abcfe51e4743c7857b',
  gems: 'c772c8f522c652ad1efd2a03383179909d28748d'
}
for (const [id,name] of [['bag','背包材料统计'],['gems','角色养成一条龙']]) {
  const actual = exec('git',['-C',repo,'rev-parse','HEAD:repo/js/'+name],{encoding:'utf8'}).trim()
  if(actual !== trees[id]) throw new Error(name+' 上游目录已变化，请核对版本与补丁。实际目录哈希 '+actual)
}
fs.mkdirSync(out) // Never overwrite an earlier build.
for(const [id,name,suffix] of [['bag','背包材料统计','-分组'],['gems','角色养成一条龙','（元素石版）']]){
  const cwd=p.join(out,name+suffix)
  fs.mkdirSync(cwd)
  const env={...process.env,GIT_INDEX_FILE:p.join(out,id+'.index')}
  exec('git',['-C',repo,'read-tree',trees[id]],{env})
  exec('git',['-C',repo,'-c','core.autocrlf=false','checkout-index','--all','--prefix='+cwd.replaceAll('\\','/')+'/'],{env})
  fs.unlinkSync(env.GIT_INDEX_FILE)
  exec('git',['-c','core.autocrlf=false','apply','--directory=dist/'+name+suffix,'--whitespace=nowarn',p.join(__dirname,id+'.patch')],{cwd:__dirname})
  for(const f of ['manifest.json','settings.json']) JSON.parse(fs.readFileSync(p.join(cwd,f),'utf8').replace(/^\uFEFF/,''))
  for(const f of id==='bag'?['main.js','lib/backStats.js','lib/pathProcessor.js']:['main.js'])
    exec(process.execPath,['--check',f],{cwd})
  if(id==='bag') for(const group of ['账号A刷怪','账号A采集','账号B刷怪','账号B采集'])
    for(const sub of ['pathing','profile']) fs.mkdirSync(p.join(cwd,sub,group),{recursive:true})
  console.log('OK',name)
}
