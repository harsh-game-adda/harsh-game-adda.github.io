// Harsh Game Adda — voice lines (welcome / middle / bottom / lose)
// Browser rule: audio bina tap ke nahi bajta, isliye welcome pehle tap par bajta hai.
(function(){
  var KEY='hga-voice-off';
  var off=false; try{off=localStorage.getItem(KEY)==='1'}catch(e){}
  var played={};
  var audio=new Audio(); audio.preload='auto';
  function play(name){
    if(off||played[name])return;
    played[name]=true;
    audio.src='voice/'+name+'.mp3';
    audio.play().catch(function(){played[name]=false});
  }
  window.addaLose=function(){play('lose')};
  window.addEventListener('message',function(e){
    var d=e.data||{};
    if(d.type==='game-over'||d.type==='lose'||d==='game-over')play('lose');
  });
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
    if(off){audio.pause()}else{played.welcome=false;play('welcome')}
  };
  document.body.appendChild(btn);
  // Welcome: pehla tap/click (ek baar per session)
  var welcomed=false;
  try{welcomed=sessionStorage.getItem('hga-welcomed')==='1'}catch(e){}
  if(!welcomed){
    var first=function(){
      document.removeEventListener('pointerdown',first,true);
      try{sessionStorage.setItem('hga-welcomed','1')}catch(e){}
      play('welcome');
    };
    document.addEventListener('pointerdown',first,true);
  }
  // Middle + bottom scroll lines (sirf homepage par lambi page hoti hai)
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
