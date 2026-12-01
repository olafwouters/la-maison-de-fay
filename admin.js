(function(){
var OWNER='olafwouters',REPO='la-maison-de-fay',API='https://api.github.com/repos/'+OWNER+'/'+REPO+'/contents/';
var $=function(i){return document.getElementById(i);};
var st=$('status');
function say(t,err){st.textContent=t;st.className=err?'fout':'';}
function tok(){return localStorage.getItem('fay_token')||'';}
function gh(path,opts){
opts=opts||{};
opts.headers={Authorization:'Bearer '+tok(),Accept:'application/vnd.github+json','Content-Type':'application/json'};
return fetch(API+path,opts).then(function(r){
if(!r.ok){throw new Error(r.status===401?'De toegangscode is ongeldig of verlopen.':r.status===403||r.status===404?'Geen toegang. Controleer de toegangscode.':'Er ging iets mis (fout '+r.status+').');}
return r.json();});}
function enc(s){return btoa(unescape(encodeURIComponent(s)));}
function dec(s){return decodeURIComponent(escape(atob(s.replace(/\n/g,''))));}
function laad(){return gh('collectie.json?ref=main&t='+Date.now()).then(function(f){var d=JSON.parse(dec(f.content));return {items:d.items||[],sha:f.sha};});}
function bewaarJson(items,sha,msg){return gh('collectie.json',{method:'PUT',body:JSON.stringify({message:msg,branch:'main',sha:sha,content:enc(JSON.stringify({items:items},null,1)+'\n')})});}
function verklein(file){return new Promise(function(ok,nee){
var img=new Image(),u=URL.createObjectURL(file);
img.onload=function(){var m=1200,s=Math.min(1,m/Math.max(img.width,img.height));
var c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
ok(c.toDataURL('image/jpeg',0.85).split(',')[1]);};
img.onerror=function(){nee(new Error('Deze foto kan niet gelezen worden.'));};img.src=u;});}
function toon(){
if(!tok()){$('lijst').innerHTML='';say('Vul eerst de toegangscode in bij Instellingen.',true);document.querySelector('details').open=true;return;}
laad().then(function(d){
var ul=$('lijst');ul.innerHTML='';
if(!d.items.length){var e=document.createElement('li');e.textContent='Nog geen foto\'s.';ul.appendChild(e);}
d.items.slice().reverse().forEach(function(i){
var li=document.createElement('li'),im=document.createElement('img'),sp=document.createElement('span'),b=document.createElement('button');
im.src=i.foto;im.alt='';sp.textContent=i.titel;b.type='button';b.textContent='Verwijderen';
b.onclick=function(){verwijder(i);};
li.appendChild(im);li.appendChild(sp);li.appendChild(b);ul.appendChild(li);});
}).catch(function(e){say(e.message,true);});}
function verwijder(i){
if(!confirm('"'+i.titel+'" verwijderen?'))return;
say('Bezig met verwijderen...');
laad().then(function(d){
var rest=d.items.filter(function(x){return x.foto!==i.foto;});
return bewaarJson(rest,d.sha,'Foto verwijderd: '+i.titel);
}).then(function(){return gh(i.foto+'?ref=main').then(function(f){return gh(i.foto,{method:'DELETE',body:JSON.stringify({message:'Bestand verwijderd',branch:'main',sha:f.sha})});}).catch(function(){});})
.then(function(){say('Verwijderd. Over ongeveer 1 minuut is het weg van de website.');toon();})
.catch(function(e){say(e.message,true);});}
$('foto').addEventListener('change',function(){var f=this.files[0],v=$('voorbeeld');if(f){v.src=URL.createObjectURL(f);v.style.display='block';}else v.style.display='none';});
$('bewaar').addEventListener('click',function(){localStorage.setItem('fay_token',$('token').value.trim());$('token').value='';say('Code opgeslagen.');toon();});
$('formulier').addEventListener('submit',function(ev){
ev.preventDefault();
if(!tok()){say('Vul eerst de toegangscode in bij Instellingen.',true);return;}
var f=$('foto').files[0],titel=$('titel').value.trim(),tekst=$('tekst').value.trim(),knop=$('plaats');
if(!f||!titel)return;
knop.disabled=true;say('Bezig met plaatsen...');
var pad='images/'+Date.now()+'.jpg';
verklein(f).then(function(b64){return gh(pad,{method:'PUT',body:JSON.stringify({message:'Foto toegevoegd: '+titel,branch:'main',content:b64})});})
.then(function(){return laad();})
.then(function(d){d.items.push({foto:pad,titel:titel,tekst:tekst,datum:new Date().toISOString().slice(0,10)});return bewaarJson(d.items,d.sha,'Collectie bijgewerkt: '+titel);})
.then(function(){say('Geplaatst! Over ongeveer 1 minuut staat de foto op de website.');$('formulier').reset();$('voorbeeld').style.display='none';toon();})
.catch(function(e){say(e.message,true);})
.then(function(){knop.disabled=false;});});
toon();
})();
