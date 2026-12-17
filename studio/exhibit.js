// Keep the control surfaces native. Only offer a way out of a stalled first load.
(() => {
  const styles=document.createElement('style');
  styles.textContent='.rv header a.rv-brand{gap:14px;margin-right:12px}.dp-logo{text-decoration:none}.rv .rv-vehicle .short-name{display:none}@media(max-width:850px){.rv header a.rv-brand{margin-right:5px}}@media(max-width:540px){.rv .rv-vehicle .short-name{display:inline}.rv .rv-vehicle .full-name{display:none}}'+
   '.exhibit-rescue{position:fixed;inset:auto 12px calc(18px + env(safe-area-inset-bottom,0px));margin:auto;width:max-content;max-width:calc(100% - 24px);z-index:9999;background:#11171bf7;color:#fffcf3;font:13px/1.6 system-ui,sans-serif;text-align:center;padding:14px 20px;border-radius:17px;border:1px solid #ffffff29;box-shadow:0 8px 46px #0006}'+
   '.exhibit-rescue a,.exhibit-rescue button{display:inline-block;color:#f5d495;font:inherit;background:none;padding:10px 9px 4px;border:0;text-decoration:underline;cursor:pointer}';
  document.head.append(styles);
  let card;
  function done(){
    return !!document.querySelector('.rv-rail button,.dp-car:enabled,.rn-shutter:enabled,.rv-vehicle,.top-bar,.rv-tools');
  }
  function display(){
    if(card||done()) return;
    card=document.createElement('aside');card.className='exhibit-rescue';card.role='status';
    card.innerHTML='<div>还没看到车？可以先看 4K 样片</div><a href="./looks/">看选色册</a><button type="button">重新加载</button><a href="../#wrap">展示中心</a>';
    card.querySelector('button').onclick=()=>location.reload();
    document.body.append(card);
    const ready=new MutationObserver(()=>{if(done()){card.remove();ready.disconnect()}});
    ready.observe(document.getElementById('root'),{subtree:true,childList:true,attributes:true,attributeFilter:['disabled']});
  }
  window.addEventListener('vite:preloadError',display,{once:true});
  setTimeout(display,12000);
})();
