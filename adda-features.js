(function(){
function ls(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var clean={'Action':'Action','Shooter':'Action','Adventure':'Adventure','Explore':'Adventure','Survival':'Adventure','Arcade':'Arcade','Arcade Battle':'Arcade','Arcade / Orders':'Arcade','Mini Challenges':'Arcade','Reaction':'Arcade','Reflex':'Arcade','Timing / Traffic':'Arcade','Platformer':'Arcade','Racing':'Racing','Runner':'Racing','Puzzle':'Puzzle','Puzzle Brain':'Puzzle','Puzzle Platformer':'Puzzle','Brain':'Puzzle','Funny Puzzle':'Puzzle','Memory':'Puzzle','Memory Rhythm':'Puzzle','Merge Puzzle':'Puzzle','Physics Puzzle':'Puzzle','History Puzzle':'Puzzle','Horror Puzzle':'Puzzle','Sports':'Sports','Music':'Music','Rhythm':'Music','Rhythm Art':'Music','Formation / Rhythm':'Music','Listening':'Music','Music Memory':'Music','Comedy':'Comedy','Comedy Cards':'Comedy','Comedy Timing':'Comedy','Party':'Party','Kids':'Kids','Creative':'Creative','Design Studio':'Creative','Fashion Studio':'Creative','Paint Studio':'Creative','Art / Chisel':'Creative','Creator / Battle':'Creative','Build & Play':'Builder','Builder':'Builder','Building':'Builder','City Builder':'Builder','Physics Builder':'Builder','Inventor / Test':'Builder','Management':'Tycoon','Tycoon':'Tycoon','Casino':'Tycoon','Science Lab':'Science','Nature':'Science','Physics':'Science','Mystery':'Mystery','Story':'Story','Strategy':'Strategy','Defense':'Strategy','Skill':'Arcade','Pitch':'Music','Other':'Other','Science':'Science','Builder':'Builder','Creative':'Creative','Kids':'Kids','Comedy':'Comedy','Party':'Party','Story':'Story','Strategy':'Strategy','Tycoon':'Tycoon','Sports':'Sports','Music':'Music','Mystery':'Mystery','Racing':'Racing','Puzzle':'Puzzle','Arcade':'Arcade','Adventure':'Adventure','Action':'Action'};
if(window.GAMES){GAMES.forEach(function(g,i){g._origCat=g._origCat||g.cat;g.cat=clean[g.cat]||'Other';g._idx=i;g._s=(g.name+' '+g.cat+' '+g._origCat+' '+g.desc+' '+(g.tier=='premium'?'premium heavy 3d':'light halka')).toLowerCase()})}
var plays=ls('hga_plays',{}),ratings=ls('hga_ratings',{}),coins=ls('hga_coins',0),streak=ls('hga_streak',0),lastDay=ls('hga_lastday',''),lang=ls('hga_lang','hi'),sortMode='newest';
function istDay(offset){var d=new Date(Date.now()+(offset||0)*864e5);return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(d)}var today=istDay(0);
var bar=document.createElement('section');bar.className='hga-bar';bar.id='hgaBar';
bar.innerHTML='<div class="hga-stats"><span class="hga-stat">★ <b id="hgaCoins"></b> Coins</span><span class="hga-stat"><b id="hgaStreak"></b> din streak</span><span class="hga-stat">★ <b id="hgaTotalPlays"></b> baar khela</span></div>'
+'<button id="hgaDaily"></button><button id="hgaLang"></button><button id="hgaInstall" style="display:none">App Install Karo</button>'
+'<label>Sort: <select id="hgaSort"><option value="newest">Newest</option><option value="popular">Popular (tumhare plays)</option><option value="az">A–Z</option><option value="rating">★ Rating</option></select></label>'
+'<div class="hga-board" id="hgaBoard"></div>';
var tools=document.querySelector('.tools');if(tools)tools.parentNode.insertBefore(bar,tools.nextSibling);
function totalPlays(){return Object.values(plays).reduce(function(a,b){return a+b},0)}
function refresh(){
 document.getElementById('hgaCoins').textContent=coins;
 document.getElementById('hgaStreak').textContent=streak;
 document.getElementById('hgaTotalPlays').textContent=totalPlays();
 document.getElementById('hgaDaily').textContent=(lastDay===today)?(lang==='en'?'★ Daily reward claimed':'★ Aaj ka inaam mil gaya'):(lang==='en'?'★ Claim daily 50 coins':'★ Roz ke 50 coins lo');
 document.getElementById('hgaLang').textContent=lang==='en'?'हिंदी':'English';
 var top=Object.keys(plays).sort(function(a,b){return plays[b]-plays[a]}).slice(0,5);
 var ach=[];if(totalPlays()>=1)ach.push('★ Pehla game');if(totalPlays()>=10)ach.push('★ 10 games');if(streak>=3)ach.push('3 din streak');if(coins>=200)ach.push('★ 200 coins');
 document.getElementById('hgaBoard').innerHTML='<b>'+(lang==='en'?'★ Your Leaderboard (this phone)':'★ Tumhara Leaderboard (is phone par)')+'</b><br>'
 +(top.length?top.map(function(s,i){var g=window.bySlug&&bySlug[s];return (i+1)+'. '+(g?g.name:s)+' — '+plays[s]+' baar'}).join('<br>'):(lang==='en'?'Play a game to start!':'Ek game khelo, leaderboard shuru!'))
 +(ach.length?'<br><b>Achievements:</b> '+ach.join(' · '):'');
 applyLang();
}
function applyLang(){
 var en=lang==='en';
 document.querySelectorAll('[data-hi]').forEach(function(el){el.textContent=en?el.dataset.en:el.dataset.hi});
 document.querySelectorAll('[data-hi-ph]').forEach(function(el){el.placeholder=en?el.dataset.enPh:el.dataset.hiPh});
 var rh=document.querySelector('#recentWrap h2');if(rh)rh.textContent=en?'★ RECENTLY PLAYED':'★ HAAL HI MEIN KHELE';
 document.documentElement.lang=en?'en':'hi';
}
document.getElementById('hgaDaily').onclick=function(){
 if(lastDay===today)return;
 var y=istDay(-1);
 streak=(lastDay===y)?streak+1:1;lastDay=today;coins+=50;
 save('hga_coins',coins);save('hga_streak',streak);save('hga_lastday',lastDay);refresh();
 alert(lang==='en'?'★ +50 coins! Streak: '+streak:'★ +50 coins mil gaye! Streak: '+streak+' din');
};
document.getElementById('hgaLang').onclick=function(){lang=lang==='en'?'hi':'en';save('hga_lang',lang);refresh();if(window.render){shown=12;render()}};
document.getElementById('hgaSort').onchange=function(e){sortMode=e.target.value;if(window.render){shown=12;render()}};
// clean category chips rebuild
if(window.GAMES&&window.setCat){
 var catsList=['All','★ Premium Heavy','★ Light','♥ Favourite'];var seen={};GAMES.forEach(function(g){if(!seen[g.cat]){seen[g.cat]=1;catsList.push(g.cat)}});
 document.getElementById('chips').innerHTML=catsList.map(function(c){return '<button class="chip'+(c===cat?' on':'')+'" data-cat="'+c+'">'+c+'</button>'}).join('');
 document.querySelectorAll('#chips .chip').forEach(function(b){b.onclick=function(){setCat(b,b.dataset.cat)}});
}
// sorting override
var origCompute=window.computeList;
window.computeList=function(){origCompute();
 var cmp;
 if(sortMode==='popular')cmp=function(a,b){return (plays[b.slug]||0)-(plays[a.slug]||0)};
 else if(sortMode==='az')cmp=function(a,b){return a.name.localeCompare(b.name)};
 else if(sortMode==='rating')cmp=function(a,b){return (ratings[b.slug]||0)-(ratings[a.slug]||0)};
 else cmp=function(a,b){return (b.newGame?1:0)-(a.newGame?1:0)||a._idx-b._idx};
 list.sort(cmp);
 listP=list.filter(function(g){return g.tier=='premium'});listL=list.filter(function(g){return g.tier=='light'});
 if(sortMode==='newest')listP.sort(function(a,b){return a._heavyIdx-b._heavyIdx});else{listP.sort(cmp);listL.sort(cmp)}
};
// play links -> wrapper + play count/rating meta on cards
function decorate(root){
 (root||document).querySelectorAll('a.play').forEach(function(a){
  if(a.dataset.hga)return;a.dataset.hga=1;
  var m=a.getAttribute('href').match(/games\/(.+)\.html/);if(!m)return;var slug=m[1];
  a.href='play.html?game='+encodeURIComponent(slug);
  var meta=document.createElement('div');meta.className='playmeta';
  meta.textContent='★ '+(plays[slug]||0)+(lang==='en'?' plays':' baar khela')+(ratings[slug]?' · '+'★'.repeat(ratings[slug]):'');
  a.parentNode.insertBefore(meta,a);
 });
 document.querySelectorAll('.hero a.btn').forEach(function(a){var m=(a.getAttribute('href')||'').match(/games\/(.+)\.html/);if(m)a.href='play.html?game='+m[1]});
}
var _mo=new MutationObserver(function(){decorate(document)});_mo.observe(document.getElementById('grid'),{childList:true});var _gp=document.getElementById('gridPremium');if(_gp)_mo.observe(_gp,{childList:true});var _rw=document.getElementById('recentWrap');if(_rw)_mo.observe(_rw,{childList:true,subtree:true});
decorate(document);
if(window.render)render();decorate(document);refresh();
window.randomGame=function(){var g=GAMES[Math.floor(Math.random()*GAMES.length)];location.href='play.html?game='+g.slug};
// PWA install
var deferred=null;
addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;document.getElementById('hgaInstall').style.display=''});
document.getElementById('hgaInstall').onclick=function(){if(deferred){deferred.prompt();deferred=null;this.style.display='none'}};
})();
