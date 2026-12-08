(() => {
const toggle=document.querySelector('.menu-toggle'), menu=document.querySelector('.mobile-menu');
function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Öppna meny');menu.hidden=true;document.body.style.overflow='';}
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Stäng meny':'Öppna meny');menu.hidden=!open;document.body.style.overflow=open?'hidden':'';});
menu?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();}});
matchMedia('(min-width:901px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
document.querySelectorAll('.comparison input').forEach(input=>input.addEventListener('input',()=>input.closest('.comparison').style.setProperty('--position',input.value+'%')));
const params=new URLSearchParams(location.search),select=document.querySelector('#service'),place=document.querySelector('#place');if(select&&['fasadtvatt','spindelsanering','bada','annat'].includes(params.get('tjanst')))select.value=params.get('tjanst');if(place&&params.has('ort'))place.value=params.get('ort').slice(0,100);
document.querySelectorAll('.inquiry').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const lines=[...data].map(([k,v])=>k+': '+(k==='Tjänst'?form.querySelector('select').selectedOptions[0].textContent:v));const url='mailto:'+form.dataset.email+'?subject='+encodeURIComponent('Offertförfrågan – '+(data.get('Ort')||'Spindelmännen'))+'&body='+encodeURIComponent(lines.join('\n\n'));const status=form.querySelector('.form-status');status.hidden=false;status.textContent='Öppna ditt mejlprogram, lägg gärna till bilder och tryck på skicka där. Om mejlprogrammet inte öppnas kan du använda länken: ';const a=document.createElement('a');a.href=url;a.textContent='Öppna mejlförfrågan';a.style.textDecoration='underline';status.append(a);location.href=url;}));
const heroFilm=document.querySelector('.hero-video'),playbackButton=document.querySelector('.hero-playback');
if(heroFilm&&playbackButton){
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let wantsPlayback=!reducedMotion.matches, heroVisible=true;
  heroFilm.muted=true;heroFilm.defaultMuted=true;heroFilm.autoplay=wantsPlayback;
  function updatePlaybackLabel(){const paused=heroFilm.paused;playbackButton.querySelector('.playback-label').textContent=paused?'Spela filmen':'Pausa filmen';playbackButton.querySelector('.playback-icon').textContent=paused?'▷':'Ⅱ';playbackButton.setAttribute('aria-label',paused?'Spela bakgrundsfilmen':'Pausa bakgrundsfilmen');}
  function syncHeroPlayback(){if(wantsPlayback&&heroVisible&&!document.hidden){heroFilm.play().catch(updatePlaybackLabel);}else{heroFilm.pause();}updatePlaybackLabel();}
  playbackButton.addEventListener('click',()=>{wantsPlayback=heroFilm.paused;syncHeroPlayback();});
  heroFilm.addEventListener('play',updatePlaybackLabel);heroFilm.addEventListener('pause',updatePlaybackLabel);heroFilm.addEventListener('error',updatePlaybackLabel);
  document.addEventListener('visibilitychange',syncHeroPlayback);
  reducedMotion.addEventListener('change',()=>{wantsPlayback=!reducedMotion.matches;heroFilm.autoplay=wantsPlayback;syncHeroPlayback();});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;syncHeroPlayback();},{threshold:0}).observe(heroFilm.closest('.hero'));
  syncHeroPlayback();
}
const dialog=document.querySelector('.video-dialog'),video=dialog?.querySelector('video');document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>{video.src=button.dataset.video;dialog.showModal();video.play().catch(()=>{});}));dialog?.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog?.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();});
})();
