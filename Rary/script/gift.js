(function(){
  var heart=document.getElementById('heart'),lines=document.getElementById('lines'),sfx=document.getElementById('sfx');
  function rnd(a,b){return a+Math.random()*(b-a);}
  // étoiles de fond
  for(var q=0;q<150;q++){var st=document.createElement('i');st.className='star';
    var z=Math.random()<.12?3:Math.random()<.5?2:1;
    st.style.cssText='left:'+rnd(0,100)+'%;top:'+rnd(0,100)+'%;width:'+z+'px;height:'+z+'px;animation-delay:'+rnd(0,2)+'s;'+(Math.random()<.2?'background:var(--cyan)':'');
    document.body.insertBefore(st,document.body.firstChild.nextSibling);}

  // positions dans le coeur
  var P=[],tries=0,i,j;
  function inside(x,y){var a=x*x+y*y-1;return a*a*a-x*x*y*y*y<=0;}
  while(P.length<84&&tries<6000){tries++;
    var x=rnd(-1.25,1.25),y=rnd(-1.2,1.3);if(!inside(x,y))continue;
    var ok=true;for(i=0;i<P.length;i++){var dx=P[i].x-x,dy=(P[i].y-y)*1.9;if(dx*dx+dy*dy<.06){ok=false;break;}}

    if(ok)P.push({x:x,y:y});}

  P.forEach(function(p){
    p.X=50+p.x*30;p.Y=52-p.y*29;
    p.d=Math.sqrt(p.x*p.x+p.y*p.y)*.9+Math.random()*.2;
    var d=Math.min(1,Math.sqrt(p.x*p.x+p.y*p.y)/1.2),k=Math.random();
    var cls='w '+(k<.12?'cap':k<.5?'out':'lit'),s=rnd(2.5,3.8)*(1.15-d*.45);
    if(k<.12)s*=.78;
    var el=document.createElement('div');el.className=cls;el.textContent='I love you';
    el.style.left=p.X+'%';el.style.top=p.Y+'%';
    el.style.setProperty('--s',s.toFixed(2));el.style.setProperty('--r',rnd(-16,16).toFixed(1)+'deg');
    el.style.setProperty('--d',p.d.toFixed(2)+'s');heart.appendChild(el);});

  // lignes de constellation : chaque mot relié à ses 2 voisins
  var seen={};

  P.forEach(function(a,ia){
    var n=P.map(function(b,ib){return{ib:ib,d:Math.pow(a.X-b.X,2)+Math.pow((a.Y-b.Y)*1.2,2)};})
      .filter(function(o){return o.ib!==ia;}).sort(function(u,v){return u.d-v.d;}).slice(0,2);
    n.forEach(function(o){var key=Math.min(ia,o.ib)+'-'+Math.max(ia,o.ib);if(seen[key])return;seen[key]=1;
      var b=P[o.ib],l=document.createElementNS('http://www.w3.org/2000/svg','line');
      l.setAttribute('x1',a.X);l.setAttribute('y1',a.Y);l.setAttribute('x2',b.X);l.setAttribute('y2',b.Y);
      if(Math.random()<.35)l.setAttribute('class','m');
      l.style.setProperty('--d',(Math.max(a.d,b.d)+.3).toFixed(2)+'s');lines.appendChild(l);});});
  var T=['I','LOVE','YOU','RARY!'],t=0;
  document.getElementById('stage').addEventListener('click',function(){
    sfx.classList.remove('go');void sfx.offsetWidth;sfx.textContent=T[t++%T.length];sfx.classList.add('go');});
})();