const $ = selector => document.querySelector(selector)
const nav = $('nav')
function menu(open){
  nav.classList.toggle('open',open)
  $('#menu').setAttribute('aria-expanded',open)
  if(open)nav.querySelector('a').focus({preventScroll:true})
}
document.addEventListener('click',e=>menu(Boolean(e.target.closest('#menu')) && !nav.classList.contains('open')))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){
    menu(false)
    $('#menu').focus()
  }
})
document.addEventListener('focusin',e=>{
  if(!nav.contains(e.target)&&e.target!==$('#menu')&&nav.classList.contains('open'))menu(false)
})

const canvas=$('canvas'), ctx=canvas.getContext('2d')
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches, frame
const stars=Array.from({length:90},()=>[Math.random(),Math.random()*.6,Math.random()*6])
let pointer=[0,0]
$('#home').onpointermove=e=>pointer=[e.clientX/innerWidth-.5,e.clientY/innerHeight-.5]
function draw(t=0){
  const {width:w,height:h}=canvas
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle='white'
  for(const [x,y,z] of stars){
    ctx.globalAlpha=.5+.45*Math.sin(t*.0015+z)
    ctx.beginPath()
    ctx.arc(x*w+pointer[0]*z*5,y*h+pointer[1]*z*5,(.5+z*.095)*w/canvas.clientWidth,0,Math.PI*2)
    ctx.fill()
  }
  if(!paused && !$('#home').inert) frame=requestAnimationFrame(draw)
}
function resize(){
  const density=Math.min(2,Math.max(1,devicePixelRatio))
  canvas.width=canvas.clientWidth*density
  canvas.height=canvas.clientHeight*density
  cancelAnimationFrame(frame)
  draw()
}
function motion(){
  const label=paused?'Play stars':'Pause stars'
  $('#motion').setAttribute('aria-label',label)
  $('#motion').title=label
  $('#motion').innerHTML='<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="'+(paused?'M6 3L21 12L6 21Z':'M6 5h4v14H6zM14 5h4v14h-4z')+'"/></svg>'
  $('.base').classList.toggle('paused',paused)
  resize()
}
$('#motion').onclick=()=>{paused=!paused;motion()}
window.addEventListener('resize',resize)
motion()

