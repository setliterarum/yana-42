const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const write = (s, html) => $(s).innerHTML = html;
$('#motion').remove();
write('.intro','Автостопом по моим делам.<br>Бортовой дневник, выпуск <strong>42</strong>.');
write('.giant-number','<svg viewBox="0 0 310 210"><defs><path id="digits" d="M92 20 24 126H132 M101 20V184 M163 62Q168 9 222 20Q281 27 245 81L162 180H269"/></defs><use href="#digits" fill="none" stroke="#adc4b7" opacity=".22" stroke-width="2"/><circle r="3" fill="#eaffaf"><animateMotion dur="12s" repeatCount="indefinite"><mpath href="#digits"/></animateMotion></circle></svg>');
write('.whale','<defs><filter id="wash"><feTurbulence type="fractalNoise" baseFrequency=".038 .09" numOctaves="3" result="grain"/><feComposite in="grain" in2="SourceGraphic" operator="in" result="paint"/><feBlend in="SourceGraphic" in2="paint" mode="soft-light"/></filter><linearGradient id="ocean" x2=".3" y2="1"><stop stop-color="#577381"/><stop offset=".62" stop-color="#91b9bd"/><stop offset="1" stop-color="#e0caba"/></linearGradient></defs><g filter="url(#wash)"><path fill="url(#ocean)" d="M52 105 Q48 76 74 75 L212 73 Q290 74 351 118 Q416 156 478 150 Q488 123 539 109 Q536 137 507 159 Q542 168 552 201 Q506 201 478 169 Q423 174 364 203 Q294 240 208 224 L84 198 L68 187 L193 192 L68 177 Q48 173 52 151Z"/><path fill="#638e99" d="M256 196q8 53 73 66l-38-62"/><path d="M86 200q45 14 95 14m-76-9q38 14 77 13m-51-7q30 10 54 11" fill="none" stroke="#67818b" stroke-width="2"/><circle cx="207" cy="170" r="4" fill="#162435"/></g>');
$('.plant svg').style.filter='url(#wash)';
write('#identity h2','СВОЙ ЧЕЛОВЕК<br><small>или «Приветик!»</small>');
const signature=$('.signature');
signature.innerHTML='<img decoding="async" loading="lazy" src="yana.webp" alt="Яна Родина"><div>Моя цифровая подпись<b>«—»</b><small>Длинное тире, кавычки-ёлочки и не более одной скобки в смайлике : )</small></div>';
const studio=document.createElement('div');
$('.terminal').before(studio);studio.className='studio';studio.append($('.terminal'),signature);
write('.terminal .muted','По какому сообщению друзья опознали мошенника?');
const answers=all('[data-answer]');
answers[0].textContent='Приветик! Как дела?';answers[1].textContent='Привет! Есть минутка?';
answers.forEach((b,i)=>b.onclick=()=>$('#identity-result').textContent=i?'Так могла написать я. Попробуйте другое сообщение.':'Точно! Друзьям хватило одного «Приветик!».');
write('#work h2','Дизайн<br>на&nbsp;сверхсветовой');
write('#work .section-heading > p:nth-of-type(2)','Веду несколько проектов сразу. Между ними готовлю обед и ужин, гуляю с&nbsp;собакой и отвечаю на&nbsp;«Мам, мам, мам!»');
write('#work .muted','Моя роскошь — рабочий день, когда в рабочие часы я только работаю.');
write('.work-panel','<h3>Окно до созвона</h3><p>До встречи 30 минут. Успейте подготовить макет и поставить письмо на отложенную отправку.</p><div class="choices"></div><p class="feedback" aria-live="polite"></p><button class="reset">Начать заново ↻</button>');
let minutes,ready,over;
function reset(){minutes=30;ready=false;over=false;write(".work-panel .feedback","На часах 30 минут.");write(".work-panel .choices","");for(const [i,t] of ["Собрать макет · 20 мин","Погулять с Плотвой · 25 мин","Приготовить обед · 30 мин","Запланировать отправку · 5 мин"].entries()){const b=document.createElement("button");b.textContent=t;$(".work-panel .choices").append(b);b.onclick=()=>{if(over)return;if(i===3&&!ready){write(".work-panel .feedback","Сначала нужен готовый макет.");return}minutes-=[20,25,30,5][i];if(i===0)ready=true;b.disabled=true;over=minutes<=0||i===3;write(".work-panel .feedback",minutes<0||minutes===0?"Созвон начался! Попробуйте сначала выделить время на макет.":i===3?"Успели! Макет готов, письмо уйдёт позже. Осталось "+minutes+" минут.":"Осталось "+minutes+" минут.");if(over)all(".work-panel .choices button").forEach(x=>x.disabled=true)}}}
reset();$('.reset').onclick=reset;
$('#books .section-heading .muted').remove();
$('.bookshelf').insertAdjacentHTML('afterbegin','<p class="shelf-label">🎙 Нажмите на книгу</p>');
const blanket=$('.blanket');$('#missions').insertAdjacentHTML('beforebegin','<section id="wool"><div class="section-heading"><p class="eyebrow">05 / Долгосрочный проект</p><h2>Ещё один ряд.</h2><p>Когда начала вязать этот плед для Данилы, ему было три. Теперь ему одиннадцать. Почти готово : )</p></div></section>');$('#wool').append(blanket);
write('.blanket','<div class="fabric"><div></div></div><label for="knit">Потяните за ниточку</label><div class="thread"><span>🧶</span><input id="knit" type="range" min="0" max="100" value="25"></div><p id="knit-result" class="feedback" aria-live="polite">На спицах — ещё один космический зигзаг.</p>');
$('#knit').oninput=e=>{const v=e.target.value;$('.fabric div').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('#knit-result').textContent=v==100?'В симуляторе готово, в реальности скоро будет.':'Ряд за рядом — уже '+v+' %.'};
write('#crew .eyebrow','04 / Наш экипаж');write('#crew h2','Все на борту.');write('#crew .section-heading > p:nth-of-type(2)','Мой муж Алексей, сыновья Данила и Юра. С нами кошка Алиса и двухлетняя овчарка Плотва.<br><br>Плотва скачет как кобыла — имя из «Ведьмака» ей впору. Встречные собачники не всегда узнают отсылку и придумывают свои позывные.');write('.dog-card','<img decoding="async" loading="lazy" src="plotva.webp" alt="Плотва на руках во время зимней прогулки">');write('#dog-result','Как позвать овчарку?');all('[data-name]').forEach(b=>b.onclick=()=>$('#dog-result').textContent=b.dataset.name==='Плотва'?'Плотва! Уши на месте, связь установлена.':b.dataset.name+'? Так на прогулке меня уже называли : )');
write('#missions .eyebrow','06 / Ответ есть. Теперь нужен план.');write('.back','Есть контакт! Вернуться к началу ↑');
all('.mission').forEach((b,i)=>{b.dataset.icon=['⏳','🎙️','👟'][i];b.onclick=()=>{b.classList.toggle('chosen');b.setAttribute('aria-pressed',String(b.classList.contains('chosen')));b.querySelector('.check').textContent=b.classList.contains('chosen')?'✓':'↗';write('#mission-result','Миссий с вашей поддержкой — '+all('.mission.chosen').length)}});
const sections=all('main section');
$('nav').innerHTML='';sections.forEach((s,i)=>{const a=document.createElement('a');a.href='#'+s.id;a.ariaLabel=s.querySelector('h1,h2').innerText;$('nav').append(a);if(i<6)s.insertAdjacentHTML('beforeend','<a class="next" href="#'+sections[i+1].id+'">Следующий экран ↓</a>')});
$('.scroll-hint').remove();
for(let i=0;i<55;i++){const star=document.createElement('i');star.className='spark';star.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(3+Math.random()*9)+'s';$('.space').append(star)}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let x=0,y=0;
function move(){if(reduce.matches)return;document.documentElement.style.setProperty('--px',x+'px');document.documentElement.style.setProperty('--py',y+'px');sections.forEach(s=>s.style.setProperty('--drift',Math.max(-15,Math.min(15,s.getBoundingClientRect().top*.045))+'px'));$('.far').style.backgroundPositionY=-scrollY*.035+'px';$('.near').style.backgroundPositionY=-scrollY*.085+'px'}
onpointermove=e=>{x=(e.clientX/innerWidth-.5)*24;y=(e.clientY/innerHeight-.5)*16;move()};addEventListener('scroll',move,{passive:true});all('[data-depth]').forEach(e=>e.style.setProperty('--depth',e.dataset.depth));const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-40% 0px -40% 0px'});sections.forEach(s=>observer.observe(s));
document.title='Яна Родина — Мини-путеводитель по мини-галактике';
write('.intro','Мини-путеводитель<br>по&nbsp;мини-галактике');
write('footer','<strong>Всего хорошего и спасибо за рыбу</strong>');
const guide=document.createElement('aside');
guide.className='pocket-guide';
guide.innerHTML='<button class="guide-tab" aria-expanded="false" aria-controls="guide-page">Путеводитель ✦</button><article id="guide-page" hidden><small>Дуглас Адамс · «Автостопом по галактике»</small><blockquote>«Без паники!»</blockquote><p></p><button class="guide-close">Закрыть книгу ×</button></article>';
document.body.append(guide);
const notes=['Здесь живёт Яна. Если мимо проплывёт кашалот, вы по адресу.','Для проверки землянки достаточно одного приветствия.','Сигнал «Мам!» проходит даже сквозь закрытую дверь.','Следующая остановка — по ту сторону микрофона.','На позывной «Рыба» иногда оборачивается овчарка.','Время здесь измеряют рядами. Прошло всего восемь лет.','Ответ уже есть. Осталось найти время.'];
function guideNote(){const line=innerHeight*.5;const i=sections.findIndex(s=>{const r=s.getBoundingClientRect();return r.top<=line&&r.bottom>line});guide.querySelector('p').textContent=notes[i<0?6:i]}
function toggleGuide(open){guide.classList.toggle('open',open);guide.querySelector('article').hidden=!open;guide.querySelector('.guide-tab').setAttribute('aria-expanded',String(open));if(open)guideNote();else guide.querySelector('.guide-tab').focus()}
guide.querySelector('.guide-tab').onclick=()=>toggleGuide(!guide.classList.contains('open'));guide.querySelector('.guide-close').onclick=()=>toggleGuide(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&guide.classList.contains('open'))toggleGuide(false)});addEventListener('scroll',()=>{if(guide.classList.contains('open'))guideNote()},{passive:true});
guide.querySelector('article').insertAdjacentHTML('afterbegin','<img class="film-guide" src="guide.webp" alt="Путеводитель из экранизации 2005 года">');

