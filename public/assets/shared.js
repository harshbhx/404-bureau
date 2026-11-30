(function(){
  var t=null;try{t=localStorage.getItem('bureau-theme')}catch(e){}
  if(t)document.documentElement.setAttribute('data-theme',t);
  window.bureauToggle=function(){var d=document.documentElement,c=d.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');var n=c==='dark'?'light':'dark';d.setAttribute('data-theme',n);try{localStorage.setItem('bureau-theme',n)}catch(e){}};
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-theme-toggle]');if(b)window.bureauToggle();
    var r=e.target.closest&&e.target.closest('[data-random]');
    if(r){e.preventDefault();fetch('/designs.json').then(function(x){return x.json()}).then(function(l){var cur=location.pathname.replace(/\/$/,'');var o=l.filter(function(s){return '/d/'+s.slug!==cur});location.href='/d/'+o[Math.floor(Math.random()*o.length)].slug})}
  });
})();
