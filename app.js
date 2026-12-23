const $ = s => document.querySelector(s);
const icons = {
  home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8"/>',
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  play:'<path d="m8 4 12 8-12 8z"/>',
  flag:'<path d="M5 22V3m0 1c5-4 9 4 15 0v11c-6 4-10-4-15 0"/>',
  heart:'<path d="M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6z"/>',
  film:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4"/>',
  history:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>'}
function slopMedal(){
  const points=Array.from({length:32},(_,i)=>{const a=Math.PI*i/16-Math.PI/2,r=i%2?15:19;return (22+Math.cos(a)*r).toFixed(1)+','+(21+Math.sin(a)*r).toFixed(1)}).join(' ');
  return '<svg class="medal" viewBox="0 0 44 48" aria-hidden="true"><path class="medal-ribbon" d="M12 30 9 47l10-5 4 5 5-15 5 14 4-5 6 3-10-19z"/><polygon class="medal-rim" points="'+points+'"/><circle class="medal-face" cx="22" cy="21" r="11.5"/><g class="medal-grin"><path d="M15 18q2-4 4 0m6 0q2-4 4 0" fill="none"/><path d="M15 22q7 12 14 0z" fill="#d9ff63"/><path d="M16 25h12m-6-3v6" fill="none" stroke="#11140b"/></g></svg>';
}
function uniqueMedal(){
  const points=Array.from({length:32},(_,i)=>{const a=Math.PI*i/16-Math.PI/2,r=i%2?15:19;return (22+Math.cos(a)*r).toFixed(1)+','+(21+Math.sin(a)*r).toFixed(1)}).join(' ');
  return '<svg class="medal white-medal" viewBox="0 0 44 48" aria-hidden="true"><path class="medal-ribbon" d="M12 30 9 47l10-5 4 5 5-15 5 14 4-5 6 3-10-19z"/><polygon class="medal-rim" points="'+points+'"/><circle class="medal-face" cx="22" cy="21" r="11.5"/><path class="medal-mark" d="m22 12 2.5 6.2 6.7.5-5.2 4.3 1.7 6.5-5.7-3.7-5.7 3.7 1.7-6.5-5.2-4.3 6.7-.5z"/></svg>';
}
function celebrate(rect,type){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=document.createElement('div');layer.className='puke-layer';layer.setAttribute('aria-hidden','true');
  const x=rect.left+rect.width/2,y=rect.top+rect.height/2;
  for(let i=0;i<22;i++){
    const e=document.createElement('span'),angle=(Math.PI*2*i/22)+Math.random()*.22,dist=100+Math.random()*240;
    e.textContent=type==='unique'?(i%2?'🦄':'🌈'):(i%5===0?'☣':'🤮');e.style.left=x+'px';e.style.top=y+'px';
    e.style.setProperty('--dx',Math.cos(angle)*dist+'px');e.style.setProperty('--dy',Math.sin(angle)*dist+'px');
    e.style.setProperty('--spin',(Math.random()*500-250)+'deg');e.style.setProperty('--size',(19+Math.random()*25)+'px');
    e.style.animationDelay=Math.random()*90+'ms';layer.append(e);
  }
  document.body.append(layer);setTimeout(()=>layer.remove(),1500);
}
document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon));
$('#search-icon').innerHTML=icon('search');
const catalog = [
  [1,'Город на орбите','Neon Atlas','Фантастика',18400, '02:18','Панорама города на краю далёкой планеты.'],
  [2,'Океан из стекла','Luma Studio','Природа',12600,'01:42','Бирюзовый мир с прозрачными волнами и далёкими мирами.'],
  [3,'Пески Марса','Red Frame','Фантастика',9800,'03:06','Путешествие по пустынным горизонтам красной планеты.'],
  [4,'Сны Юпитера','Dream Circuit','Арт',23100,'02:54','Абстрактный космос в прохладных лиловых тонах.'],
  [5,'Лес над облаками','Wild Render','Природа',7400,'01:36','Зелёные горные хребты под светящимся небом.'],
  [6,'Розовая сингулярность','Pixel Muse','Арт',15900,'02:07','Экспериментальная композиция с розовой планетой.'],
  [7,'Закат на Титане','Orbit Works','Короткометражки',6100,'04:12','Последние лучи солнца над фантастическим пейзажем.'],
  [8,'Подводные башни','Luma Studio','Арт',8300,'02:31','Архитектурная фантазия в холодной палитре.'],
  [9,'Врата рассвета','Frame Garden','Короткометражки',11200,'03:24','Сюрреалистический рассвет над горным миром.']
].map(([id,title,author,category,views,duration,description])=>({id,title,author,category,views,duration,description,seed:id,created:100-id}));
const categories=['Все','Фантастика','Природа','Арт','Короткометражки'];
let state;
try{state=JSON.parse(localStorage.getItem('aitube-state'))||{}}catch{state={}}
state.profiles ||= {};
state.current ||= '';
state.votes ||= {};
state.saved ||= {};
const watchId=new URLSearchParams(location.search).get('watch');
const params=new URLSearchParams(location.search);
let uploads=[], view=['discover','saved','mine','history'].includes(params.get('view'))?params.get('view'):'home', category='Все', query=params.get('q')||'', sort='unique', timer=null, objectUrl=null;
let shared=false, remoteVotes=[], syncQueue=Promise.resolve();
const client=localStorage.getItem('aitube-client')||('c'+Date.now()+Math.random().toString(36).slice(2));
localStorage.setItem('aitube-client',client);
function persist(){
  localStorage.setItem('aitube-state',JSON.stringify(state));
  if(shared){
    const snapshot=JSON.stringify({client,votes:state.votes,feedback:state.feedback||[]});
    syncQueue=syncQueue.catch(()=>{}).then(()=>fetch('/api/profile',{method:'POST',headers:{'Content-Type':'application/json'},body:snapshot})).catch(()=>toast('Не удалось синхронизировать оценки'));
  }
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>t.classList.remove('show'),2600)}
function current(){return state.current && state.profiles[state.current] ? state.profiles[state.current] : null}
function historyItems(){
  try{return (JSON.parse(localStorage.getItem('aitube-history'))||{})[state.current||'guest']||[]}catch{return []}
}
function recordHistory(id){
  let data;try{data=JSON.parse(localStorage.getItem('aitube-history'))||{}}catch{data={}}
  const key=state.current||'guest';
  data[key]=[{id:String(id),date:Date.now()},...(data[key]||[]).filter(x=>x.id!==String(id))].slice(0,200);
  localStorage.setItem('aitube-history',JSON.stringify(data));
}
window.addEventListener('storage',e=>{if(e.key==='aitube-history'&&view==='history'&&!watchId)render()});
function all(){return [...uploads,...catalog]}
function get(id){return all().find(v=>String(v.id)===String(id))}
function fmt(n){return n>=1000?(n/1000).toLocaleString('ru-RU',{maximumFractionDigits:1})+' тыс.':String(n)}
function nav(){
  const sections=[['home','Главная','home']];
  const personal=[['saved','Сохранённое','bookmark'],['history','История','history'],['mine','Мои видео','film'],['feedback','Обратная связь','flag']];
  function links(arr){return arr.map(([id,label,ic])=>'<button class="nav-item '+(view===id?'active':'')+'" data-view="'+id+'" title="'+label+'">'+icon(ic)+'<span class="nav-text">'+label+'</span></button>').join('')}
  $('#navigation').innerHTML=links(sections);$('#personal').innerHTML=links(personal);
  document.querySelectorAll('button[data-view]').forEach(b=>b.onclick=()=>{if(b.dataset.view==='feedback'){feedbackModal();return}if(watchId){location.href=location.pathname+'?view='+b.dataset.view;return}view=b.dataset.view;category='Все';query='';$('#search').value='';render();window.scrollTo(0,0)});
}
function render(){
  nav();document.body.dataset.view=watchId?'watch':view;
  const title={home:'',discover:'Видео',categories:'Категории',saved:'Сохранённое',history:'История',mine:'Мои видео'}[view];
  $('#feed-title').textContent=query?'Результаты поиска':title;
  $('#filters').innerHTML=categories.map(x=>'<button class="chip '+(category===x?'active':'')+'" data-cat="'+x+'">'+x+'</button>').join('');
  document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{category=b.dataset.cat;if(view==='home'&&category!=='Все')view='discover';render()});
  let list=all();
  if(view==='saved')list=list.filter(v=>current()&&(state.saved[state.current]||[]).includes(String(v.id)));
  if(view==='mine')list=list.filter(v=>current()&&v.owner===state.current);
  if(view==='history'){
    const ids=historyItems().map(x=>x.id);
    list=list.filter(v=>ids.includes(String(v.id))).sort((a,b)=>ids.indexOf(String(a.id))-ids.indexOf(String(b.id)));
  }
  $('#sort').hidden=view==='history';
  if(category!=='Все')list=list.filter(v=>v.category===category);
  if(query){const q=query.toLocaleLowerCase('ru');list=list.filter(v=>[v.title,v.author,v.category,v.description].join(' ').toLocaleLowerCase('ru').includes(q))}
  if(sort==='new')list.sort((a,b)=>b.created-a.created);
  if(sort==='popular')list.sort((a,b)=>b.views-a.views);
  if(sort==='quality')list.sort((a,b)=>score(b)-score(a)||b.views-a.views);
  if(view!=='history'&&sort==='unique')list.sort((a,b)=>votesFor('like',b.id)-votesFor('like',a.id)||votesFor('slop',a.id)-votesFor('slop',b.id)||b.created-a.created);
  if(view!=='history'&&sort==='slop')list.sort((a,b)=>votesFor('slop',b.id)-votesFor('slop',a.id)||votesFor('like',a.id)-votesFor('like',b.id)||b.created-a.created);
  if(view!=='history'&&sort==='recommended')list.sort((a,b)=>(b.created+score(b)*8)-(a.created+score(a)*8));
  const grid=$('#grid');
  if(!list.length){grid.innerHTML='<div class="empty">'+(query?'Ничего не найдено. Попробуйте другой запрос.':view==='saved'?'Сохранённые ролики появятся здесь.':view==='history'?'Здесь появятся просмотренные видео.':view==='mine'?'Здесь будут ваши загруженные видео.':'Нет видео в этой категории.')+'</div>';return}
  grid.innerHTML=list.map(v=>'<article class="card" tabindex="0" role="button" data-id="'+v.id+'" aria-label="Смотреть: '+esc(v.title)+'"><div class="thumb">'+(v.seed?'<canvas width="480" height="270"></canvas>':'<img alt="" src="'+v.preview+'">')+'<span class="duration">'+esc(v.duration)+'</span></div><div class="card-info"><h3>'+esc(v.title)+'</h3><div class="meta"><span class="author">'+esc(v.author)+'</span> · '+fmt(v.views)+' просмотров</div></div></article>').join('');
  grid.querySelectorAll('.card').forEach((el,i)=>{
    if(list[i].seed){
      paintWorld(el.querySelector('canvas'),list[i].seed);
      if(view!=='home'&&list[i].seed%3===0){
        const sticker=document.createElement('span');sticker.className='comic-sticker';
        sticker.textContent=list[i].seed%2===0?'БАБАХ!':'НЕЙРО!';el.querySelector('.thumb').append(sticker);
      }
    }
    el.onclick=()=>visitVideo(list[i].id);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();visitVideo(list[i].id)}};
  });
}
function votesFor(type,id){return [...Object.values(state.votes),...remoteVotes].filter(x=>x[String(id)]===type).length}
function score(v){return votesFor('like',v.id)-votesFor('slop',v.id)}
function videoLink(id){
  const url=new URL(location.href);url.search='';url.hash='';url.searchParams.set('watch',id);
  return url.toString();
}
function visitVideo(id){location.assign(videoLink(id))}
$('#search').value=query;
$('#search').oninput=e=>{if(watchId)return;query=e.target.value.trim();if(query&&['saved','mine'].includes(view))view='discover';render()};
$('#search').addEventListener('keydown',e=>{if(watchId&&e.key==='Enter'){location.href=location.pathname+'?view=discover&q='+encodeURIComponent(e.target.value.trim())}});
$('#sort').onchange=e=>{sort=e.target.value;render()};
document.querySelectorAll('.brand,.mobile-brand').forEach(a=>a.onclick=e=>{e.preventDefault();if(watchId){location.href=location.pathname;return}view='home';category='Все';query='';$('#search').value='';render();window.scrollTo(0,0)});
const dialog=$('#dialog');
function cleanup(){if(timer){clearInterval(timer);timer=null}if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=null}}
function closeDialog(){if(!watchId)cleanup();dialog.close()}
dialog.addEventListener('close',()=>{if(!watchId)cleanup()});
dialog.addEventListener('click',e=>{if(e.target===dialog)closeDialog()});
function modal(title,html){
  if(!watchId)cleanup();
  $('#dialog-content').innerHTML='<div class="dialog-inner"><div class="dialog-top"><h2>'+esc(title)+'</h2><button class="close" aria-label="Закрыть">×</button></div>'+html+'</div>';
  $('.close').onclick=closeDialog;if(!dialog.open)dialog.showModal();
}
function videoModal(title,html){
  cleanup();
  const page=$('#watch-page');page.hidden=false;
  page.innerHTML='<div class="watch-layout"><div class="watch-main"><div class="player-frame"><button class="fullscreen-btn" aria-label="На весь экран" title="На весь экран">⛶</button></div><h1>'+esc(title)+'</h1><div class="video-details"></div><section class="comments"><h2>Комментарии</h2><form id="comment-form"><textarea id="comment-text" maxlength="2000" rows="2" placeholder="Написать комментарий…" required></textarea><button class="primary">Отправить</button></form><div id="comment-list"></div></section></div><aside class="recommendations" aria-label="Рекомендации"></aside></div>';
  const tmp=document.createElement('div');tmp.innerHTML=html;
  const frame=page.querySelector('.player-frame'),player=tmp.querySelector('.player'),controls=tmp.querySelector('.play-controls');
  frame.prepend(player);if(controls)frame.append(controls);
  const details=page.querySelector('.video-details');while(tmp.firstChild)details.append(tmp.firstChild);
  const full=frame.querySelector('.fullscreen-btn');
  full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await frame.requestFullscreen()}catch{toast('Полноэкранный режим недоступен')}};
  renderRecommendations();initComments();
  document.title=title+' — AITube';
}
document.addEventListener('fullscreenchange',()=>{
  const b=$('.fullscreen-btn');if(b){const label=document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран';b.title=label;b.setAttribute('aria-label',label)}
});
function renderRecommendations(){
  const box=$('.recommendations');if(!box)return;
  const list=all().filter(v=>String(v.id)!==String(watchId)).sort((a,b)=>score(b)-score(a)||b.created-a.created);
  box.innerHTML='<h2>Рекомендации</h2>'+list.map(v=>'<a class="rec-card" href="'+esc(videoLink(v.id))+'"><div class="rec-thumb">'+(v.seed?'<canvas width="240" height="135"></canvas>':'<img alt="" src="'+esc(v.preview)+'">')+'<span>'+esc(v.duration)+'</span></div><div><h3>'+esc(v.title)+'</h3><p>'+esc(v.author)+'</p><p>'+fmt(v.views)+' просмотров</p></div></a>').join('');
  box.querySelectorAll('.rec-card').forEach((el,i)=>{if(list[i].seed)paintWorld(el.querySelector('canvas'),list[i].seed)});
}
async function initComments(){
  const form=$('#comment-form'),list=$('#comment-list');if(!form||!list)return;
  let localOnly=!shared;
  function localComments(){try{return JSON.parse(localStorage.getItem('aitube-comments')||'{}')}catch{return {}}}
  function display(items){
    list.innerHTML=items.length?items.map(c=>'<div class="comment"><div class="comment-avatar">'+esc(c.author.charAt(0).toUpperCase())+'</div><div><strong>'+esc(c.author)+'</strong><time>'+esc(new Date(c.date).toLocaleDateString('ru-RU'))+'</time><p>'+esc(c.text)+'</p></div></div>').join(''):'<p class="hint">Пока нет комментариев.</p>';
  }
  async function load(){
    if(!localOnly){
      try{const r=await fetch('/api/comments?video='+encodeURIComponent(watchId));if(!r.ok)throw new Error();const items=await r.json();if(!Array.isArray(items))throw new Error();display(items);return}catch{localOnly=true}
    }
    display(localComments()[watchId]||[]);
  }
  await load();
  form.onsubmit=async e=>{
    e.preventDefault();if(!requireProfile())return;
    const text=$('#comment-text').value.trim();if(!text)return;
    const c={video:watchId,author:current().name,text,date:new Date().toISOString()};
    try{
      if(localOnly){const data=localComments();(data[watchId] ||= []).unshift(c);localStorage.setItem('aitube-comments',JSON.stringify(data))}
      else{const r=await fetch('/api/comments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(c)});if(!r.ok)throw new Error()}
      form.reset();await load();toast('Комментарий добавлен');
    }catch{toast('Не удалось отправить комментарий')}
  };
}
function requireProfile(){if(current())return true;profileModal();toast('Сначала создайте локальный профиль');return false}
function profileModal(){
  if(current()){
    modal('Мой профиль','<p>'+esc(current().name)+'</p><p class="hint">Профиль хранится в этом браузере.</p><button class="secondary" id="logout">Выйти</button>');
    $('#logout').onclick=()=>{state.current='';persist();closeDialog();render();toast('Вы вышли из профиля')};return;
  }
  modal('Вход в AITube','<form class="form" id="profile-form"><p class="hint">Создайте профиль автора или откройте профиль, сохранённый в этом браузере.</p><label>Имя профиля<input id="name" required minlength="2" maxlength="32" placeholder="Например, Luna"></label><button class="primary">Продолжить</button></form>');
  $('#profile-form').onsubmit=async e=>{
    e.preventDefault();const name=$('#name').value.trim();if(name.length<2)return;
    const key=name.toLocaleLowerCase('ru'),button=$('#profile-form button');button.disabled=true;
    try{
      if(shared){
        const r=await fetch('/api/accounts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,client})});
        if(!r.ok){const err=await r.json();throw new Error(err.error||'Не удалось создать профиль')}
      }
      state.profiles[key] ||= {name};state.current=key;persist();closeDialog();render();toast('Профиль открыт');
    }catch(err){button.disabled=false;toast(err.message||'Не удалось открыть профиль')}
  };
}
function closeProfileMenu(){$('#profile-menu').hidden=true;$('#profile').setAttribute('aria-expanded','false')}
$('#profile').onclick=()=>{
  const menu=$('#profile-menu');if(!menu.hidden){closeProfileMenu();return}
  menu.innerHTML=current()?'<div class="menu-name">'+esc(current().name)+'</div><button id="menu-logout">Выйти</button>':'<div class="menu-name">Гость</div><button id="menu-login">Войти</button>';
  menu.hidden=false;$('#profile').setAttribute('aria-expanded','true');
  if(current())$('#menu-logout').onclick=()=>{state.current='';persist();closeProfileMenu();render();toast('Вы вышли из профиля')};
  else $('#menu-login').onclick=()=>{closeProfileMenu();profileModal()};
};
document.addEventListener('click',e=>{if(!e.target.closest('.profile-wrap'))closeProfileMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProfileMenu()});
function openVideo(id){
  const v=get(id);if(!v)return;
  const vote=current()?(state.votes[state.current]||{})[String(id)]:'';
  const saved=current()&&(state.saved[state.current]||[]).includes(String(id));
  const likes=votesFor('like',id);
  const slops=votesFor('slop',id);
  videoModal(v.title,'<div class="player" id="player"></div>'+(v.seed?'<div class="play-controls"><button class="secondary" id="pause">Ⅱ</button><input id="seek" type="range" min="0" max="100" value="0" aria-label="Позиция"><span id="clock">0:00</span></div>':'')+'<p class="meta"><span class="author">'+esc(v.author)+'</span> · '+fmt(v.views)+' просмотров</p><p>'+esc(v.description)+'</p><div class="action-row"><button class="secondary unique '+(vote==='like'?'selected':'')+'" id="like" aria-pressed="'+(vote==='like')+'">'+uniqueMedal()+' <span>Уникально · '+likes+'</span></button><button class="secondary slop '+(vote==='slop'?'selected':'')+'" id="slop" aria-pressed="'+(vote==='slop')+'">'+slopMedal()+' <span>Слоп · '+slops+'</span></button><button class="secondary '+(saved?'selected':'')+'" id="save">'+icon('bookmark')+' '+(saved?'Сохранено':'Сохранить')+'</button></div>'+(v.seed?'<p class="hint">Демонстрационная анимация AITube</p>':''));
  if(v.seed){
    const canvas=document.createElement('canvas');canvas.width=800;canvas.height=450;$('#player').append(canvas);
    const parts=v.duration.split(':').map(Number),duration=parts[0]*60+parts[1];let t=0,playing=true,last=performance.now();
    paintWorld(canvas,v.seed);
    timer=setInterval(()=>{const now=performance.now();if(playing){t+=(now-last)/1000;if(t>=duration){t=duration;playing=false;$('#pause').textContent='▶'}paintWorld(canvas,v.seed,t);$('#seek').value=t/duration*100;$('#clock').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}last=now},100);
    $('#pause').onclick=()=>{if(t>=duration)t=0;playing=!playing;$('#pause').textContent=playing?'Ⅱ':'▶';last=performance.now()};
    $('#seek').oninput=e=>{t=Number(e.target.value)/100*duration;paintWorld(canvas,v.seed,t)};
  }else{
    const video=document.createElement('video');if(v.url)video.src=v.url;else{objectUrl=URL.createObjectURL(v.blob);video.src=objectUrl}video.controls=true;video.autoplay=true;$('#player').append(video);
  }
  function cast(type){
    if(!requireProfile())return;
    const rect=$(type==='slop'?'#slop':'#like').getBoundingClientRect(),votes=state.votes[state.current] ||= {};
    votes[String(id)]=votes[String(id)]===type?'':type;persist();
    for(const [key,label,selector] of [['like','Уникально','#like'],['slop','Слоп','#slop']]){
      const b=$(selector),selected=votes[String(id)]===key;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected));b.querySelector('span').textContent=label+' · '+votesFor(key,id);
    }
    if(votes[String(id)]===type)celebrate(rect,type==='like'?'unique':'slop');
  }
  $('#like').onclick=()=>cast('like');$('#slop').onclick=()=>cast('slop');
  $('#save').onclick=()=>{if(!requireProfile())return;const arr=state.saved[state.current] ||= [];const i=arr.indexOf(String(id));if(i<0)arr.push(String(id));else arr.splice(i,1);persist();$('#save').classList.toggle('selected',i<0);$('#save').innerHTML=icon('bookmark')+' '+(i<0?'Сохранено':'Сохранить');toast(i<0?'Добавлено в сохранённое':'Удалено из сохранённого')};
}
function database(){
  return new Promise((resolve,reject)=>{
    const req=indexedDB.open('aitube-local',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('videos',{keyPath:'id'});
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
  });
}
async function loadUploads(){
  const db=await database();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('videos','readonly'),req=tx.objectStore('videos').getAll();
    req.onsuccess=()=>resolve(req.result.sort((a,b)=>b.created-a.created));
    req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close();
  });
}
async function saveUpload(v){
  const db=await database();
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('videos','readwrite');tx.objectStore('videos').put(v);
    tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>{db.close();reject(tx.error)};
  });
}
function inspectVideo(file){
  return new Promise((resolve,reject)=>{
    const video=document.createElement('video'),url=URL.createObjectURL(file);
    const finish=()=>{URL.revokeObjectURL(url);video.removeAttribute('src');video.load()};
    const fail=()=>{finish();reject(new Error('Не удалось прочитать видео'))};
    video.onerror=fail;video.preload='auto';
    video.onloadeddata=()=>{
      const duration=video.duration;
      if(!Number.isFinite(duration)||duration<=0){fail();return}
      const canvas=document.createElement('canvas');canvas.width=480;canvas.height=270;
      try{
        const ctx=canvas.getContext('2d');const scale=Math.max(480/video.videoWidth,270/video.videoHeight);
        const w=video.videoWidth*scale,h=video.videoHeight*scale;
        ctx.drawImage(video,(480-w)/2,(270-h)/2,w,h);
        const preview=canvas.toDataURL('image/jpeg',.8);
        finish();resolve({preview,seconds:duration});
      }catch{fail()}
    };
    video.src=url;
  });
}
$('#upload').onclick=()=>{
  if(!requireProfile())return;
  modal('Загрузить видео','<form class="form" id="upload-form"><label>Название<input id="video-title" required maxlength="80"></label><label>Видео<input id="video-file" type="file" accept="video/*" required></label><label>Категория<select id="video-category">'+categories.slice(1).map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Описание<textarea id="video-desc" maxlength="400" rows="3"></textarea></label><p class="hint">'+(shared?'Видео сохранится в общем каталоге этого экземпляра AITube.':'Видео сохранится в браузере на этом устройстве.')+'</p><button class="primary" id="submit-upload">Добавить в каталог</button></form>');
  $('#upload-form').onsubmit=async e=>{
    e.preventDefault();const file=$('#video-file').files[0],title=$('#video-title').value.trim(),cat=$('#video-category').value,description=$('#video-desc').value.trim();
    if(!file||!title)return;
    const button=$('#submit-upload');button.disabled=true;button.textContent='Обработка…';
    try{
      const {preview,seconds}=await inspectVideo(file);
      const total=Math.floor(seconds),duration=String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0');
      const v={id:'u'+Date.now(),title,category:cat,description,author:current().name,owner:state.current,views:0,duration,created:Date.now(),preview,blob:file};
      if(shared){
        const content=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file)});
        const {blob,...meta}=v;
        const response=await fetch('/api/videos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({meta,content,mime:file.type})});
        if(!response.ok)throw new Error('Не удалось загрузить видео');
        uploads.unshift(await response.json());
      }else{await saveUpload(v);uploads.unshift(v)}
      closeDialog();if(watchId){location.href=location.pathname+'?view=mine';return}view='discover';category='Все';query='';$('#search').value='';render();toast('Видео добавлено в каталог');
    }catch(err){button.disabled=false;button.textContent='Добавить в каталог';toast(err.message||'Не удалось сохранить видео')}
  };
};
function feedbackModal(){
  modal('Обратная связь','<form class="form" id="feedback-form"><p class="hint">Помогите оценить интерес к AITube. '+(shared?'Ответ попадёт в результаты этого экземпляра.':'Ответ сохранится на этом устройстве.')+'</p><label>Будете пользоваться AITube?<select id="interest" required><option value="">Выберите ответ</option><option>Да</option><option>Возможно</option><option>Нет</option></select></label><label>Что было бы полезно?<textarea id="feedback-text" maxlength="1000" rows="3"></textarea></label><button class="primary">Отправить отзыв</button><button type="button" class="secondary" id="export">Скачать результаты опроса</button></form>');
  $('#feedback-form').onsubmit=e=>{e.preventDefault();(state.feedback ||= []).push({interest:$('#interest').value,comment:$('#feedback-text').value,date:new Date().toISOString()});persist();closeDialog();toast('Спасибо за отзыв')};
  $('#export').onclick=async()=>{let feedback=state.feedback||[];if(shared){try{await syncQueue;feedback=await (await fetch('/api/feedback')).json()}catch{toast('Не удалось получить общие ответы');return}}const blob=new Blob([JSON.stringify(feedback,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='aitube-feedback.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
}
const mobileNav=document.createElement('div');mobileNav.className='mobile-links';document.querySelector('main').before(mobileNav);
mobileNav.innerHTML=[['home','Главная'],['saved','Сохранённое'],['history','История'],['mine','Мои видео'],['feedback','Отзыв']].map(([id,label])=>'<button class="chip" data-mobile-view="'+id+'">'+label+'</button>').join('');
mobileNav.querySelectorAll('button').forEach(b=>b.onclick=()=>{const id=b.dataset.mobileView;if(id==='feedback'){feedbackModal();return}if(watchId){location.href=location.pathname+'?view='+id;return}view=id;category='Все';query='';$('#search').value='';render();window.scrollTo(0,0)});
async function initialize(){
  render();
  if(location.protocol==='http:'||location.protocol==='https:'){
    try{
      const response=await fetch('/api/community?client='+encodeURIComponent(client));
      if(!response.ok)throw new Error();
      const data=await response.json();shared=true;uploads=data.videos;remoteVotes=data.votes;render();
      setInterval(async()=>{
        try{
          const r=await fetch('/api/community?client='+encodeURIComponent(client));if(!r.ok)return;
          const next=await r.json(),changed=JSON.stringify(uploads.map(v=>v.id))!==JSON.stringify(next.videos.map(v=>v.id));
          uploads=next.videos;remoteVotes=next.votes;if(changed&&!dialog.open)render();
        }catch{}
      },20000);
      return;
    }catch{}
  }
  try{uploads=await loadUploads();render()}catch{toast('Хранилище видео недоступно в этом браузере')}
}
initialize().then(()=>{
  if(!watchId)return;
  if(get(watchId)){recordHistory(watchId);openVideo(watchId)}
  else{const page=$('#watch-page');page.hidden=false;page.innerHTML='<p>Видео не найдено.</p>'}
});