$('.whale').outerHTML='<img fetchpriority="high" class="whale" src="art/whale.webp" alt="" style="--depth:.8" data-depth=".8">';
$('.plant svg').outerHTML='<img src="art/plant.webp" alt="">';
$('.giant-number use').setAttribute('stroke-width','19');
$('.giant-number use').setAttribute('stroke-linejoin','round');
$('.guide-tab').textContent='';
$('.guide-tab').ariaLabel='Открыть путеводитель';
$('.film-guide').remove();
answers[0].textContent='Приветик! Как дела? )))';
answers.forEach((b,i)=>b.onclick=()=>{
  $('#identity-result').textContent=i?'✗ Так могла написать я. Попробуйте другое сообщение.':'✓ Точно! Друзьям хватило одного «Приветик!» — я так никогда не пишу.';
});
write('.work-panel','<h3>Час до созвона</h3><p>Подготовьте два макета и запланируйте отправку. Выберите дела, которые поместятся в час.</p><div class="timeline"></div><small>0 мин · · · · · · · · · · · · · · · · · · · · · · · · 60 мин</small><div class="choices"></div><p class="feedback" aria-live="polite"></p><button class="reset">Начать заново ↻</button>');
const tasks=[['Первый макет',20],['Второй макет',25],['Отложенная отправка',15],['Погулять с собакой',25],['Приготовить обед',30]];
function startHour(){
  let spent=0;
  const done=new Set();
  write('.timeline','');write('.work-panel .choices','');write('.work-panel .feedback','Свободно 60 минут.');
  for(const [index,[name,duration]] of tasks.entries()){
    const button=document.createElement('button');
    button.textContent=name+' · '+duration+' мин';
    $('.work-panel .choices').append(button);
    button.onclick=()=>{
      if(spent+duration>60 || (index===2&&!(done.has(0)&&done.has(1)))){
        $('.work-panel .feedback').textContent=spent+duration>60?'✗ Это дело уже не помещается. Попробуйте другой план.':'✗ Сначала подготовьте оба макета.';
        return;
      }
      spent+=duration;done.add(index);button.disabled=true;
      const block=document.createElement('span');block.style.width=duration/60*100+'%';block.textContent=duration+'′';block.title=name;$('.timeline').append(block);
      $('.work-panel .feedback').textContent=index===2?'✓ Успели! Оба макета готовы, отправка запланирована.':'Осталось '+(60-spent)+' минут.';
    };
  }
}
startHour();$('.reset').onclick=startHour;
const shelf=$('.bookshelf');
const volumes=all('.book').map(b=>({title:b.querySelector('strong').innerText.replace(/\s+/g,' '),detail:b.dataset.book}));
shelf.innerHTML='<p>Нажмите на книгу</p><div class="hover-shelf"><div class="volumes"></div><img decoding="async" loading="lazy" src="art/shelf.webp" alt=""></div><p id="book-result" class="feedback" aria-live="polite"></p>';
volumes.forEach(({title,detail},i)=>{
 const b=document.createElement('button');b.className='volume';b.ariaLabel=title;b.setAttribute('aria-expanded','false');
 b.style.setProperty('--spine','url(art/spine'+(i+1)+'.webp)');b.style.setProperty('--spread','url(art/open'+(i+1)+'.webp)');
 b.innerHTML='<span>'+title+'</span><b>'+(i===3?'Озвучить':'Переозвучить')+'</b>';
 $('.volumes').append(b);
 b.onclick=()=>{const open=!b.classList.contains('spread');all('.volume').forEach(v=>{v.classList.toggle('spread',open&&v===b);v.setAttribute('aria-expanded',String(open&&v===b))});$('#book-result').textContent=open?detail:''};
});
write('.dog-card',['art/child1.webp','plotva.webp','art/child2.webp','art/alisa.webp'].map((src,i)=>'<figure style="--i:'+i+'"><img decoding="async" loading="lazy" src="'+src+'" alt="'+['Семейный портрет','Плотва на зимней прогулке','Семейный портрет','Кошка Алиса'][i]+'"></figure>').join(''));
write('.thread span','<img decoding="async" loading="lazy" src="art/yarn.webp" alt="">');
all('.mission').forEach((b,i)=>b.style.setProperty('--sticker','url(art/'+['clock','mic','shoes'][i]+'.webp)'));
$('.back').before($('footer'));write('footer','<strong>Всего хорошего и спасибо за рыбу.</strong>');write('.back','Вернуться к началу ↑');
all('.next').forEach(a=>a.remove());
const onward=document.createElement('a');onward.className='onward';onward.textContent='Следующий экран ↓';$('header').append(onward);
function currentPage(){const idx=sections.findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight*.45);const i=Math.max(0,idx);onward.hidden=i===0||i===6;onward.href='#'+sections[Math.min(6,i+1)].id;guide.dataset.side=i%2?'left':'right';guide.style.bottom=[8,18,10,14,9,16,10][i]+'vh'}
addEventListener('scroll',currentPage,{passive:true});currentPage();
write('h1','Яна<br>Родина <span class="slashes">//</span>');
all('h2').forEach(h=>h.innerHTML=h.innerHTML.replace(/\.$/,''));
write('#missions h2','Мне <strong class="odometer">42</strong><br>Год важный');
const outlines=['M130 12H76L8 85 1 124H73L68 151H106L112 124H132L139 91H119L129 44 91 76 87 93H50Z','M169 12H246L266 34 258 72 191 119H264L237 151H139L147 105 220 54 222 45H148Z'];
write('.giant-number','<svg viewBox="-8 0 288 165">'+outlines.map((d,i)=>'<path id="edge'+i+'" d="'+d+'" fill="#aec4bb" fill-opacity=".15" stroke="#cfddcc" stroke-opacity=".22"/>').join('')+'<circle r="2" fill="#ffffcd"><animateMotion dur="12s" repeatCount="indefinite" path="'+outlines.join(' ')+'"/></circle></svg>');
$('.plant').removeAttribute('data-depth');$('.plant img').className='flower-art';
answers.forEach((b,i)=>b.onclick=()=>{
 answers.forEach(a=>a.removeAttribute('data-picked'));
 b.dataset.picked=i?'miss':'hit';
 $('#identity-result').textContent=i?'Так могла написать я. Попробуйте другое сообщение.':'Точно! Друзьям хватило одного «Приветик!» — я так никогда не пишу.';
});
$('.name-buttons').insertAdjacentHTML('beforebegin','<p class="dog-question">Как позвать собаку?</p>');
write('#dog-result','');
write('.work-panel > p','Перетащите дела на часовую шкалу. Соберите хотя бы один макет и запланируйте отправку. Нажмите на добавленный блок, чтобы убрать его.');
$('.work-panel').insertAdjacentHTML('afterbegin','<img class="game-clock" src="art/clock.webp" alt="">');
tasks[2][1]=5;tasks.push(['Ответить на письмо',10],['Поставить чайник',5]);
function newSchedule(){
 const scheduled=new Set();let total=0;
 const track=$('.timeline'), menu=$('.work-panel .choices'), status=$('.work-panel .feedback');
 track.replaceChildren();menu.replaceChildren();status.textContent='Свободно 60 минут.';
 tasks.forEach(([label,cost],index)=>{
  const tile=document.createElement('button');tile.textContent=label+' · '+cost+' мин';menu.append(tile);
  function place(){
   if(scheduled.has(index))return;
   if(total+cost>60){status.textContent='Это дело уже не помещается в час.';return}
   if(index===2&&!scheduled.has(0)&&!scheduled.has(1)){status.textContent='Сначала подготовьте макет для отправки.';return}
   scheduled.add(index);total+=cost;tile.disabled=true;
   const part=document.createElement('button');part.type="button";part.setAttribute("aria-label","Убрать: "+label);part.onclick=()=>{scheduled.delete(index);total-=cost;part.remove();tile.disabled=false;if(index<2&&!scheduled.has(0)&&!scheduled.has(1)&&scheduled.has(2)){track.querySelectorAll("button")[Array.from(scheduled).indexOf(2)].click()}status.textContent="Свободно "+(60-total)+" минут."};part.style.width=cost/60*100+'%';part.textContent=cost+'′';part.title='Убрать: '+label;track.append(part);
   status.textContent=(scheduled.has(2)?'Макет готов, отправка запланирована. ':'')+'Свободно '+(60-total)+' минут.';
  }
  tile.onclick=e=>{if(e.detail===0)place()};
  tile.onpointerdown=e=>{
   if(e.button!==0)return;
   e.preventDefault();
   const ghost=document.createElement('div');ghost.className='drag-label';ghost.textContent=tile.textContent;document.body.append(ghost);
   function follow(p){ghost.style.left=p.clientX+'px';ghost.style.top=p.clientY+'px';track.classList.toggle('aim',track.contains(document.elementFromPoint(p.clientX,p.clientY)))}
   function end(p){const hit=track.contains(document.elementFromPoint(p.clientX,p.clientY));ghost.remove();track.classList.remove('aim');window.removeEventListener('pointermove',follow);window.removeEventListener('pointerup',end);window.removeEventListener('pointercancel',end);if(hit&&p.type==='pointerup')place()}
   follow(e);window.addEventListener('pointermove',follow);window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
  };
 });
}
newSchedule();$('.reset').onclick=newSchedule;
const arrivals=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting||reduce.matches)return;
 const flower=target.matches('.flower-art'),whale=target.matches('.whale');target.animate([{opacity:0,transform:flower?'translate(60px,45px) rotate(15deg)':whale?'translate(-85px,-22px)':'translate(25px,20px)'},{opacity:1,transform:'translate(0,0)'}],{duration:flower?1150:whale?800:570,delay:flower?260:0,fill:'backwards',easing:'ease-out'});
}),{threshold:.18});
all('.whale,.flower-art,.terminal,.signature,.game-clock,.hover-shelf,.dog-card figure,.thread img,.fabric,.mission-icon').forEach(el=>arrivals.observe(el));
const count=$('.odometer');
new IntersectionObserver((entries,observer)=>{if(!entries[0].isIntersecting)return;observer.disconnect();if(reduce.matches)return;const start=performance.now();function roll(t){const f=Math.min(1,(t-start)/900);count.textContent=String(Math.floor(42*(1-(1-f)**2))).padStart(2,'0');if(f<1)requestAnimationFrame(roll)}requestAnimationFrame(roll)}).observe(count);


