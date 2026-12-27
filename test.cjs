const {JSDOM}=require('jsdom')
const fs=require('node:fs')
const assert=require('node:assert/strict')
function boot(saved){
  const {window:w}=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://test.local',runScripts:'outside-only'})
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true}
  w.HTMLDialogElement.prototype.close=function(){this.open=false}
  if(saved) w.localStorage.setItem('devnotes.v1',saved)
  for(const s of w.document.scripts) w.eval(fs.readFileSync(s.getAttribute('src'),'utf8'))
  return w
}
let w=boot()
const get=id=>w.document.getElementById(id)
assert.ok(get('preview').querySelector('.hljs-keyword'))

get('create').click()
get('projectName').value='API'
get('accept').click()
get('add').click()
get('title').value='Test'
get('title').oninput()
get('editor').value='**Bonjour** <script>alert(1)</script>\n\n```python\ndef example(): pass\n```'
get('editor').oninput()
w=boot(w.localStorage.getItem('devnotes.v1'))
assert.equal(get('title').value,'Test')
assert.equal(get('project').selectedOptions[0].text,'API')
assert.ok(get('preview').querySelector('.hljs-keyword'))
assert.equal(get('preview').querySelector('strong').textContent,'Bonjour')
assert.equal(get('preview').querySelector('script'),null)
get('search').value='def example'
get('search').oninput()
assert.equal(get('notes').children.length,1)

get('remove').click()
get('accept').click()
assert.ok(get('workspace').hidden)

const click=id=>get(id).click()
const submitName=name=>{
  get('projectName').value=name
  click('accept')
}
get('projects').lastElementChild.click()
click('renameProject')
submitName(' général ')
assert.ok(get('modal').open)
assert.ok(get('error').textContent)
submitName('Backend')
assert.equal(get('projects').lastElementChild.textContent,'Backend')
click('add')
get('title').value='À conserver'
get('title').oninput()
click('create')
submitName('Frontend')
click('add')
get('projects').children[2].click()
click('deleteProject')
click('cancel')
assert.equal(get('projects').children.length,4)
click('deleteProject')
click('accept')
assert.equal(get('project').selectedOptions[0].text,'Général')
assert.equal(get('title').value,'À conserver')
assert.ok(get('projectActions').hidden)
w=boot(w.localStorage.getItem('devnotes.v1'))
assert.equal(get('project').selectedOptions[0].text,'Frontend')
assert.equal(get('projects').children.length,3)
get('projects').children[1].click()
assert.equal(get('title').value,'À conserver')


function dragEvent(element,type){
  const event=new w.Event(type,{bubbles:true,cancelable:true})
  event.dataTransfer={setData(){}}
  element.dispatchEvent(event)
  return event.defaultPrevented
}
const source=get('notes').firstElementChild
const dest=get('projects').lastElementChild
assert.ok(source.draggable)
assert.equal(dragEvent(dest,'dragover'),false)
dragEvent(source,'dragstart')
assert.equal(dragEvent(get('projects').firstElementChild,'dragover'),false)
assert.equal(dragEvent(get('projects').children[1],'dragover'),false)
assert.ok(dragEvent(dest,'dragover'))
assert.ok(dest.classList.contains('drop-target'))
dragEvent(source,'dragend')
assert.ok(!dest.classList.contains('drop-target'))
assert.equal(get('project').value,'0')
dragEvent(source,'dragstart')
dragEvent(dest,'dragover')
dragEvent(dest,'drop')
assert.equal(get('project').value,'1')
assert.equal(get('notes').children.length,2)
w=boot(w.localStorage.getItem('devnotes.v1'))
get('projects').lastElementChild.click()
assert.equal(get('notes').children.length,2)
dragEvent(get('notes').lastElementChild,'dragstart')
dragEvent(get('projects').children[1],'drop')
assert.equal(get('notes').children.length,1)
assert.equal(get('project').value,'1')
get('projects').children[1].click()
assert.equal(get('title').value,'À conserver')
