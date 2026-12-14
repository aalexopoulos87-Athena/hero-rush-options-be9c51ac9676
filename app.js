(function(){
  // Sprites: left half of each figure, mirrored. Letters map to the palette below.
  var P={
    armor:{K:'#2a1006',T:'#16808a',t:'#0d555d',G:'#e2bd63',g:'#a8802a',Y:'#bff7ff',W:'#f6e2a6'},
    shield:{K:'#0a1030',N:'#2a4fb0',n:'#1a3278',W:'#f1efe6',O:'#e2bd63',S:'#e8b48a',B:'#7a4b2a'},
    swift:{K:'#120a1a',D:'#241733',d:'#3a2552',O:'#ee7b2a',o:'#b34f12',W:'#ffffff',Y:'#ffd35a'}
  };
  var M={
    armor:[
'......KKKK','.....KTTTT','....KTTTTT','....KTGGGG','....KTGYYG','....KTGGGG','....KTTGGG','.....KTTGG','......KKTT','..KKKKKTTT',
'.KGGGGGTTT','KGGTTTGTTT','KGTTTTKTTG','KGTTKTKTGY','KGTTKTKTGY','KTTTKTKTTG','KGTTKTTTtT','KGGTKTTtTT','.KGGKTGGGG','.KKKKTTTTT',
'....KGTTTT','....KTTTTK','....KTtTTK','....KTTTTK','....KTtTTK','...KGGGGGK','...KGGGGGK','...KKKKKKK'],
    shield:[
'......KKKK','.....KNNNN','....KNNNNN','....KNNOOO','...OKNSSSS','...OKSSKSS','....KSSSSS','....KSSSSS','.....KSSSS','......KKSS',
'..KKKKKNNN','.KNNNNNNNN','KNNnKNNNNW','KNNnKNNNWW','KNNnKNNWWW','KNNnKNNNWW','KNNnKNNNNW','KSSnKOOOOO','KSSSKnNNNN','.KKKKKNNNN',
'....KNNNNN','....KNNNNN','....KnNNNK','....KNNNNK','....KnNNNK','...KBBBBBK','...KBBBBBK','...KKKKKKK'],
    swift:[
'.....KKKKK','....KDDDDD','...KDDDDDD','...KDOOOOD','...KDOWWWO','...KDOOWWO','...KDDOOOO','....KDDDDD','.....KDDDD','......KKDD',
'..KKKKKDDD','.KDDDDDDDD','KDOODKDDDD','KDOODKDDYY','KDOODKDYYY','KDDDDKDDYY','KDOOdKDDDD','KDOODKDOOO','KDDDDKDDDD','.KKKKKDDDD',
'....KDDDDD','....KDDDDD','....KDdDDK','....KDDDDK','....KDdDDK','...KOOOOOK','...KOOOOOK','...KKKKKKK']
  };
  function build(name){
    var rows=M[name],pal=P[name],W=20,H=rows.length,runs='';
    rows.forEach(function(h,y){
      if(h.length!==10){console.warn('bad row',name,y,h.length)}
      var full=h+h.split('').reverse().join('');
      var x=0;
      while(x<W){
        var c=full[x];
        if(c==='.'||!pal[c]){x++;continue}
        var s=x;while(x<W&&full[x]===c)x++;
        runs+='<rect x="'+s+'" y="'+y+'" width="'+(x-s)+'" height="1" fill="'+pal[c]+'"/>';
      }
    });
    return '<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sample hero art">'+runs+'</svg>';
  }
  document.querySelectorAll('[data-sprite]').forEach(function(el){el.innerHTML=build(el.getAttribute('data-sprite'))});
  // Original round shield, drawn as SVG
  document.getElementById('shield').innerHTML='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges"><circle cx="50" cy="50" r="48" fill="#0a1030"/><circle cx="50" cy="50" r="44" fill="#2a4fb0"/><circle cx="50" cy="50" r="33" fill="#f1efe6"/><circle cx="50" cy="50" r="24" fill="#e2bd63"/><circle cx="50" cy="50" r="14" fill="#0a1030"/><rect x="46" y="22" width="8" height="56" fill="#f1efe6"/><rect x="22" y="46" width="56" height="8" fill="#f1efe6"/></svg>';
  // Pips
  document.querySelectorAll('.pips').forEach(function(p){
    var n=+p.getAttribute('data-n'),h='';
    for(var i=0;i<5;i++)h+='<i class="'+(i<n?'on':'')+'"></i>';
    p.innerHTML=h;
  });
  var stages=document.querySelectorAll('.stage');
  function sparks(st){
    for(var i=0;i<16;i++){
      var s=document.createElement('span');s.className='spark';
      var a=Math.random()*Math.PI*2,d=70+Math.random()*110;
      s.style.setProperty('--dx',Math.cos(a)*d+'px');
      s.style.setProperty('--dy',(Math.sin(a)*d-60)+'px');
      s.style.animationDelay=(.25+Math.random()*.2)+'s';
      s.style.opacity='0';s.style.animationFillMode='both';
      st.appendChild(s);setTimeout(function(x){return function(){x.remove()}}(s),1800);
    }
  }
  function open(st,quiet){
    if(st.classList.contains('open'))return;
    st.classList.add('open');
    st.parentNode.classList.add('isopen');
    st.setAttribute('aria-label',st.getAttribute('aria-label').replace('Open pack','Opened pack'));
    if(!quiet)sparks(st);
  }
  var canHover=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  stages.forEach(function(st){
    st.addEventListener('click',function(){
      open(st);
      var pnl=st.parentNode.querySelector('.panel');
      if(!canHover){setTimeout(function(){pnl.scrollIntoView({behavior:'smooth',block:'center'})},1800)}
    });
    st.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(st)}});
    if(canHover){var t;st.addEventListener('mouseenter',function(){t=setTimeout(function(){open(st)},180)});st.addEventListener('mouseleave',function(){clearTimeout(t)})}
  });
  document.getElementById('reset').addEventListener('click',function(){
    stages.forEach(function(st){st.classList.remove('open');st.parentNode.classList.remove('isopen');st.setAttribute('aria-label',st.getAttribute('aria-label').replace('Opened pack','Open pack'))});
  });
  // Review helper: ?open=1,2,3 opens those packs instantly
  var q=new URLSearchParams(location.search).get('open');
  if(q){document.body.classList.add('noanim');q.split(',').forEach(function(i){var st=document.querySelector('.stage[data-i="'+i+'"]');if(st)open(st,true)})}
})();
