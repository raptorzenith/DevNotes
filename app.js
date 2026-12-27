const $ = id => document.getElementById(id)
const md = window.markdownit({html:false,highlight(source,lang){
  return lang && hljs.getLanguage(lang) ? hljs.highlight(source,{language:lang}).value : ''
}})
md.disable('image')
const key = 'devnotes.v1'
let data = {projects:['Général'], notes:[{project:0,title:'Bienvenue dans DevNotes',body:[
  '## Première note','','Utilise **Markdown** pour documenter tes projets. Le rendu se met à jour pendant la saisie.',
  '','### Exemple JavaScript','','```javascript',"const saluer = nom => `Bonjour ${nom} !`","console.log(saluer('Dev'))",'```','',
  '### À essayer','','- Crée un projet avec **＋**','- Ajoute une note et choisis son projet','- Indique le langage après les trois accents graves, par exemple `python` ou `sql`.'
].join('\n')}]}
let blocked = false
try {
  const raw = localStorage.getItem(key)
  if(raw) data = JSON.parse(raw)
} catch { blocked = true }
function save(){
  try {
    if(blocked) throw Error()
    localStorage.setItem(key,JSON.stringify(data))
    $('status').textContent = '✓ Enregistré localement'
  } catch { $('status').textContent = 'Échec de sauvegarde — exporte ta note' }
}
let filter = -1, current = data.notes[0]
function item(parent,label,active,action){
  const button = document.createElement('button')
  button.textContent = label
  button.title = label
  button.classList.toggle('active',active)
  button.onclick = action
  $(parent).append(button)
  return button
}
function matches(){
  const q = $('search').value.toLowerCase().trim()
  return data.notes.filter(n => (filter === -1 || n.project === filter) &&
    (n.title+' '+n.body).toLowerCase().includes(q))
}
let dragged, target
function clearTarget(){
  target?.classList.remove('drop-target')
  target=null
}
function endDrag(){
  clearTarget()
  dragged?.button.classList.remove('dragging')
  dragged=null
}
function moveNote(note,project){
  if(note.project===project || !Object.hasOwn(data.projects,project)) return
  note.project=project
  if(note===current){
    if(filter!==-1) filter=project
    $('project').value=project
  }
  save()
  list()
}
function noteButton(note){
  const button=item('notes',note.title.trim() || 'Sans titre',note===current,()=>openNote(note))
  button.draggable=true
  button.title+=' — Glisser vers un projet'
  button.ondragstart=e=>{
    dragged={note,button}
    e.dataTransfer.effectAllowed='move'
    e.dataTransfer.setData('application/x-devnotes-note','move')
    button.classList.add('dragging')
  }
  button.ondragend=endDrag
}
function projectButton(name,index){
  const button=item('projects',name,filter===index,()=>{
    filter=index
    $('search').value=''
    openNote(matches()[0])
  })
  if(index<0) return
  button.ondragover=e=>{
    if(!dragged || dragged.note.project===index) return
    e.preventDefault()
    e.dataTransfer.dropEffect='move'
    if(target!==button){
      clearTarget()
      target=button
      button.classList.add('drop-target')
    }
  }
  button.ondragleave=()=>{if(target===button) clearTarget()}
  button.ondrop=e=>{
    if(!dragged) return
    e.preventDefault()
    const {note}=dragged
    endDrag()
    moveNote(note,index)
  }
}
function list(){
  endDrag()
  $('projectActions').hidden=filter<=0
  $('projects').replaceChildren()
  projectButton('Toutes les notes',-1)
  data.projects.forEach(projectButton)
  $('notes').replaceChildren()
  const results=matches()
  $('count').textContent=results.length
  results.forEach(noteButton)
}
function render(){
  $('preview').innerHTML=md.render(current.body)
  $('preview').querySelectorAll('a').forEach(a=>{
    if(/^https?:\/\//i.test(a.getAttribute('href'))){
      a.target='_blank'
      a.rel='noopener noreferrer'
    } else a.removeAttribute('href')
  })
}
function openNote(n){
  current=n
  list()
  $('workspace').hidden=!n
  $('empty').hidden=!!n
  if(!n) return
  $('project').replaceChildren(...data.projects.map((p,i)=>new Option(p,i)))
  $('project').value=n.project
  $('title').value=n.title
  $('editor').value=n.body
  render()
  $('preview').scrollTop=0
}
$('search').oninput=()=>openNote(matches()[0])
function ask(action){
  const naming=action==='create' || action==='rename'
  const project=data.projects[filter]
  $('question').textContent={
    create:'Nouveau projet',
    rename:'Renommer le projet',
    deleteProject:'Supprimer le projet « '+project+' » ?',
    deleteNote:'Supprimer définitivement « '+(current?.title || 'Sans titre')+' » ?'
  }[action]
  $('details').hidden=action!=='deleteProject'
  $('details').textContent='Toutes les notes de ce projet seront déplacées vers « Général ».'
  const input=$('projectName')
  input.disabled=input.hidden=!naming
  input.value=action==='rename'?project:''
  $('error').textContent=''
  $('accept').textContent=naming?(action==='rename'?'Renommer':'Créer'):'Confirmer la suppression'
  $('dialogForm').onsubmit=e=>{
    e.preventDefault()
    if(naming){
      const name=input.value.trim()
      if(!name) return $('error').textContent='Indique un nom.'
      const duplicate=data.projects.some((p,i)=>
        !(action==='rename' && i===filter) && p.toLowerCase()===name.toLowerCase())
      if(duplicate) return $('error').textContent='Ce projet existe déjà.'
      if(action==='rename') data.projects[filter]=name
      else {
        filter=data.projects.push(name)-1
        $('search').value=''
        current=undefined
      }
    }
    $('modal').close()
    if(action==='deleteNote') return removeNote()
    if(action==='deleteProject'){
      data.projects.splice(filter,1)
      for(const note of data.notes){
        if(note.project===filter) note.project=0
        else if(note.project>filter) note.project--
      }
      filter=0
    }
    save()
    openNote(current || matches()[0])
  }
  $('modal').showModal()
  if(naming) input.select()
}
$('cancel').onclick=()=>$('modal').close()
$('create').onclick=()=>ask('create')
$('renameProject').onclick=()=>{if(filter>0) ask('rename')}
$('deleteProject').onclick=()=>{if(filter>0) ask('deleteProject')}
$('add').onclick=()=>{
  $('search').value=''
  const n={title:'',body:'',project:Math.max(filter,0)}
  data.notes.unshift(n)
  save()
  openNote(n)
  if($('panes').className==='read') mode('edit')
  $('title').focus()
}
$('project').onchange=()=>moveNote(current,Number($('project').value))
$('remove').onclick=()=>ask('deleteNote')
function removeNote(){
  data.notes.splice(data.notes.indexOf(current),1)
  save()
  openNote(matches()[0])
}
$('title').oninput=()=>{current.title=$('title').value; save(); list()}
const editor=$('editor')
editor.oninput=()=>{current.body=editor.value; save(); render(); if($('search').value) list()}
function mode(value){
  $('panes').className=value
  for(const b of $('modes').children) b.classList.toggle('active',b.dataset.mode===value)
}
for(const b of $('modes').children) b.onclick=()=>mode(b.dataset.mode)
function wrap(before,after,sample){
  if($('panes').className==='read') mode('edit')
  const start=editor.selectionStart,end=editor.selectionEnd
  const body=editor.value.slice(start,end)||sample
  editor.setRangeText(before+body+after,start,end)
  editor.focus()
  editor.setSelectionRange(start+before.length,start+before.length+body.length)
  editor.oninput()
}
$('bold').onclick=()=>wrap('**','**','texte')
$('heading').onclick=()=>wrap('\n## ','\n','Titre')
$('code').onclick=()=>wrap('\n```javascript\n','\n```\n','// Code')
$('download').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([(current.title?'# '+current.title+'\n\n':'')+current.body],{type:'text/markdown'}))
  a.download=(current.title.trim()||'note')+'.md'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
mode(innerWidth<850?'edit':'both')
openNote(current)
if(blocked) save()
