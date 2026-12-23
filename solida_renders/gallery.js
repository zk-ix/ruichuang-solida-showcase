'use strict'
const find = s => document.querySelector(s)
const film = find('video')
const play = find('.play')
const viewer = find('#viewer')
const stage = find('.stage')
const cards = [...document.querySelectorAll('.card')]
const categories = [...document.querySelectorAll('[data-scope]')]
let current = 0, selected=cards, group='all', seekTime=null
function playFrom(time) {
  if (time!==null) {
    if(film.readyState>=1) film.currentTime=time
    else seekTime=time
  }
  play.hidden=true
  film.controls=true
  find('.notice').hidden=true
  film.play().catch(err => {
    if(err.name!=='AbortError') find('.notice').hidden=false
  })
}
film.controls=false
play.hidden=false
film.addEventListener('loadedmetadata',()=>{
  if(seekTime!==null) {film.currentTime=seekTime;seekTime=null}
})
film.addEventListener('error',()=>{
  find('.notice').hidden=false
  film.controls=true
  play.hidden=true
})
film.addEventListener('play',()=>{play.hidden=true;film.controls=true})
film.addEventListener('ended',()=>{play.hidden=false;film.controls=false})
play.onclick=()=>playFrom(film.ended?0:null)
for(const b of document.querySelectorAll('[data-at]')) b.onclick=()=>{
  if(stage.getBoundingClientRect().top<0)stage.scrollIntoView({block:'nearest'})
  playFrom(Number(b.dataset.at))
}
function filter(scope) {
  if(!categories.some(b=>b.dataset.scope===scope))scope='all'
  group=scope
  for(const e of categories)e.setAttribute('aria-pressed',String(e.dataset.scope===scope))
  for(const c of cards)c.hidden=scope!=='all'&&c.dataset.cat!==scope
  selected=cards.filter(c=>!c.hidden)
  find('#counter').textContent=selected.length+' 张'
}
function remember(s){
  try {history.replaceState(null,'','#'+s)} catch{}
}
for(const b of categories)b.onclick=()=>{
  filter(b.dataset.scope)
  remember(group==='all'?'gallery':group)
}
function show(index) {
  current=(index+selected.length)%selected.length
  const card=selected[current],anchor=card.querySelector('.photo')
  const href=anchor.getAttribute('href')
  const name=card.querySelector('h3').textContent
  const meta=card.querySelector('small').textContent
  find('#caption').textContent=name
  find('#description').textContent=meta
  find('#image').alt=name
  find('#image').src=href
  find('#open').href=href
  find('#download').href=href
  find('#download').download=card.querySelector('.get').download
  find('#index').textContent=String(current+1).padStart(2,'0')+' / '+String(selected.length).padStart(2,'0')
  if(!viewer.open){
    film.pause()
    viewer.showModal()
  }
  remember('photo-'+card.dataset.key)
}
for(const c of cards)c.querySelector('.photo').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  show(selected.indexOf(c))
}
find('#prev').onclick=()=>show(current-1)
find('#next').onclick=()=>show(current+1)
find('#close').onclick=()=>viewer.close()
viewer.addEventListener('close',()=>{
  find('#image').removeAttribute('src')
  if(location.hash.startsWith('#photo-'))remember(group==='all'?'gallery':group)
})
viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1)
  if(e.key==='ArrowLeft')show(current-1)
}
let start=null
const slide=find('.slide')
slide.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
slide.addEventListener('touchend',e=>{
  if(start&&e.touches.length===0&&(window.visualViewport?.scale||1)<=1.01){
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
    if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.8)show(current+(dx<0?1:-1))
  }
  start=null
},{passive:true})
function route(){
  const h=location.hash.slice(1)
  if(h.startsWith('photo-')){
    const c=cards.find(q=>q.dataset.key===h.slice(6))
    if(c){if(!selected.includes(c))filter('all');show(selected.indexOf(c))}
    return
  }
  if(viewer.open)viewer.close()
  if(h==='gallery'||categories.some(b=>b.dataset.scope===h)){
    filter(h)
    find('#gallery').scrollIntoView()
  }
}
window.addEventListener('hashchange',route)
route()