$('.odometer').after('.');
$('.signature').style.aspectRatio='90 / 50';
const viewer=document.createElement('dialog');
viewer.className='portrait-viewer';
viewer.innerHTML='<button autofocus aria-label="Закрыть фотографию">×</button><img alt="">';
document.body.append(viewer);
viewer.onclick=()=>viewer.close();
all('.dog-card figure').forEach(frame=>{
 const picture=frame.querySelector('img');
 const trigger=document.createElement('button');
 trigger.className='photo-open';
 trigger.ariaLabel='Увеличить фотографию — '+picture.alt;
 frame.append(trigger);
 trigger.onclick=()=>{const large=viewer.querySelector('img');large.src=picture.src;large.alt=picture.alt;viewer.showModal()};
});
document.body.append(onward);
function glueWords(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 function glue(node){
  if(node.parentElement?.closest('style,script,svg'))return;
  const value=node.data.replace(/(?<![А-Яа-яЁёA-Za-z0-9])([А-Яа-яЁё]{1,2}) +(?=\S)/gu,'$1\u00a0');
  if(value!==node.data)node.data=value;
 }
 if(root.nodeType===Node.TEXT_NODE)glue(root);
 else while(walker.nextNode())glue(walker.currentNode);
}
glueWords(document.body);
new MutationObserver(records=>records.forEach(record=>{
 if(record.type==='characterData')glueWords(record.target);
 else record.addedNodes.forEach(glueWords);
})).observe(document.body,{subtree:true,childList:true,characterData:true});

