const fs=require('node:fs')
const assert=require('node:assert/strict')
const semver=require('semver')
const {zipSync,unzipSync}=require('fflate')
const {createHash}=require('node:crypto')
const pkg=require('./package.json')
const v=pkg.version
const tag='v'+v
const channel=semver.prerelease(v)?.[0]??'stable'
assert.equal(semver.valid(v),v)
assert.ok(['stable','alpha','beta','nightly'].includes(channel))
assert.ok(!semver.prerelease(v)||channel!=='stable')
const filename='DevNotes-Web-'+tag+'.zip'
const repo='raptorzenith/DevNotes'
const art='assets/raptor/'
const libs=['markdown-it/dist/browser/markdown-it.umd.min.js','markdown-it/LICENSE','@highlightjs/cdn-assets/highlight.min.js','@highlightjs/cdn-assets/styles/github-dark.min.css','@highlightjs/cdn-assets/LICENSE'].map(p=>'node_modules/'+p)
const assets={icon:art+'icon.png',banner:art+'banner.png',cover:art+'cover.png',screenshots:[]}
const manifest={
 schemaVersion:'1.0',id:'devnotes',name:'DevNotes',version:v,author:'RaptorZenith',publisher:'RAPTOR',
 type:'web',category:'development',status:channel,channel,
 description:{fr:'Notes Markdown hors ligne pour développeurs avec coloration syntaxique et classement par projet.',en:'Offline Markdown notes for developers with syntax highlighting and project folders.'},
 repository:repo,website:'https://www.raptordev.eu',license:pkg.license,platforms:['web'],languages:['fr'],assets,
 distribution:{provider:'github-releases',releaseTag:tag,packages:[{platform:'web',format:'zip',filename,entrypoint:'index.html'}]},
 capabilities:{portable:true,installable:false,launchable:false,updatable:false,uninstallable:false,repairable:false,requiresAdmin:false,offline:true},
 dependencies:['Modern browser with localStorage'],
 links:{documentation:'docs/RAPTOR_HUB.md',issues:'https://github.com/'+repo+'/issues',changelog:'CHANGELOG.md',application:null}
}
const read=p=>fs.readFileSync(p)
const content=p=>read(p).toString()
const write=fs.writeFileSync
const sha=b=>createHash('sha256').update(b).digest('hex')
const files=['index.html','app.js','style.css','Demarrer.cmd','raptor.json','README.md','README.en.md','CHANGELOG.md','LICENSE','docs/RAPTOR_HUB.md',art+'icon.svg',assets.icon,assets.banner,assets.cover,...libs]
function check(){
 assert.equal(manifest.schemaVersion,'1.0')
 assert.equal(manifest.id,pkg.name)
 assert.match(manifest.id,/^[a-z0-9]+(-[a-z0-9]+)*$/)
 for(const field of [manifest.name,manifest.type,manifest.category,manifest.description.fr,manifest.description.en])
  assert.ok(typeof field==='string' && field.trim() && field.length<2048)
 assert.deepEqual(JSON.parse(content('raptor.json')),manifest)
 const lock=require('./package-lock.json')
 assert.equal(lock.version,v)
 assert.equal(lock.packages[''].version,v)
 assert.equal(content('CHANGELOG.md').match(/^## (\S+)/m)?.[1],v)
 if(process.env.GITHUB_REF_TYPE==='tag') assert.equal(process.env.GITHUB_REF_NAME,tag)
 for(const path of files) assert.ok(read(path).length,path)
 for(const [path,w,h] of [[assets.icon,512,512],[assets.banner,1920,600],[assets.cover,600,800]]){
  const b=read(path)
  assert.equal(b.toString('ascii',1,4),'PNG')
  assert.equal(b.readUInt32BE(16),w)
  assert.equal(b.readUInt32BE(20),h)
 }
 for(const [,path] of content('index.html').matchAll(/(?:src|href)="([^"]+)"/g)) assert.ok(files.includes(path),path)
 console.log('devnotes',tag,channel)
}
function build(){
 check()
 const out='dist/'
 fs.mkdirSync(out,{recursive:true})
 const entries=Object.fromEntries(files.map(p=>[p,read(p)]))
 write(out+filename,zipSync(entries,{level:9,mtime:new Date(2020,0,1)}))
 const total=Object.values(entries).reduce((sum,b)=>sum+b.length,0)
 assert.ok(total<32*1024*1024 && read(out+filename).length<32*1024*1024)
 for(const name of files) assert.ok(/^[A-Za-z0-9@_.-]+(\/[A-Za-z0-9@_.-]+)*$/.test(name) && !name.split('/').includes('..'))
 const unpacked=unzipSync(read(out+filename))
 assert.deepEqual(Object.keys(unpacked).sort(),files.slice().sort())
 for(const path of files) assert.ok(read(path).equals(unpacked[path]),path)
 for(const path of ['raptor.json','CHANGELOG.md']) write(out+path,read(path))
 const names=[filename,'raptor.json','CHANGELOG.md']
 write(out+'SHA256SUMS.txt',names.map(n=>sha(read(out+n))+'  '+n+'\n').join(''))
 for(const line of content(out+'SHA256SUMS.txt').trim().split('\n')){
  const [hash,n]=line.split('  ')
  assert.equal(sha(read(out+n)),hash)
 }
 console.log(filename,sha(read(out+filename)))
}
switch(process.argv[2]){
 case 'sync': write('raptor.json',JSON.stringify(manifest,null,2)+'\n');break
 case 'check': check();break
 case 'build': build();break
 default: throw Error('sync | check | build')
}
