// 作品画像を works フォルダに置き、image に相対パスを設定してください。
const works = [
 {title:"Level-X",image:"works/20260328.png",color:"#ffe04b",concept:"「Level One」の楽曲の世界観をイメージして制作しました。画像生成を行っています。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"Let's O.N.STAGE!! -ノーロック・ノーライフ-",image:"works/20261114.png",color:"#9bd7ef",concept:"ロックがテーマなので派手さを意識しました。ロック系イベントも参考にしています。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"Let's O.N.STAGE!! -THE SECOND-",image:"works/20260530.png",color:"#9bd7ef",concept:"眩輝舞歌ちゃん（水色髪）が飛び出してくるような躍動感を意識しました。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"Let's O.N.STAGE!! Special Stage -皇城FESTIVAL-",image:"works/20251206.png",color:"#9bd7ef",concept:"セッちゃんに被らないように文字などのレイアウトに意識を向けました。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"福山オタク倶楽部 vol.1",image:"works/20230909.png",color:"#e5c7b5",concept:"シンプルさを意識しました。左に情報が偏ってしまったのが反省点です。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"福山オタク倶楽部 vol.2",image:"works/20231021.png",color:"#e5c7b5",concept:"シンプルさを意識しつつ、情報も見やすくしました。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"福山オタク倶楽部 vol.3",image:"works/20240224.png",color:"#e5c7b5",concept:"目線の流れを意識しました。どうしてもキャラに被ってしまうのが反省点です。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"福山オタク倶楽部 Ani-Verse-ry",image:"works/20251018.png",color:"#e5c7b5",concept:"キャラが中央なので文字情報の配置を意識しました。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"福山オタク倶楽部 GEEKS",image:"works/20250215.png",color:"#e5c7b5",concept:"とにかくシンプルさを意識しました。この方向性で良かったと思っています。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"人類みなオンゲキ",image:"works/20230722.png",color:"#e5c7b5",concept:"三角形をどうデザインに落とし込むか意識しました。実際の筐体のデザインも参考にしながら制作しています。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"人類いなゴマガキ！？",image:"works/20260418.png",color:"#e5c7b5",concept:"「！？」をどう活かすか考えました。DJやりたいです。やらせてください。",role:"ロゴデザイン"},
 {title:"Air Groove IN YAMAGUCHI",image:"works/20250419.png",color:"#e5c7b5",concept:"春の山口の一枚をイメージしました。背景は生成しております。",role:"フライヤーデザイン"},
 {title:"beat 2 BEAT",image:"works/20240323.png",color:"#e5c7b5",concept:"jubeatとREFLEC BEAT、2機種の世界観をイメージしました。何度もリテイクを重ねて出来た自信作です。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"楽しむ奴らに福キタル",image:"works/20270213.png",color:"#e5c7b5",concept:"文字情報が多いのでどのように入れるのか非常に苦労しました。",role:"フライヤーデザイン"},
 {title:"楽しむ奴らに福キタル",image:"works/20250329.png",color:"#e5c7b5",concept:"イラストをどのように際立たせるか、レイアウトに苦労しました。",role:"フライヤーデザイン"},
 {title:"we all love HIGH-SPEED",image:"works/20240518.png",color:"#e5c7b5",concept:"色使いと極小キャプションにこだわりました。サイバー感を出す為に写真はこだわりました。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"Invitation",image:"works/Invitation.png",color:"#e5c7b5",concept:"音ゲークラブイベント「Invitation」のロゴデザインです。初代CHUNITHMを意識しています。",role:"ロゴデザイン"},
 {title:"DJアニメくん",image:"works/dj_anime_kun_color.png",color:"#e5c7b5",concept:"クラブイベント「DJアニメくん」のロゴデザインです。あの番組を意識しています。",role:"ロゴデザイン"},
 {title:"脳天直ゲキ",image:"works/20230811.png",color:"#e5c7b5",concept:"音ゲークラブイベント「脳天直ゲキ」のロゴとフライヤーです。かっこよさを意識しました。クライアントさんの要望以外の余計なことはしないと学びました。",role:"ロゴデザイン、フライヤーデザイン"},
 {title:"BUSHIROSHIMA",image:"works/bushi_color_logo.png",color:"#e5c7b5",concept:"クラブイベント「BUSHIROSHIMA」のロゴです。色はバンドリを意識しています。",role:"ロゴデザイン"},
];
// 実際のURL・メールアドレスを設定してください。
const contacts = [{name:"X / Twitter",url:"https://x.com/u1ro_kun"},{name:"Instagram",url:"https://www.instagram.com/u1ro_kun/"},{name:"E-mail",url:""}];
const track=document.querySelector("#track"), viewport=document.querySelector(".viewport"), dialog=document.querySelector("#detail"), toggle=document.querySelector("#toggle");
let paused=false, activeButton=null;
let offset=0, target=0, cycle=0, step=0, manualUntil=0, last=0;
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
paused=reduced.matches;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
shuffle(works);
function artwork(w){const el=document.createElement(w.image?"img":"div");if(w.image){el.src=w.image;el.alt=w.title}else{el.className="sample";el.style.background=w.color;el.textContent=w.title+" / SAMPLE"}return el}
function openWork(w,b){activeButton=b;document.querySelector("#art").replaceChildren(artwork(w));document.querySelector("#workTitle").textContent=w.title;document.querySelector("#concept").textContent=w.concept;document.querySelector("#role").textContent=w.role;dialog.showModal();updatePause()}
function updatePause(){viewport.classList.toggle("paused",paused||dialog.open);toggle.textContent=paused?"▶ PLAY":"Ⅱ PAUSE";toggle.setAttribute("aria-pressed",String(paused))}
function render(){track.replaceChildren();const group=document.createElement("div");group.className="group";track.append(group);const add=()=>works.forEach(w=>{const b=document.createElement("button");b.className="work";b.setAttribute("aria-label",w.title+" の詳細");b.append(artwork(w));b.onclick=()=>openWork(w,b);group.append(b)});add();while(group.getBoundingClientRect().width<viewport.clientWidth+32)add();const clone=group.cloneNode(true);clone.setAttribute("aria-hidden","true");clone.querySelectorAll("button").forEach((b,i)=>{b.tabIndex=-1;b.onclick=()=>openWork(works[i%works.length],b)});track.append(clone);cycle=group.getBoundingClientRect().width;step=group.firstElementChild.getBoundingClientRect().width+16;offset=target=0;paint()}
function paint(){if(cycle)track.style.transform=`translateX(-${((offset%cycle)+cycle)%cycle}px)`}
function move(dir){if(!cycle)return;manualUntil=performance.now()+3000;target+=dir*step;if(reduced.matches){offset=target;paint()}}
document.querySelector("#prevWork").onclick=()=>move(-1);
document.querySelector("#nextWork").onclick=()=>move(1);
function frame(now){const dt=Math.min(now-(last||now),50);last=now;if(cycle&&!dialog.open){if(Math.abs(target-offset)>.5){offset+=(target-offset)*Math.min(1,dt/90)}else{offset=target;if(now>=manualUntil&&!paused&&!viewport.matches(":focus-within")){offset+=45*dt/1000;target=offset}}if(Math.abs(offset)>cycle*10){const shift=Math.trunc(offset/cycle)*cycle;offset-=shift;target-=shift}paint()}requestAnimationFrame(frame)}
render();updatePause();requestAnimationFrame(frame);let width=viewport.clientWidth;new ResizeObserver(()=>{if(width!==viewport.clientWidth){width=viewport.clientWidth;render()}}).observe(viewport);
toggle.onclick=()=>{paused=!paused;updatePause()};document.querySelector("#close").onclick=()=>dialog.close();dialog.addEventListener("close",()=>{updatePause();activeButton?.focus({preventScroll:true})});dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
contacts.forEach(c=>{const el=document.createElement(c.url?"a":"span");el.textContent=c.name+(c.url?" ↗":"（準備中）");if(c.url){el.href=c.url;if(!c.url.startsWith("mailto:")){el.target="_blank";el.rel="noopener noreferrer"}}document.querySelector("#links").append(el)});


// 出演予定：日付は YYYY-MM-DD（日本時間）。下の例をコピーして登録してください。
const djEvents = [
  {title:"岡山スイッチ", date:"2027-01-23", role:"Guest DJ", image:"events/20270123.jpeg", url:"https://twipla.jp/events/743297"},
  {title:"coming soon", date:"2027-0X-XX", role:"Guest DJ", image:"", url:""},
];
(() => {
 const v=document.querySelector('#eventViewport'), t=document.querySelector('#eventTrack');
 const d=document.querySelector('#eventDetail'), play=document.querySelector('#eventToggle');
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 const items=djEvents.filter(e=>e.date>=today()).sort((a,b)=>a.date.localeCompare(b.date));
 if(!items.length)return;
 document.querySelector('#scheduleEmpty').hidden=true;
 document.querySelector('#scheduleControls').hidden=false;
 let stopped=reduced.matches, cycle=0, stepSize=0, pos=0, lastTime=0, hold=0, opener=null, touching=false;
 function open(e,b){
  opener=b; const img=document.createElement('img');img.src=e.image;img.alt=e.title;
  document.querySelector('#eventArt').replaceChildren(img);
  document.querySelector('#eventTitle').textContent=e.title;
  document.querySelector('#eventDate').textContent=e.date.replaceAll('-','/');
  document.querySelector('#eventRole').textContent=e.role;
  const a=document.querySelector('#eventUrl');a.removeAttribute('href');a.textContent='未登録';
  try{const u=new URL(e.url);if(['https:','http:'].includes(u.protocol)){a.href=u.href;a.textContent=u.href}}catch{}
  d.showModal();
 }
 function group(copy=false){const g=document.createElement('div');g.className='event-group';if(copy)g.setAttribute('aria-hidden','true');
  const add=()=>items.forEach(e=>{const b=document.createElement('button');b.className='event-card';if(copy)b.tabIndex=-1;const img=document.createElement('img');img.src=e.image;img.alt=e.title;const label=document.createElement('span');label.textContent=e.title+' / '+e.date.replaceAll('-','/');b.append(img,label);b.onclick=()=>open(e,b);g.append(b)});
  t.append(g);add();while(g.offsetWidth<v.clientWidth+32)add();return g;
 }
 function render(){t.replaceChildren();const g=group();group(true);cycle=g.offsetWidth;stepSize=g.firstElementChild.offsetWidth+16;pos=0;v.scrollLeft=0;}
 function sync(){play.textContent=stopped?'▶ PLAY':'Ⅱ PAUSE';play.setAttribute('aria-pressed',String(stopped));}
 function move(dir){hold=performance.now()+3000;pos=((v.scrollLeft+dir*stepSize)%cycle+cycle)%cycle;v.scrollLeft=pos;}
 play.onclick=()=>{stopped=!stopped;sync()};document.querySelector('#eventPrev').onclick=()=>move(-1);document.querySelector('#eventNext').onclick=()=>move(1);
 v.addEventListener('pointerdown',()=>{touching=true;hold=performance.now()+3000});window.addEventListener('pointerup',()=>{touching=false;hold=performance.now()+3000});window.addEventListener('pointercancel',()=>{touching=false;hold=performance.now()+3000});
 v.addEventListener('wheel',()=>{hold=performance.now()+3000},{passive:true});
 document.querySelector('#eventClose').onclick=()=>d.close();d.addEventListener('close',()=>opener?.focus({preventScroll:true}));
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
 function tick(now){const dt=Math.min(now-(lastTime||now),50);lastTime=now;if(cycle){if(!stopped&&!touching&&!d.open&&!dialog.open&&!v.matches(':focus-within')&&now>=hold){if(Math.abs(v.scrollLeft-pos)>2)pos=v.scrollLeft;pos=(pos+35*dt/1000)%cycle;v.scrollLeft=pos;}else pos=v.scrollLeft;}requestAnimationFrame(tick)}
 render();sync();let w=v.clientWidth;new ResizeObserver(()=>{if(w!==v.clientWidth&&v.clientWidth>0){w=v.clientWidth;render()}}).observe(v);requestAnimationFrame(tick);
})();
