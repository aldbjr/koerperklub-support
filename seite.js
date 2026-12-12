(() => {
  'use strict';
  const get = selector => document.querySelector(selector);
  const clip = get('#clip'), listen = get('#listen'), mascot = get('.mascot');
  const viewer = get('#viewer'), caption = get('#caption'), shot = get('#shot');
  const video = get('video'), hint = get('#hint');
  const room = {
    bones: ['Bau das Skelett', 'Wo gehört der Schädel hin? Zieh ihn an seinen Platz und finde heraus, was er schützt.'],
    organs: ['Wo sitzt was?', 'Gehirn, Lunge und Magen warten auf ihren Platz. Was passiert eigentlich mit einem Bissen Apfel?'],
    senses: ['Meine Sinne', 'Finde den Platz für Auge, Nase und Ohr. Welcher Sinn hilft dir, wenn es knistert?'],
    motion: ['Muskel-Detektive', 'Beuge deinen Arm und fühle mit der anderen Hand, was am Oberarm passiert.']
  };
  function showVoice(active) {
    listen.setAttribute('aria-pressed',String(active));
    listen.querySelector('span').textContent=active?'Klopfi stoppen':'Klopfi anhören';
    mascot.classList.toggle('speaking',active);
  }
  clip.addEventListener('play',()=>showVoice(true));
  clip.addEventListener('pause',()=>showVoice(false));
  clip.addEventListener('ended',()=>showVoice(false));
  listen.addEventListener('click',()=>{
    if(!clip.paused){clip.pause();return;}
    clip.currentTime=0;
    clip.play().catch(()=>{showVoice(false);listen.querySelector('span').textContent='Erneut anhören';});
  });
  document.querySelectorAll('a[data-room],a[data-video]').forEach(a=>a.addEventListener('click', e=>{
    if(!viewer.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();clip.pause();
    const id=a.dataset.room;
    video.hidden=!!id;shot.hidden=!id;
    if(id){
      caption.textContent=a.textContent.trim();
      shot.alt=room[id][0]+' im Spiel Körperklub';
      shot.src=a.href;
      hint.textContent=room[id][1];
    }else{
      caption.textContent='Ein Blick ins Spielhaus';
      hint.textContent='Klopfi zeigt dir vier Aufgaben aus der neuen Version von Körperklub.';
    }
    viewer.showModal();
    if(!id){video.currentTime=0;video.play().catch(()=>{});}
  }));
  get('.close').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{
    if(e.target!==viewer)return;
    const r=viewer.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();
  });
  viewer.addEventListener('close',()=>video.pause());
  document.addEventListener('visibilitychange',()=>{if(document.hidden){clip.pause();video.pause();}});
})();