// Harsh Game Adda — voice lines (welcome / middle / bottom / lose)
// iPhone Safari fix:
//  - Audio autoplay bina tap ke kisi browser me nahi chalta (iOS rule).
//  - iOS Safari pointerdown par audio unlock NAHI karta; touchend/click chahiye.
//  - Har line ka apna Audio element pehle se ready rakha hai (src badalne par
//    iOS play reject kar deta tha), aur pehle tap par sab unlock ho jate hain
//    taaki scroll wali lines (jo tap ke bina trigger hoti hain) bhi baj sakein.
//  - "welcomed" flag sirf tab set hota hai jab welcome asal me baj jaye;
//    fail ho to banner/listener bane rehte hain aur agla tap phir try karta hai.
(function(){
  var KEY='hga-voice-off';
  var off=false; try{off=localStorage.getItem(KEY)==='1'}catch(e){}
  var NAMES=['welcome','middle','bottom','lose'];
  var els={}, played={}, unlocked=false, queue=[], playing=false;

  NAMES.forEach(function(n){
    var a=new Audio('voice/'+n+'.mp3');
    a.preload='auto'; a.setAttribute('playsinline','');
    els[n]=a;
    a.addEventListener('ended',function(){playing=false;next();});
  });

  function next(){
    if(playing||off||!queue.length)return;
    var name=queue.shift();
    playing=true;
    var p=els[name].play();
    if(p&&p.then){
      p.then(function(){
        played[name]=true;
        if(name==='welcome'){
          try{sessionStorage.setItem('hga-welcomed-v2','1')}catch(e){}
          hideBanner();
        }
      }).catch(function(){
        // iOS ne roka — line wapas queue me, agle tap par phir chalegi
        playing=false; played[name]=false;
        if(queue.indexOf(name)<0)queue.unshift(name);
        if(name==='welcome')showBanner();
      });
    }
  }
  function play(name){
    if(off||played[name])return;
    if(queue.indexOf(name)<0)queue.push(name);
    next();
  }

  // Pehle tap (touchend/click) par saare elements unlock karo.
  // Welcome bajao; baaki ko muted play+pause karke iOS se permission le lo.
  function unlock(){
    if(unlocked)return;
    unlocked=true;
    NAMES.forEach(function(n){
      if(n==='welcome')return;
      var a=els[n]; a.muted=true;
      var p=a.play();
      var done=function(){try{a.pause();a.currentTime=0;}catch(e){} a.muted=false;};
      if(p&&p.then)p.then(done).catch(done); else done();
    });
    var welcomed=false;
    try{welcomed=sessionStorage.getItem('hga-welcomed-v2')==='1'}catch(e){}
    if(!welcomed&&!off)play('welcome');
    else next(); // scroll se pehle se queue hui line ab bajegi
  }
  ['touchend','click'].forEach(function(ev){
    document.addEventListener(ev,function(){unlock();next();},{capture:true,passive:true});
  });

  window.addaLose=function(){play('lose')};
  window.addEventListener('message',function(e){
    var d=e.data||{};
    if(d.type==='game-over'||d.type==='lose'||d==='game-over')play('lose');
  });

  // Bada tap banner — user ko saaf pata chale ki awaaz ke liye tap karna hai
  var banner=document.createElement('button');
  banner.id='addaVoiceBanner';
  banner.textContent='★ TAP KARO — AAWAZ CHALEGI ★';
  banner.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:64px;z-index:9999;background:#b3201a;color:#f3e5c3;border:3px solid #1a1a1a;box-shadow:5px 5px 0 #1a1a1a;font-family:inherit;font-weight:800;font-size:16px;letter-spacing:1px;padding:12px 18px;cursor:pointer;white-space:nowrap';
  function showBanner(){if(!off&&banner.parentNode!==document.body)document.body.appendChild(banner);}
  function hideBanner(){if(banner.parentNode)banner.parentNode.removeChild(banner);}
  banner.onclick=function(){unlock(); if(!played.welcome)play('welcome');};
  var alreadyWelcomed=false;
  try{alreadyWelcomed=sessionStorage.getItem('hga-welcomed-v2')==='1'}catch(e){}
  if(!alreadyWelcomed)showBanner();

  // Toggle button (vintage poster style)
  var btn=document.createElement('button');
  btn.id='addaVoiceBtn';
  btn.setAttribute('aria-label','Voice on/off');
  btn.style.cssText='position:fixed;left:12px;bottom:12px;z-index:9999;background:#f3e5c3;color:#1a1a1a;border:3px solid #1a1a1a;box-shadow:4px 4px 0 #b3201a;font-family:inherit;font-weight:700;font-size:14px;padding:8px 12px;cursor:pointer';
  function label(){btn.textContent=off?'★ आवाज़: बंद':'★ आवाज़: चालू'}
  label();
  btn.onclick=function(ev){
    ev.stopPropagation();
    off=!off; try{localStorage.setItem(KEY,off?'1':'0')}catch(e){}
    label();
    if(off){queue=[];NAMES.forEach(function(n){try{els[n].pause()}catch(e){}});playing=false;hideBanner();}
    else{unlocked=false;unlock();if(!played.welcome)play('welcome');}
  };
  document.body.appendChild(btn);

  // Middle + bottom scroll lines
  var ticking=false;
  window.addEventListener('scroll',function(){
    if(ticking)return; ticking=true;
    requestAnimationFrame(function(){
      ticking=false;
      var h=document.documentElement;
      var max=h.scrollHeight-h.clientHeight;
      if(max<800)return;
      var p=(window.scrollY||h.scrollTop)/max;
      if(p>0.45&&p<0.9)play('middle');
      if(p>0.93)play('bottom');
    });
  },{passive:true});
})();
