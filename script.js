(function(){
var kleuren=[['#f7a8c4','#ffe27a'],['#ffffff','#f7b267'],['#c9e4f7','#ffe27a'],['#fbd1a2','#e8789f'],['#e6d3f5','#ffe27a']];
function bloem(k){var p='';for(var i=0;i<5;i++)p+='<ellipse cx="50" cy="26" rx="15" ry="22" fill="'+k[0]+'" stroke="#e08aa8" stroke-width="1.5" transform="rotate('+i*72+' 50 50)"/>';return '<svg viewBox="0 0 100 100">'+p+'<circle cx="50" cy="50" r="9" fill="'+k[1]+'"/></svg>';}
var c=document.getElementById('bloemen');
var n=window.innerWidth<700?14:26;
for(var i=0;i<n;i++){var d=document.createElement('div');d.className='bloem';
d.style.left=Math.random()*100+'%';
d.style.setProperty('--s',(18+Math.random()*26)+'px');
d.style.setProperty('--d',(14+Math.random()*16)+'s');
d.style.setProperty('--r',(8+Math.random()*10)+'s');
d.style.setProperty('--l',(-Math.random()*25)+'s');
d.innerHTML=bloem(kleuren[i%kleuren.length]);c.appendChild(d);}
var b=document.querySelector('.menu-knop'),nav=document.getElementById('nav');
b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o);});
nav.addEventListener('click',function(){nav.classList.remove('open');b.setAttribute('aria-expanded','false');});
document.getElementById('jaar').textContent=new Date().getFullYear();
var links=[].slice.call(nav.querySelectorAll('a'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('actief',a.getAttribute('href')==='#'+e.target.id);});}});},{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('main section').forEach(function(s){io.observe(s);});}
})();
