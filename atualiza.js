// Mantém o painel sempre na versão mais nova, na mesma aba, e permite instalar como aplicativo.
(()=>{
if(top!==self)return;
const eu=document.currentScript,l=document.createElement('link');l.rel='manifest';l.href=eu.dataset.app;document.head.appendChild(l);
const minha=Date.parse(document.lastModified),CH='versao-tentada';let indo=false,ultima=0;
// assistente IA: só no painel do gestor, nunca na página do motorista
if(eu.dataset.app=='app.webmanifest'){const s=document.createElement('script');s.src='ia.js?v='+minha;document.head.appendChild(s)}
const guarda=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},le=k=>{try{return sessionStorage.getItem(k)||''}catch(e){return''}};
// não interrompe quem está digitando, salvando, com formulário aberto ou com fotos tiradas
const ocupado=()=>!!document.querySelector('dialog[open],#lp.on,.ft.ok,#lb')||/^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement||{}).tagName||'');
async function ve(){
  if(indo||!navigator.onLine)return;
  if(Date.now()-ultima<15000)return;ultima=Date.now();
  try{
    const r=await fetch(location.pathname,{method:'HEAD',cache:'no-store'}),h=r.headers.get('last-modified');
    if(!r.ok||!h)return;const nova=Date.parse(h);
    if(!(nova-minha>1500)||le(CH)==String(nova))return;
    if(ocupado()){ultima=0;return}
    indo=true;guarda(CH,String(nova));guarda('salvo','Painel atualizado para a versão nova.');guarda('rolagem',String(scrollY));
    document.body.style.transition='opacity .2s';document.body.style.opacity='0';
    setTimeout(()=>location.reload(),document.hidden?0:220);
  }catch(e){}
}
setTimeout(ve,6000);setInterval(ve,60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ve()});addEventListener('online',ve);
})();
