const fs=require('node:fs'),p=require('node:path'),{execFileSync:exec}=require('node:child_process')
const rev='2aa40166e210b3ba94c3e292b713fdf287b5b1e5'
const repo=p.resolve(process.argv[2]||'upstream')
const out=p.join(__dirname,'dist')
fs.mkdirSync(out) // Never overwrite an earlier build.
for(const [id,name,suffix] of [['bag','背包材料统计','-分组'],['gems','角色养成一条龙','（元素石版）']]){
  const cwd=p.join(out,name+suffix)
  fs.mkdirSync(cwd)
  const env={...process.env,GIT_INDEX_FILE:p.join(out,id+'.index')}
  exec('git',['-C',repo,'read-tree',rev+':repo/js/'+name],{env})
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


