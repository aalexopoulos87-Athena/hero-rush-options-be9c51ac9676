(function(){
  document.querySelectorAll('.pips').forEach(function(p){var n=+p.getAttribute('data-n'),h='';for(var i=0;i<5;i++)h+='<i class="'+(i<n?'on':'')+'"></i>';p.innerHTML=h;});
})();
