// Assistente "IA" do painel: botão no meio da lateral direita. Lê os dados que já estão na tela e usa os formulários do próprio painel.
(()=>{
if(window.__IA)return;window.__IA=1;
const DONO='d79b6e02-dce8-4ea5-b702-49404ce0c7e0'; // só esta conta vê o botão
let tent=0;const esp=setInterval(()=>{let ok=false;try{ok=!!document.getElementById('sb')&&!!UID}catch(e){}if(ok){clearInterval(esp);if(UID==DONO&&EDIT&&!document.body.classList.contains('drv'))monta()}else if(++tent>7200)clearInterval(esp)},500);

function monta(){
const css=document.createElement('style');css.textContent=`
#iab{position:fixed;z-index:34;right:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:5px;width:44px;padding:13px 0 12px;border:1px solid #ffffff59;border-right:0;border-radius:12px 0 0 12px;background:var(--blue);color:#fff;font-weight:700;font-size:15px;box-shadow:0 8px 24px #0c234047;transition:width .18s var(--ez),background .15s}#iab:hover{width:50px;background:var(--blue2)}#iab.ab{display:none}
#iap{position:fixed;z-index:34;right:16px;top:50%;width:min(390px,calc(100vw - 32px));height:min(620px,calc(100dvh - 110px));transform:translateY(-50%);display:flex;flex-direction:column;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:var(--sh2);overflow:hidden}#iap[hidden]{display:none}
#iap header{display:flex;align-items:center;gap:8px;padding:12px 12px 12px 16px;border-bottom:1px solid var(--line)}#iap header b{font-size:16px;font-weight:600;margin-right:auto}
#iam{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.iaq,.iar{max-width:92%;padding:9px 12px;border-radius:12px;overflow-wrap:anywhere}.iaq{align-self:flex-end;background:var(--blue);color:#fff;white-space:pre-wrap}.iar{align-self:flex-start;background:var(--row);border:1px solid var(--line)}
.iar p{margin:0 0 6px}.iar p:last-child{margin:0}.iar ul{margin:4px 0 0;padding-left:18px}.iar li{margin:3px 0}.iab2{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.iab2 .btn{white-space:normal;text-align:left;padding-block:4px}
#iaf{display:flex;gap:8px;align-items:flex-end;padding:12px;border-top:1px solid var(--line)}#iaf textarea{flex:1;resize:none;min-height:42px;max-height:120px;font-size:14px;line-height:1.4;padding:10px 12px}#iaf .btn{min-height:42px}
@media(max-width:960px){#iap{right:8px;left:8px;width:auto;top:auto;bottom:calc(72px + env(safe-area-inset-bottom,0px));transform:none;height:min(560px,calc(100dvh - 160px))}#iaf textarea{font-size:16px}}
@media print{#iab,#iap{display:none!important}}`;document.head.appendChild(css);
const b=document.createElement('button');b.id='iab';b.type='button';b.setAttribute('aria-label','Abrir assistente IA');b.setAttribute('aria-expanded','false');b.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.900 5.600L19.500 10.500l-5.600 1.900L12 18l-1.900-5.600L4.500 10.500l5.600-1.900zM19 16v4M17 18h4"/></svg>IA';
const p=document.createElement('section');p.id='iap';p.hidden=true;p.setAttribute('aria-label','Assistente IA');
p.innerHTML=`<header><b>IA da frota</b><button class="btn g s" id="ial" type="button">Pedidos</button><button class="btn g s" id="ian" type="button">Limpar</button><button class="ib" id="iax" type="button" aria-label="Fechar assistente">${ic('x')}</button></header><div id="iam" role="log" aria-live="polite"></div><form id="iaf" style="grid-template-columns:none"><textarea id="iat" rows="1" placeholder="Pergunte ou peça" aria-label="Mensagem para a IA"></textarea><button class="btn" type="submit">Enviar</button></form>`;
document.body.append(b,p);
const M=$('#iam'),T=$('#iat');let PEND=null,H=[];
const guarda=()=>ss.s('iaconv',JSON.stringify(H.slice(-40)));
const LP='ia-pedidos',peds=()=>{try{return JSON.parse(localStorage.getItem(LP)||'[]')}catch(e){return[]}},gPeds=l=>{try{localStorage.setItem(LP,JSON.stringify(l));return true}catch(e){return false}};
const bt=(t,c,g)=>`<button type="button" class="btn s${g?' g':''}" data-ia="${esc(c)}">${esc(t)}</button>`,bs=(...x)=>`<div class="iab2">${x.join('')}</div>`,P=t=>`<p>${t}</p>`,ul=l=>`<ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const ir=(t,r)=>`<button type="button" class="btn s g" data-go="${esc(r)}">${esc(t)}</button>`;
const V=v=>`<b>${esc(vn(v.placa||v))}</b>`;
function poe(k,h){const d=document.createElement('div');d.className=k?'iaq':'iar';k?d.textContent=h:d.innerHTML=h;M.appendChild(d);M.scrollTop=M.scrollHeight}
const diz=(k,h)=>{H.push([k,h]);guarda();poe(k,h)};
const INI=P('Pergunte sobre a frota ou diga o que quer alterar.')+bs(bt('Quem preciso cobrar?','Quem preciso cobrar?',1),bt('Quanto gastei este ano?','Quanto gastei este ano?',1),bt('Lançar serviço','Lançar serviço',1),bt('Pedir atualização do painel','Quero pedir uma atualização do painel',1));
function abre(){p.hidden=false;b.classList.add('ab');b.setAttribute('aria-expanded','true');M.scrollTop=M.scrollHeight;if(innerWidth>960)T.focus()}
function fechaIA(){p.hidden=true;b.classList.remove('ab');b.setAttribute('aria-expanded','false');b.focus()}
b.onclick=abre;$('#iax').onclick=fechaIA;$('#ian').onclick=()=>{H=[];PEND=null;guarda();M.innerHTML='';poe(0,INI)};$('#ial').onclick=()=>diz(0,listaPed());
p.addEventListener('keydown',e=>{if(e.key=='Escape')fechaIA()});
T.oninput=()=>{T.style.height='auto';T.style.height=Math.min(120,T.scrollHeight+2)+'px'};
T.onkeydown=e=>{if(e.key=='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();envia1()}};
$('#iaf').onsubmit=e=>{e.preventDefault();envia1()};
function envia1(){const t=T.value.trim();if(!t)return;T.value='';T.style.height='';pergunta(t)}
async function pergunta(t){diz(1,t);let r;try{r=await responde(t)}catch(e){console.error(e);r=P('Não consegui concluir isso. Tente escrever de outro jeito.')}if(r)diz(0,r)}
M.onclick=async e=>{const x=e.target.closest('[data-ia]');if(!x)return;const c=x.dataset.ia;
 if(c=='#sim'||c=='#nao'){const q=PEND;PEND=null;if(!q)return diz(0,P('Essa confirmação já passou. Peça de novo, por favor.'));if(c=='#nao')return diz(0,P('Certo, não alterei nada.'));const ok=await q();return diz(0,P(ok?'Pronto, alteração salva.':'Não foi salvo. Veja o aviso no topo da tela.'))}
 if(c=='#copia'){const l=peds();return copia('Alterações para o painel Gestão da Frota:\n'+l.map((q,i)=>`${i+1}. ${q.t} (${q.d})`).join('\n'))}
 if(c.startsWith('#ped:'))return diz(0,novoPed(c.slice(5)));
 if(c.startsWith('#tira:')){const l=peds(),i=l.findIndex(q=>q.i==c.slice(6));if(i>=0){l.splice(i,1);gPeds(l)}return diz(0,listaPed())}
 pergunta(c)};
async function copia(t){try{await navigator.clipboard.writeText(t);toast('Pedidos copiados.',1)}catch(e){toast('O navegador não deixou copiar. Selecione o texto e copie.')}}
function novoPed(t){const l=peds();l.push({i:nov(),t,d:dt(hojeL())});return gPeds(l)?P('Anotei o pedido:')+P('<b>'+esc(t)+'</b>')+P('Ele fica guardado neste navegador. Mudanças na estrutura do painel não são feitas por aqui: copie os pedidos e envie ao Claude.')+bs(bt('Copiar pedidos','#copia'),bt('Ver pedidos','Ver pedidos',1)):P('Não consegui guardar o pedido neste navegador.')}
function listaPed(){const l=peds();return l.length?P('Pedidos de atualização anotados:')+ul(l.map(q=>`${esc(q.t)} (${q.d}) <button type="button" class="x" data-ia="#tira:${q.i}">Remover</button>`))+bs(bt('Copiar pedidos','#copia')):P('Nenhum pedido anotado. Escreva, por exemplo: "Quero um gráfico de gasto por motorista".')}

// ---- leitura da frase
const tem=(n,w)=>new RegExp('(^|[^a-z0-9])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^a-z0-9])').test(n);
function achaMot(n){const l=D.motoristas.filter(m=>m.nome);const c=l.filter(m=>tem(n,low(m.nome))).sort((a,b)=>b.nome.length-a.nome.length);if(c[0])return c[0].nome;const f=l.filter(m=>{const w=low(m.nome).split(/\s+/)[0];return w.length>2&&tem(n,w)});return f.length==1?f[0].nome:''}
function achaV(n){const c=n.replace(/[^a-z0-9]/g,''),vs=D.veiculos.filter(v=>v.ativo!==false);
 let l=vs.filter(v=>{const x=low(v.placa).replace(/[^a-z0-9]/g,'');return x&&c.includes(x)});if(l.length)return l;
 l=vs.filter(v=>{const x=low(v.placa).replace(/[^a-z0-9]/g,'').slice(-4);return x.length==4&&/\d/.test(x)&&/[a-z]/.test(x)&&tem(n,x)});if(l.length)return l;
 return vs.filter(v=>[v.nome,v.modelo].some(z=>z&&(tem(n,low(z))||low(z).split(/\s+/).some(w=>w.length>2&&!/^(van|de|da|do|teste?)$/.test(w)&&tem(n,w)))))}
const CT=[[/\boleo\b/,'Troca de óleo'],[/pneu/,'Pneus'],[/\bfrei|pastilha/,'Freios'],[/suspens|amortec/,'Suspensão'],[/revis/,'Revisão geral'],[/eletric|bateria|farol|lampada/,'Elétrica'],[/lataria|pintura|funil|martel/,'Lataria/Pintura']],achaC=n=>(CT.find(([r])=>r.test(n))||[])[1]||'';
const nPt=s=>{s=s.replace(/\s/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return+s};
const N='(\\d[\\d.]*(?:,\\d+)?)';
function achaKm(n){let m=n.match(new RegExp(N+'\\s*(mil)?\\s*(?:km|quilomet)'))||n.match(new RegExp('\\b(?:km|quilometragem)\\b[^\\d]{0,40}?'+N+'\\s*(mil)?\\b'));return m?Math.round(nPt(m[1])*(m[2]?1000:1)):null}
function achaR(n){const m=n.match(new RegExp('r\\$\\s*'+N))||n.match(new RegExp(N+'\\s*(?:reais|real|conto)'))||n.match(new RegExp('\\bvalor\\b[^\\d]{0,12}'+N));return m?nPt(m[1]):null}
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),mais=k=>{const d=new Date();d.setDate(d.getDate()+k);return iso(d)};
function achaD(n){const m=n.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);if(m){const y=m[3]?(m[3].length==2?'20'+m[3]:m[3]):String(new Date().getFullYear()),s=y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'),d=new Date(s+'T12:00');return!isNaN(d)&&iso(d)==s?s:''}return/\bontem\b/.test(n)?mais(-1):/\bamanha\b/.test(n)?mais(1):/\bhoje\b/.test(n)?hojeL():''}
const MS=MESF.map(low);
function achaP(n){const h=hojeL(),y=(n.match(/\b(20\d\d)\b/)||[])[1],a=h.slice(0,4),i=MS.findIndex(x=>tem(n,x));
 if(i>=0){const k=(y||(i+1>+h.slice(5,7)?String(a-1):a))+'-'+String(i+1).padStart(2,'0');return[d=>d.slice(0,7)==k,'em '+ymL(k)]}
 if(/mes passado|ultimo mes/.test(n)){const k=prevYM(h);return[d=>d.slice(0,7)==k,'em '+ymL(k)]}
 if(/(este|esse|neste|nesse|do|no) mes/.test(n))return[d=>d.slice(0,7)==h.slice(0,7),'neste mês'];
 if(/12 meses/.test(n)){const k=mesesDe('12')[0];return[d=>d.slice(0,7)>=k,'nos últimos 12 meses']}
 if(/ano passado/.test(n))return[d=>d.slice(0,4)==String(a-1),'em '+(a-1)];
 if(y)return[d=>d.slice(0,4)==y,'em '+y];if(/(este|esse|neste|nesse|do|no) ano/.test(n))return[d=>d.slice(0,4)==a,'em '+a];
 if(/\bhoje\b/.test(n))return[d=>d==h,'hoje'];return[()=>true,'em todo o histórico']}
function qual(t,l){return P('Qual deles?')+bs(...l.slice(0,12).map(v=>bt(vn(v.placa)+(v.motorista?' ('+v.motorista+')':''),t+' '+v.placa,1)))}
function preenche(o){const f=$('#fm');if(!f)return;for(const k in o){const c=f.elements[k];if(!c||o[k]==null||o[k]==='')continue;c.value=o[k];c.dispatchEvent(new Event('input',{bubbles:true}));c.dispatchEvent(new Event('change',{bubbles:true}))}SUJO=true}
const ABR=P('Abri o formulário já preenchido com o que entendi. Confira e toque em salvar.');
const confirma=(h,fn)=>{PEND=fn;return h+bs(bt('Confirmar','#sim'),bt('Cancelar','#nao',1))};

function responde(t){
 const n=low(t).replace(/\s+/g,' ').trim();PEND=null;
 if(/^(oi|ola|bom dia|boa tarde|boa noite|ajuda|o que voce faz)\b.{0,12}$/.test(n))return INI+P('Exemplos:')+ul(['"Lança troca de óleo no Kwid, 45.000 km, R$ 180"','"Passa o Uno para o Marcos"','"Atualiza o km do Polo para 32.000"','"Qual veículo mais gastou este ano?"']);
 if(/^(ver|mostra\w*|lista\w*|quais)?\s*(os |meus )*pedidos( anotados)?\??$/.test(n))return listaPed();
 if(/pedir uma atualizacao do painel/.test(n))return P('Escreva o que quer mudar no painel, começando com "quero". Exemplo: "Quero um gráfico de gasto por motorista".');
 if(/\b(tema|modo|fundo)\b.*\b(escuro|claro)\b/.test(n)){const q=/escuro/.test(n)?'dark':'light';if(TEMA!=q)$('#tm0').click();return P('Tema '+(q=='dark'?'escuro':'claro')+' ativado.')}
 let vs=achaV(n);const mo=achaMot(n),cat=achaC(n),km=achaKm(n),rs=achaR(n),da=achaD(n);
 if(vs.length>1&&mo){const z=vs.filter(v=>low(v.motorista)==low(mo));if(z.length)vs=z}
 const v=vs.length==1?vs[0]:null,perg=/\?|^(qual|quais|quanto|quanta|quantos|quantas|quem|quando|onde|como|tem|mostr|list|ver|me (diga|fala|mostr))/.test(n);
 const lanca=/\b(lanc[aeo]\w*|registr\w*|adicion\w*|inclu\w*|anot\w*|cadastr\w*|coloc\w*|agend\w*|program(a|e|ar)|cri(a|e|ar)|nov[ao])\b/.test(n)&&!perg,muda=/\b(alter\w*|mud(a|e|ar)|troc(a|ar|que|ou)|atualiz(a|e|ar)|corrig\w*|edit\w*|pass(a|e|ar|ou)|coloc\w*|defin\w*|ajust\w*)\b/.test(n)&&!perg;
 const painel=/\b(graficos?|botao|botoes|telas?|abas?|cor|cores|coluna|layout|logo|menu|submenu|relatorio (novo|de|por)|dashboard|dash|painel|funcao|funcionalidade|sistema|atualizacao|fonte|letra|card|cartao|campo)\b/.test(n);
 if(!perg&&painel&&(/^(eu )?(quero|queria|preciso|gostaria)\b/.test(n)||lanca||muda||/\b(tir(a|e|ar)|remov\w*|aument\w*|diminu\w*|escond\w*|faz|faca|bot(a|e|ar))\b/.test(n)))return novoPed(t);

 // ---- alterações
 if(!perg&&/\b(exclu\w*|apag\w*|delet\w*|remov\w*)\b/.test(n)){const r=/multa/.test(n)?['multas-registros','Registros de multas']:/checag/.test(n)?['checagens-registros','Registros de checagem']:/motorista/.test(n)?['motoristas','Motoristas']:/oficina/.test(n)?['oficinas','Oficinas']:/veiculo|carro/.test(n)?['veiculos','Veículos']:['servicos','Serviços'];return P('Por segurança eu não excluo nada. Abra a tela e use o botão Excluir do registro.')+bs(ir('Abrir '+r[1],r[0]))}
 if(!perg&&/\bmultas?\b/.test(n)&&lanca){if(vs.length>1)return qual(t,vs);formMulta(null,v?v.placa:'');preenche({data:da,valor:rs,motorista:mo||(v?v.motorista:'')});return ABR}
 if(!perg&&/\bchecage/.test(n)&&lanca){if(vs.length>1)return qual(t,vs);formCheck(null,v?v.placa:'');preenche({data:da});return P('Abri a checagem. As 7 fotos continuam obrigatórias.')}
 if(!perg&&lanca&&/\b(veiculo|carro)\b/.test(n)&&!v&&!cat){formVeic();return P('Abri o cadastro de veículo.')}
 if(!perg&&lanca&&/\bmotorista\b/.test(n)&&!vs.length){formMot();const m=t.match(/motorista\s+(?:chamado\s+|novo\s+)?([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ ]+)/i);if(m)preenche({nome:m[1].trim()});return P('Abri o cadastro de motorista.')}
 if(!perg&&lanca&&/\boficina\b/.test(n)&&!vs.length&&!cat&&rs==null&&!/servico/.test(n)){formOfi();return P('Abri o cadastro de oficina.')}
 if(!perg&&(/troca\w* (de |o )?motorista/.test(n)||(muda&&(mo||/\bmotorista\b/.test(n))&&(vs.length||/\bmotorista\b/.test(n))&&!cat&&km==null))){if(vs.length>1)return qual(t,vs);formTroca();preenche({placa:v?v.placa:'',data:da,novo:v&&low(v.motorista)==low(mo)?'':mo});return ABR}
 if(!perg&&km!=null&&!cat&&!/servico/.test(n)&&(muda||lanca||/\bkm\b/.test(n))){if(!vs.length)return P('De qual veículo é essa quilometragem? Escreva o nome ou a placa junto.');if(vs.length>1)return qual(t,vs);
  const id=v.id,a=has(v.km)?+v.km:null;return confirma(P(`Mudar o KM atual de ${V(v)} de <b>${a==null?'não informado':a.toLocaleString('pt-BR')}</b> para <b>${km.toLocaleString('pt-BR')}</b>?`)+(a!=null&&km<a?P('Atenção: o novo KM é menor que o atual.'):''),()=>{const w=D.veiculos.find(x=>x.id==id);return w?save('veiculos',{...w,km},'KM atualizado.'):false})}
 if(!perg&&muda&&vs.length){const m=n.match(/\b(loja|finalidade|modelo|renavam)\b/),x=m&&t.match(/.*\b(?:para|pra|por)\s+(?:a\s+|o\s+)?(.+?)[.!]?$/i);if(m&&x){if(vs.length>1)return qual(t,vs);const k=m[1];let nv=x[1].trim();if(k=='loja')nv=D.veiculos.map(lojaOf).find(l=>l&&low(l)==low(nv))||nv.toUpperCase();const id=v.id;return confirma(P(`Mudar <b>${k}</b> de ${V(v)} de <b>${esc(v[k]||'não informado')}</b> para <b>${esc(nv)}</b>?`),()=>{const w=D.veiculos.find(z=>z.id==id);return w?save('veiculos',{...w,[k]:nv},'Veículo atualizado.'):false})}}
 if(!perg&&(/servico|manutenc/.test(n)&&lanca||cat&&(lanca||rs!=null||km!=null||muda||/\b(fiz|fizemos|trocamos|troquei)\b/.test(n))||lanca&&v&&rs!=null)){if(vs.length>1)return qual(t,vs);
  const o=D.oficinas.find(x=>x.nome&&tem(n,low(x.nome))),mf=t.match(/\boficina\s+([^,.;]+)/i),fut=da&&da>hojeL()||/\b(agend\w*|program(a|e|ar))\b/.test(n);
  formServ(null,v?v.placa:'');preenche({data:da,cat:cat||(v?'Outros':''),valor:rs,km,tipo:/preventiv/.test(n)||cat=='Troca de óleo'||cat=='Revisão geral'?'Preventiva':'',status:fut?'Programada':'',oficina:o?o.nome:mf?mf[1].replace(/\s+(por|no valor|com|r\$).*$/i,'').trim():'',desc:cat||''});return v?ABR:P('Abri o lançamento de serviço. Escolha o veículo e confira os dados.')}
 if(!perg&&muda&&v)return P(`Abra o cadastro de ${V(v)} para alterar, ou diga o campo. Exemplo: "Muda a loja do ${esc(v.nome)} para MATRIZ".`)+bs(ir('Abrir veículo','ficha-'+v.placa));

 // ---- navegação
 if(!perg&&/^(abr|vai|ir |entra|leva)/.test(n)){const e=Object.entries(RT).filter(([,x])=>x[2][0]!='>').find(([k,x])=>n.includes(low(x[0]))||tem(n,k));if(e){go(e[0]);return P('Abri '+esc(e[1][0])+'.')}if(v){go('ficha-'+v.placa);return P('Abri '+V(v)+'.')}}

 // ---- perguntas
 const nl=LJ?P('Considerando só o filtro de loja ligado no topo: '+esc(LJ=='__'?'sem loja definida':LJ)+'.'):'',per=achaP(n),ok=m=>m.data&&per[0](m.data)&&inL(m.placa);
 const dono=!vs.length&&mo?D.veiculos.filter(x=>x.ativo!==false&&low(x.motorista)==low(mo)):[];
 if(/multa/.test(n)){let l=D.multas.filter(m=>ok(m)&&(!vs.length||vs.some(x=>x.placa==m.placa))&&(!mo||vs.length||low(m.motorista)==low(mo)));if(/abert|pendent|pagar/.test(n))l=l.filter(m=>m.status=='Pendente');const s=l.reduce((a,m)=>a+(+m.valor||0),0);return P(l.length?`<b>${l.length} multa(s)</b> ${per[1]}, somando <b>${brl(s)}</b>.`:`Nenhuma multa encontrada ${per[1]}.`)+(l.length?ul(l.sort((a,b)=>b.data.localeCompare(a.data)).slice(0,8).map(m=>`${V(m.placa)}, ${dt(m.data)}: ${brl(m.valor)}, ${esc(m.status||'')}`)):'')+nl+bs(ir('Abrir Multas','multas'))}
 if(/gast|custo|custou|despesa|valor total/.test(n)){const l=D.manut.filter(m=>ok(m)&&m.status=='Finalizada'&&(!vs.length||vs.some(x=>x.placa==m.placa))&&(!cat||m.cat==cat)&&(!dono.length||dono.some(x=>x.placa==m.placa)));
  const s=l.reduce((a,m)=>a+(+m.valor||0),0),g=k=>{const o={};l.forEach(m=>{const x=k(m)||'Não informado';o[x]=(o[x]||0)+(+m.valor||0)});return Object.entries(o).sort((a,b)=>b[1]-a[1])};
  const of=/oficina/.test(n),r=of?g(m=>m.oficina):/categoria|tipo/.test(n)?g(m=>m.cat):vs.length==1||dono.length==1?g(m=>m.cat):g(m=>vn(m.placa)),q=v?' com '+V(v):dono.length?' com o(s) veículo(s) de '+esc(mo):'';
  if(!l.length)return P(`Não há serviço finalizado${q}${cat?' de '+esc(cat):''} ${per[1]}.`)+nl;
  return P(/\bmais\b|maior/.test(n)?`Maior gasto ${per[1]}: <b>${esc(r[0][0])}</b>, com <b>${brl(r[0][1])}</b>. Total: ${brl(s)}.`:`Gasto${q}${cat?' em '+esc(cat):''} ${per[1]}: <b>${brl(s)}</b>, em ${l.length} serviço(s) finalizado(s).`)+(r.length>1||of?ul(r.slice(0,8).map(([k,x])=>`${esc(k)}: ${brl(x)}`)):'')+nl}
 if(/cobrar|calibr|\bagua\b|checage/.test(n)){const l=calc().rows.filter(r=>r.todo&&(!vs.length||vs.some(x=>x.placa==r.v.placa)));return P(l.length?`<b>${l.length} veículo(s)</b> para cobrar:`:'Ninguém para cobrar agora.')+(l.length?ul(l.map(r=>`${V(r.v)}, ${esc(r.v.motorista||'sem motorista')}: ${esc(r.todo.toLowerCase())}`)):'')+nl+bs(ir('Abrir Checagem','checagens'))}
 if(/\boleo\b/.test(n)){const l=calc().rows.filter(r=>vs.length?vs.some(x=>x.placa==r.v.placa):/TROCAR|NOTIFICAR/.test(r.so)),sh=calc().rows.filter(r=>r.so=='SEM HISTÓRICO').length;return P(l.length?'Troca de óleo:':'Nenhum veículo com troca de óleo vencendo.')+(l.length?ul(l.map(r=>`${V(r.v)}: ${esc(frs(r.so))}${r.prox?', próxima com '+r.prox.toLocaleString('pt-BR')+' km':''}`)):'')+(!vs.length&&sh?P(`${sh} veículo(s) ainda sem troca de óleo lançada com KM, então o alerta não funciona para eles.`):'')+nl}
 if(/document|ipva|licenc|seguro|\bcnh\b|vencid|vencend/.test(n)){const l=[],c=(q,k,d)=>{if(!d)return;const x=dleft(d);if(x<=30)l.push([x,`${q}, ${k}: ${x<0?'vencido em':'vence em'} ${dt(d)}`])};VA().forEach(x=>{c(V(x),'IPVA',x.ipva);c(V(x),'licenciamento',x.lic);c(V(x),'seguro',x.seguro)});D.motoristas.forEach(m=>c('<b>'+esc(m.nome)+'</b>','CNH',m.cnhVenc));l.sort((a,b)=>a[0]-b[0]);return P(l.length?'Vencidos ou vencendo em até 30 dias:':'Nenhum documento cadastrado está vencido ou vence em até 30 dias.')+(l.length?ul(l.map(x=>x[1])):'')+nl+bs(ir('Abrir Documentos','documentos'))}
 if(/atrasad|programad|agendad/.test(n)){const l=D.manut.filter(m=>m.status=='Programada'&&inL(m.placa)&&(!/atrasad/.test(n)||atrD(m))&&(!vs.length||vs.some(x=>x.placa==m.placa))).sort((a,b)=>(a.data||'').localeCompare(b.data||''));return P(l.length?`<b>${l.length} serviço(s)</b>:`:'Nenhum serviço nessa situação.')+(l.length?ul(l.slice(0,10).map(m=>`${V(m.placa)}, ${dt(m.data)}: ${esc(m.cat||'')}${atrD(m)?', '+atrD(m)+' dia(s) de atraso':''}`)):'')+nl}
 if(/observac/.test(n)){const l=CK().filter(x=>x.obs&&String(x.obs).trim()&&x.obsStatus!='Resolvido'&&inL(x.placa)&&(!vs.length||vs.some(z=>z.placa==x.placa)));return P(l.length?'Observações em aberto:':'Nenhuma observação em aberto.')+(l.length?ul(l.slice(0,10).map(x=>`${V(x.placa)}, ${dt(x.data)}: ${esc(x.obs)}`)):'')+nl}
 if(/sem motorista/.test(n)){const l=VA().filter(x=>!x.motorista);return P(l.length?'Sem motorista:':'Todos os veículos têm motorista.')+(l.length?ul(l.map(V)):'')+nl}
 if(/servico|manutenc|conserto/.test(n)||(cat&&perg)){const l=D.manut.filter(m=>ok(m)&&(!vs.length||vs.some(x=>x.placa==m.placa))&&(!cat||m.cat==cat)&&(!dono.length||dono.some(x=>x.placa==m.placa))).sort((a,b)=>b.data.localeCompare(a.data));return P(l.length?`<b>${l.length} serviço(s)</b> ${per[1]}${l.length>8?', os 8 mais recentes':''}:`:`Nenhum serviço encontrado ${per[1]}.`)+(l.length?ul(l.slice(0,8).map(m=>`${V(m.placa)}, ${dt(m.data)}: ${esc(m.cat||'')}, ${has(m.valor)?brl(m.valor):'sem valor'}, ${esc(stX(m))}`)):'')+nl+bs(ir('Abrir Serviços','servicos'))}
 if(/quant\w+ (veiculo|carro)/.test(n))return P(`<b>${VA().length} veículo(s)</b> ativo(s).`)+nl;
 if(/quant\w+ motorista/.test(n))return P(`<b>${D.motoristas.length} motorista(s)</b> cadastrado(s).`);
 if(dono.length)return P(`${esc(mo)} dirige:`)+ul(dono.map(V))+bs(ir('Abrir veículo','ficha-'+dono[0].placa));
 if(mo&&!vs.length)return P(`${esc(mo)} está cadastrado, sem veículo no nome dele.`);
 if(v){const r=calc().rows.find(x=>x.v.id==v.id),u=D.manut.filter(m=>m.placa==v.placa&&m.status=='Finalizada'&&m.data).sort((a,b)=>b.data.localeCompare(a.data))[0];return P(V(v))+ul([`Motorista: ${esc(v.motorista||'sem motorista')}`,`Loja: ${esc(lojaOf(v)||'não definida')}`,`KM atual: ${has(v.km)?(+v.km).toLocaleString('pt-BR'):'não informado'}`,`Último serviço: ${u?esc(u.cat||'')+' em '+dt(u.data):'nenhum'}`,...(r?[`Cobrar: ${esc(r.todo||'nada')}`]:[])])+bs(ir('Abrir veículo','ficha-'+v.placa))}
 if(vs.length>1)return qual(t,vs);
 if(!perg&&/^(eu )?(quero|queria|preciso|gostaria)\b/.test(n))return novoPed(t);
 return P('Não entendi essa. Tente citar o veículo, a placa ou o motorista. Se for uma mudança no painel, posso anotar como pedido.')+bs(bt('Anotar como pedido','#ped:'+t))}

try{H=JSON.parse(ss.g('iaconv')||'[]')}catch(e){H=[]}poe(0,INI);H.forEach(([k,h])=>poe(k,h));
}
})();
