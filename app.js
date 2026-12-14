(function(){
  document.querySelectorAll('.pips').forEach(function(p){var n=+p.getAttribute('data-n'),h='';for(var i=0;i<5;i++)h+='<i class="'+(i<n?'on':'')+'"></i>';p.innerHTML=h;});
  var root=document.documentElement,T=12000;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var q=new URLSearchParams(location.search);
  function anims(){return document.getAnimations().filter(function(a){return a.animationName});}
  function start(){root.classList.remove('run');void root.offsetWidth;root.classList.add('run');}
  function seek(ms){anims().forEach(function(a){a.pause();a.currentTime=ms;});}
  if(q.has('t')){start();var t=parseFloat(q.get('t'))*1000;requestAnimationFrame(function(){seek(t);});}
  else if(!reduce){start();}
  document.getElementById('replay').addEventListener('click',function(){start();});
  document.getElementById('skip').addEventListener('click',function(){if(!root.classList.contains('run'))start();anims().forEach(function(a){a.currentTime=T;});document.getElementById('deals').scrollIntoView({behavior:'smooth'});});
})();