const projects=[
 ['Research','SpellMtei · Manipuri spell corrector','Published research','#6850ba','My co-authors and I built a spelling corrector for Manipuri written in Meetei Mayek. We introduced realistic spelling mistakes into clean text to train the models. On a test set of 1,012 sentences, our fine-tuned ByT5 model reduced the character error rate by 54%. One challenge remained: the models often changed text that was already correct.'],
 ['Research','Fingerprint authentication','Final year project · NIT Manipur','#176682','How can a scanner recognise the same finger when pressure causes distortion? Our team used Delaunay triangulation to turn ridge landmarks into triangles, then compared distances between their centers. I worked with Yoihenba Thoudam and Takhellambam Collin Mangang under the supervision of Dr. Yumnam Surajkanta.'],
 ['Web','Income & Expense Management','Web application','#166157','I built a website that tracks income and expenses together so users can see how much they’ve earned, spent and have left.','https://github.com/hellolenin7/Expense-Management-'],
 ['Web','Website recreations','Frontend practice','#8e495d','I rebuilt existing websites as a way to practice frontend development. Recreating a design gave me a concrete way to check the spacing, typography and layout of my own pages.'],
 ['Playground','Tic-tac-toe','Play a round','#474eb2','Two players, one screen. Take turns placing X and O. Get three in a row to win.'],
 ['Playground','Calculator','Try it out','#815493','A small calculator for everyday arithmetic. Operations run from left to right.']
]
function illustration(i){
  if(i===0)return `<img src="neural.webp" alt="">
    <span class="correction">
      <span>Input<b lang="mni-Mtei">ꯂꯔꯦ</b></span>
      <span>Corrected<b lang="mni-Mtei">ꯂꯩꯔꯦ</b></span>
    </span>`
  if(i===1)return '<img src="ridge-mesh.webp" alt="Fingerprint ridges with a triangular mesh connecting distinctive points">'
  const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
  const shapes=[
    '<rect x="62" y="27" width="176" height="106" rx="10"/><path d="M78 95l41 -30 38 12 64 -32"/>'+repeat(7,j=>'<rect x="'+(79+j*22)+'" y="'+(101-j*5)+'" width="10" height="'+(17+j*5)+'" fill="#87f8cd" stroke="none"/>'),
    '<rect x="55" y="30" width="155" height="92" rx="8"/><path d="M55 49h155M66 40h3m5 0h3m5 0h3"/><rect x="95" y="60" width="145" height="77" rx="8" fill="#653952"/><path d="M110 79h45m-45 12h34m-34 12h29M173 78h50v40h-50z"/>',
    '<path d="M130 20v120m40 0V20M90 60h120M90 100h120M98 29l23 22m0 -22L98 51m41 18 22 22m0 -22-22 22m40 18 22 22m0 -22-22 22" stroke-width="3"/><circle cx="190" cy="40" r="13"/><circle cx="110" cy="120" r="13"/>',
    '<rect x="105" y="15" width="90" height="130" rx="12"/><rect x="117" y="28" width="66" height="24" rx="4"/>'+repeat(12,j=>'<circle cx="'+(128+j%3*22)+'" cy="'+(68+Math.floor(j/3)*20)+'" r="5" fill="white"/>')
  ]
  return '<svg aria-hidden="true" viewBox="0 0 300 160">'+shapes[i-2]+'</svg>'
}
const dialog=$('dialog'),demo=$('#demo')
const summaries=[
  'A spelling assistant for Manipuri written in Meetei Mayek. Our best model reduced character error by 54% on 1,012 test sentences.',
  'How can two scans match when pressure changes the print? Explore the geometry our team used to compare fingerprint landmarks.',
  'Track earnings and spending side by side to see how much money is left.',
  'I recreated existing web pages to practice matching their layout, typography and spacing.',
  'Share one screen, take turns and try to connect three marks before your opponent does.',
  'A pocket calculator for everyday arithmetic, with decimal input and sign switching.'
]
projects.forEach(([type,name,status,color,description,repository],i)=>{
  const item=document.createElement('div')
  item.dataset.type=type
  item.setAttribute('role','group')
  item.setAttribute('aria-roledescription','slide')
  item.setAttribute('aria-label',name)
  item.innerHTML='<div class="art" style="--glow:'+color+'">'+illustration(i)+'</div><div class="summary"><small>'+status+'</small><h3>'+name+'</h3><p>'+summaries[i]+'</p><div class="actions"></div></div>'
  const actions=item.querySelector('.actions')
  const card=document.createElement('button')
  card.className='pill'
  card.textContent=i===4?'Play game':i===5?'Open calculator':'View details'
  card.setAttribute('aria-haspopup','dialog')
  actions.append(card)
  if(i===0)actions.append($('#experience .paper').cloneNode(true))
  let repo
  if(repository){
    item.id='income-expense-management'
    repo=document.createElement('a')
    repo.className='pill'
    repo.href=repository
    repo.target='_blank'
    repo.rel='noopener noreferrer'
    repo.textContent='View source on GitHub'
    actions.append(repo)
  }
  item.querySelector('.art').onclick=()=>card.click()
  card.onclick=()=>{
    dialog.querySelectorAll('.fp-actions,.fp-method,.fp-demo').forEach(el=>el.remove())
    $('#description').hidden=false
    dialog.querySelector('.art')?.remove()
    if(i<2)$('#title').after(item.querySelector('.art').cloneNode(true))
    $('#category').textContent=status
    $('#title').textContent=name
    $('#description').textContent=description
    demo.replaceChildren()
    if(i===0)demo.append($('#experience .paper').cloneNode(true))
    if(i===1)fingerprintProject()
    if(repo)demo.append(repo.cloneNode(true))
    if(i===4)game()
    if(i===5)calculator()
    dialog.showModal()
    dialog.scrollTop=0
  }
  $('.grid').append(item)
})
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
}
const stage=$('#slides'), slides=[...stage.children], controls=$('.chapters')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const duration=5500
let selection=slides, current=0, autoplay=!reduced.matches, visible=false, timer
function schedule(){
  clearTimeout(timer)
  const running=autoplay && visible && !document.hidden && !dialog.open && !stage.querySelector(':focus-visible')
  $('#playback').textContent=autoplay?'Pause':'Play'
  stage.setAttribute('aria-live',autoplay?'off':'polite')
  for(const btn of controls.children)btn.getAnimations().forEach(a=>a.cancel())
  if(!running)return
  if(!reduced.matches)controls.children[current].animate(
    [{backgroundSize:'0% 3px'},{backgroundSize:'100% 3px'}],{duration,fill:'forwards'})
  timer=setTimeout(()=>selectSlide(current+1),duration)
}
function selectSlide(index){
  current=(index+selection.length)%selection.length
  slides.forEach(slide=>{
    slide.inert=slide!==selection[current]
    slide.setAttribute('aria-hidden',slide.inert)
  })
  Array.from(controls.children).forEach((button,i)=>button.setAttribute('aria-current',i===current))
  $('#position').textContent=(current+1)+' / '+selection.length
  schedule()
}
function filterBy(button){
  for(const item of $('.filters').children)item.setAttribute('aria-pressed',button===item)
  selection=slides.filter(item=>button.textContent==='All'||button.textContent===item.dataset.type)
  controls.replaceChildren(...selection.map((slide,i)=>{
    const b=document.createElement('button')
    b.setAttribute('aria-label','Show '+slide.getAttribute('aria-label'))
    b.onclick=()=>selectSlide(i)
    return b
  }))
  selectSlide(0)
}
for(const button of $('.filters').children)button.onclick=()=>filterBy(button)
$('#prev').onclick=()=>selectSlide(current-1)
$('#next').onclick=()=>selectSlide(current+1)
$('#playback').onclick=()=>{autoplay=!autoplay;schedule()}
$('#projects').onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  if(stage.contains(e.target))$('#next').focus({preventScroll:true})
  selectSlide(current+(e.key==='ArrowLeft'?-1:1))
}
let start
stage.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
stage.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5)selectSlide(current+(dx<0?1:-1))
  start=null
},{passive:true})
for(const event of ['focusin','focusout'])stage.addEventListener(event,()=>queueMicrotask(schedule))
dialog.addEventListener('close',schedule)
new MutationObserver(schedule).observe(dialog,{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',schedule)
reduced.onchange=()=>{autoplay=!reduced.matches;layerPage();schedule()}
filterBy($('.filters button'))
function followLink(){
  if(location.hash==='#income-expense-management'){
    filterBy($('.filters button'))
    selectSlide(slides.indexOf($('#income-expense-management')))
  }
}
followLink()
window.addEventListener('hashchange',followLink)

// Tall panels scroll to their bottom before the next one slides over them.
const panels=[$('#home'),...document.querySelectorAll('.sheet>section')]
function sizePanels(){
  const offsets=panels.map(panel=>Math.min(0,innerHeight-panel.offsetHeight))
  panels.forEach((panel,i)=>panel.style.top=offsets[i]+'px')
  layerPage()
}
function layerPage(){
  const tops=panels.map(panel=>panel.getBoundingClientRect().top)
  const box=stage.getBoundingClientRect()
  // A sticky slide can still intersect the viewport behind Experience.
  const height=Math.min(innerHeight,box.bottom,tops[3])-Math.max(0,box.top)
  const showing=height>=Math.min(innerHeight,box.height)*.5
  if(showing!==visible){visible=showing;schedule()}
  panels.slice(0,-1).forEach((panel,i)=>{
    const covered=Math.min(1,Math.max(0,1-tops[i+1]/innerHeight))
    panel.style.setProperty('--shade',covered*.7)
    const hidden=!reduced.matches && covered>=.99
    if(panel.inert!==hidden){
      panel.inert=hidden
      if(panel.id==='home' && !hidden)resize()
    }
  })
}
window.addEventListener('scroll',layerPage,{passive:true})
window.addEventListener('resize',sizePanels)
const panelObserver=new ResizeObserver(sizePanels)
panels.forEach(panel=>panelObserver.observe(panel))
sizePanels()
// For this small point set, test every triangle for an empty circumcircle.
function triangulate(points){
  const edges=new Set()
  const centers=[]
  for(let a=0;a<points.length;a++)for(let b=a+1;b<points.length;b++)for(let c=b+1;c<points.length;c++){
    const [x,y]=points[a]
    const u=points[b][0]-x,v=points[b][1]-y
    const s=points[c][0]-x,t=points[c][1]-y
    const det=2*(u*t-v*s)
    if(Math.abs(det)<1e-8)continue
    const dx=((u*u+v*v)*t-(s*s+t*t)*v)/det
    const dy=((s*s+t*t)*u-(u*u+v*v)*s)/det
    if(points.some(([px,py])=>(px-x-dx)**2+(py-y-dy)**2<dx*dx+dy*dy-1e-7))continue
    edges.add(a+'-'+b).add(b+'-'+c).add(a+'-'+c)
    const key=[a,b,c].join('-')
    const center=[x+(u+s)/3,y+(v+t)/3]
    if(key==='0-1-8'||key==='5-6-10')centers.unshift(center)
    else centers.push(center)
  }
  return {edges,centers}
}
function fingerprintProject(){
  const art=dialog.querySelector('.art')
  art.before($('#fingerprint').content.cloneNode(true))
  const buttons=dialog.querySelectorAll('.fp-actions button')
  buttons.forEach((button,index)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===button))
    art.hidden=$('#description').hidden=index!==0
    $('.fp-method').hidden=index!==1
    $('.fp-demo').hidden=index!==2
    dialog.scrollTop=0
  })
  const original=[[21,77],[49,30],[108,15],[166,34],[190,98],[147,148],[75,154],[34,123],[73,79],[128,62],[111,113],[159,103]]
  const baseline=triangulate(original)
  const [left,right]=dialog.querySelectorAll('.meshes svg')
  function render(svg,points,{edges,centers}){
    svg.innerHTML=Array.from(edges,key=>{
      const [a,b]=key.split('-')
      return '<path d="M'+points[a]+' L'+points[b]+'" stroke="'+(baseline.edges.has(key)?'#52d8e4':'#ffc363')+'"/>'
    }).join('')+points.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="white" stroke="none"/>').join('')
  }
  function drawCenters(svg,centers){
    // Illustrate one distance for two triangles present in both views.
    const [a,b]=centers
    svg.innerHTML+='<path stroke="#ffacd8" stroke-dasharray="3 3" d="M'+a+' L'+b+'"/>'+
      centers.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i<2?3.6:2.2)+'" fill="#ffacd8" stroke="none"/>').join('')
    svg.nextElementSibling.textContent=Math.hypot(a[0]-b[0],a[1]-b[1]).toFixed(1)+' units'
  }
  render(left,original,baseline)
  drawCenters(left,baseline.centers)
  const slider=$('#pressure')
  function update(){
    const d=slider.valueAsNumber/100
    const points=original.map(([x,y],i)=>{
      const [dx,dy]=({8:[-18,27],9:[-33,-10],10:[20,-29],11:[10,12]})[i]||[0,0]
      return [x+dx*d,y+dy*d]
    })
    const mesh=triangulate(points)
    render(right,points,mesh)
    drawCenters(right,mesh.centers)
    $('#amount').textContent=slider.value+'%'
    const shared=[...baseline.edges].filter(key=>mesh.edges.has(key)).length
    $('.fp-result span').textContent=shared+' of '+baseline.edges.size+' original edges remain'
  }
  slider.oninput=update
  $('.fp-result button').onclick=()=>{slider.value=0;update()}
  update()
}
function game(){
  demo.innerHTML='<output>X to play</output><div class="board game"></div><button id="reset">New game</button>'
  $('#reset').onclick=game
  let turn='X',done=false
  const cells=Array(9).fill('')
  for(let i=0;i<9;i++){
    const cell=document.createElement('button')
    cell.setAttribute('aria-label','Square '+(i+1))
    cell.onclick=()=>{
      if(cells[i]||done)return
      cell.textContent=cells[i]=turn
      cell.setAttribute('aria-label','Square '+(i+1)+', '+turn)
      const win=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(line=>line.every(k=>cells[k]===turn))
      done=win||cells.every(Boolean)
      $('output').textContent=win?turn+' wins!':done?'Draw':(turn=turn==='X'?'O':'X')+' to play'
    }
    $('.game').append(cell)
  }
}
function calculator(){
  demo.innerHTML='<output>0</output><div class="board calc"></div>'
  let value='0',acc=0,op='',fresh=true
  for(const key of ['AC','⌫','±','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','=']){
    const button=document.createElement('button')
    button.textContent=key
    button.onclick=()=>{
      if(key==='AC'||value==='Error'){value='0';acc=0;op='';fresh=true}
      if(/[0-9.]/.test(key)){
        if(fresh)value='0'
        fresh=false
        if(key==='.'&&!value.includes('.'))value+='.'
        if(key!=='.'&&value.length<14)value=value==='0'?key:value+key
      }else if(key==='⌫'){
        if(!fresh){
          value=value.slice(0,-1)
          if(!value||value==='-')value='0'
        }
      }else if(key==='±'){
        value=String(-Number(value))
      }else if(key!=='AC'){
        const n=Number(value)
        if(!fresh&&op){
          acc={'+':acc+n,'−':acc-n,'×':acc*n,'÷':acc/n}[op]
          value=Number.isFinite(acc)?String(+acc.toPrecision(12)):'Error'
        }else acc=n
        fresh=true
        op=key==='='?'':key
      }
      $('output').textContent=value+(fresh&&op&&value!=='Error'?' '+op:'')
    }
    $('.calc').append(button)
  }
}
