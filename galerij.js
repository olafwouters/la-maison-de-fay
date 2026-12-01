(function(){
var g=document.getElementById('galerij');if(!g)return;
fetch('collectie.json?t='+Date.now()).then(function(r){return r.json();}).then(function(d){
var items=(d.items||[]).slice().reverse();
if(!items.length)return;
var h=document.createElement('h3');h.textContent='Nieuw binnen';g.appendChild(h);
items.forEach(function(i){
var f=document.createElement('figure');f.className='item';
var im=document.createElement('img');im.src=i.foto;im.alt=i.titel||'Foto uit de collectie';im.loading='lazy';
var c=document.createElement('figcaption');
var s=document.createElement('strong');s.textContent=i.titel||'';c.appendChild(s);
if(i.tekst){var p=document.createElement('span');p.textContent=i.tekst;c.appendChild(p);}
f.appendChild(im);f.appendChild(c);g.appendChild(f);});
}).catch(function(){});
})();
