const fs=require('node:fs')
const path=require('node:path')
const os=require('node:os')
const assert=require('node:assert/strict')
const {unzipSync}=require('fflate')
const {JSDOM}=require('jsdom')
const manifest=require('./raptor.json')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'devnotes-test-'))
const app=path.join(dir,'app')
const profile=path.join(dir,'profile.json')
const original=JSON.stringify({projects:['Général','Tests'],notes:[{title:'Essai',project:1,body:'**Conservé**'}]})
function extract(){
 const zip=fs.readFileSync('dist/'+manifest.distribution.packages[0].filename)
 for(const [name,bytes] of Object.entries(unzipSync(zip))){
  const file=path.resolve(app,name)
  assert.ok(file.startsWith(app+path.sep))
  fs.mkdirSync(path.dirname(file),{recursive:true})
  fs.writeFileSync(file,bytes)
 }
}
function launch(){
 const read=name=>fs.readFileSync(path.join(app,name),'utf8')
 const {window:w}=new JSDOM(read('index.html'),{url:'https://isolated.invalid',runScripts:'outside-only'})
 w.localStorage.setItem('devnotes.v1',fs.readFileSync(profile,'utf8'))
 for(const script of w.document.scripts) w.eval(read(script.getAttribute('src')))
 assert.equal(w.document.querySelector('article strong').textContent,'Conservé')
 assert.equal(w.document.querySelector('option:checked').textContent,'Tests')
 assert.equal(w.localStorage.getItem('devnotes.v1'),original)
 assert.deepEqual(JSON.parse(read('raptor.json')),manifest)
 w.close()
}
try {
 fs.writeFileSync(profile,original)
 extract()
 launch()
 fs.writeFileSync(path.join(app,'app.js'),'')
 assert.throws(launch)
 extract()
 launch()
 fs.rmSync(app,{recursive:true})
 assert.equal(fs.readFileSync(profile,'utf8'),original)
 console.log('Isolated ZIP launch, repair and removal OK')
} finally {
 fs.rmSync(dir,{recursive:true,force:true})
}
