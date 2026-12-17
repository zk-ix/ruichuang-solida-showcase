(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const choices=[...document.querySelectorAll('.picker')];
 const main=$('photo'),dialog=$('handoff'),root='https://zk-ix.github.io/ruichuang-solida-showcase/';
 let current=0,seq=0,down,suppress=false;
 function local(url){return location.protocol==='file:' ? url.replace('studio/?','studio/index.html?') : url}
 function apply(k){
   const b=choices[k], data=b.dataset;
   const name=b.querySelector('strong').textContent,colour=b.querySelector('small').textContent;
   const hash='#rc1='+data.code;
   const to=local('studio/?lang=zh'+hash);
   $('start').href=to;main.href=to;main.setAttribute('aria-label','在工坊打开 '+name+' '+colour);
   $('reel').href=local('studio/?lang=zh&roadtrip=1&reel=1'+hash);
   $('desk').href=local('studio/?lang=zh&desk=1'+hash);
   $('scene').textContent=data.place;$('car').textContent=name;
   $('film').textContent=colour;$('sku').textContent=data.sku;
   for(const item of choices)item.setAttribute('aria-pressed',String(item===b));
   current=k;
   try{history.replaceState({...history.state,rcPaint:data.no},'')}catch{}
 }
 async function select(k){
   const serial=++seq;
   k=(choices.length+k)%choices.length;
   main.removeAttribute('aria-busy');
   if(k===current){$('scene').textContent=choices[k].dataset.place;return}
   const {no,place}=choices[k].dataset;
   const img=new Image();img.alt=place+' · '+choices[k].getAttribute('aria-label');
   img.id='still';img.width=1600;img.height=900;img.draggable=false;
   main.setAttribute('aria-busy','true');
   for(const group of ['wide','thumb']){
     img.src='studio/looks/'+group+'/'+no+'.webp';
     try{await img.decode()}catch{}
     if(serial!==seq)return;
     if(img.naturalWidth)break;
   }
   main.removeAttribute('aria-busy');
   if(!img.naturalWidth){$('scene').textContent='图片未加载，请重试';return}
   $('still').replaceWith(img);apply(k);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&img.animate){
     img.animate([{opacity:.72},{opacity:1}],{duration:230,easing:'ease-out'});
   }
 }
 choices.forEach((button,k)=>{
   button.addEventListener('click',()=>select(k));
   button.addEventListener('keydown',e=>{
     if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
     e.preventDefault();
     const next=(k+(e.key==='ArrowLeft'?-1:1)+choices.length)%choices.length;
     choices[next].focus();select(next);
   });
 });
 main.addEventListener('pointerdown',e=>{
   down=e.isPrimary&&e.button===0 ? [e.pointerId,e.clientX,e.clientY] : null;
   suppress=false;
   if(down)main.setPointerCapture(e.pointerId);
 });
 main.addEventListener('pointercancel',()=>{down=null});
 main.addEventListener('pointerup',e=>{
   if(down?.[0]!==e.pointerId)return;
   const dx=e.clientX-down[1],dy=e.clientY-down[2];down=null;
   if(Math.hypot(dx,dy)>13)suppress=true;
   if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)*1.3)select(current+(dx<0?1:-1));
 });
 main.addEventListener('click',e=>{if(suppress&&e.detail>0)e.preventDefault();suppress=false});
 document.querySelectorAll('[data-scan]').forEach(b=>b.addEventListener('click',()=>{
   const look=b.dataset.scan==='look', data=choices[current].dataset;
   const url=look?root+'studio/?lang=zh#rc1='+data.code:root;
   $('copied').textContent='';
   $('qr-title').textContent=look?'试试这款膜色':'扫码打开展示中心';
   $('qr-label').textContent=look?$('car').textContent+' · '+$('film').textContent:'广州睿创 · 新厂漫游与 3D 改色';
   $('qr').src='showroom/code-'+(look?data.no:'home')+'.png';
   $('go').href=url;
   if(dialog.showModal)dialog.showModal();else location.href=url;
 }));
 $('copy').onclick=async()=>{
    const link=$('go').href;
    try{await navigator.clipboard.writeText(link);$('copied').textContent='链接已复制'}
    catch{$('copied').textContent=link}
 };
 dialog.addEventListener('click',e=>{
   if(e.target!==dialog)return;
   const rect=dialog.getBoundingClientRect();
   if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();
 });
 const saved=choices.findIndex(b=>b.dataset.no===history.state?.rcPaint);
 apply(0);if(saved>0)select(saved);
})();
