function mountApuGallery(container, language) {
  const previous = container.querySelector('.apu-gallery');
  const bandStart = Number(previous?.dataset.band || 0);
  const text = apuCopy[language];
  const fr = language === 'fr';
  const strings = fr
    ? {prev:'Photo précédente',next:'Photo suivante',photo:'Photo',photos:'Photos de la fanfare',play:'Lire la vidéo',open:'Ouvrir sur YouTube'}
    : {prev:'Previous photo',next:'Next photo',photo:'Photo',photos:'Brass band photos',play:'Play video',open:'Open on YouTube'};
  const captions = text.captions;
  const media = (src, caption) => '<figure><img src="assets/apu/'+src+'.jpg" alt="" loading="lazy" decoding="async">'+(caption ? '<figcaption>'+caption+'</figcaption>' : '')+'</figure>';
  const block = (heading, body) => '<h2 class="detail-subtitle">'+heading+'</h2><div class="apu-copy">'+body+'</div>';
  const paragraph = body => '<p>'+body+'</p>';
  const list = (items, tag) => '<'+tag+'>'+items.map(item=>'<li>'+item+'</li>').join('')+'</'+tag+'>';
  const cover = '<h1 id="project-title" class="detail-title">'+text.title+'</h1><p class="detail-lead">'+text.subtitle+'</p><p class="apu-meta">'+text.meta+'</p>';
  const video = '<div class="apu-video"><button class="apu-play" type="button" aria-label="'+strings.play+'"><span aria-hidden="true">▶</span> '+strings.play+'</button><a href="https://youtu.be/neT8fX_dD3Q" target="_blank" rel="noopener">'+strings.open+' ↗</a></div>';
  const bandPhotos = [['band-close',captions[5]],['band-wide',captions[6]],['band-march',captions[6]]]
    .map(([src,caption])=>media(src,caption)).join('');
  const band = '<div class="apu-band" role="group" aria-label="'+strings.photos+'"><div class="apu-band-track" tabindex="0" aria-label="'+strings.photos+'">'+bandPhotos+'</div><div class="apu-band-controls"><button type="button" data-step="-1" aria-label="'+strings.prev+'">←</button><div class="apu-band-dots">'+[0,1,2].map(i=>'<button type="button" data-band="'+i+'" aria-pressed="'+(i===bandStart)+'" aria-label="'+strings.photo+' '+(i+1)+'"></button>').join('')+'</div><button type="button" data-step="1" aria-label="'+strings.next+'">→</button></div></div>';
  const slides = [
    ['',cover,'apu-cover'],
    [video,block(text.heads[0],paragraph(text.intro)),'apu-film'],
    [media('workshop',captions[1]),block(text.heads[1],paragraph(text.workshop))],
    [media('sound',captions[8]),block(text.heads[2],paragraph(text.sound))],
    ['',paragraph(text.trackIntro)+list(text.tracks,'ol')+paragraph(text.trackEnd),'apu-continuation'],
    ['<div class="apu-pair">'+media('collage',captions[2])+media('poster',captions[3])+'</div>',block(text.heads[3],paragraph(text.visuals))],
    [media('theatre',captions[4]),block(text.heads[4],paragraph(text.theatre))],
    [band,block(text.heads[5],paragraph(text.routeIntro)+'<h3>'+text.heads[6]+'</h3>'+list(text.stops,'ul')+paragraph(text.band))],
    [media('finale',captions[7]),paragraph(text.close)],
    ['',block(text.heads[7],list(text.credits,'ul')),'apu-typographic apu-credits']
  ];
  container.innerHTML = '<div class="apu-gallery" data-band="'+bandStart+'">'+slides.map(([visual,copy,classes],i)=>
    '<section class="apu-section '+(classes||'')+'">'+
    (i===0 ? '<div class="apu-panel">'+copy+'</div>'+visual : visual+'<div class="apu-panel">'+copy+'</div>')+
    '</section>').join('')+'</div>';

  const root = container.querySelector('.apu-gallery');
  const track = root.querySelector('.apu-band-track');
  const dots = Array.from(root.querySelectorAll('[data-band]'));
  const [back,forward] = root.querySelectorAll('[data-step]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let position = bandStart;
  let settle;

  function update(index) {
    position = index;
    root.dataset.band = index;
    dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===index)));
    back.disabled = index===0;
    forward.disabled = index===dots.length-1;
  }

  function go(index, smooth = true) {
    const next = Math.max(0,Math.min(dots.length-1,index));
    track.scrollTo({left:next*track.clientWidth,behavior:smooth&&!reduceMotion.matches?'smooth':'instant'});
    update(next);
  }

  track.addEventListener('scroll',()=>{
    clearTimeout(settle);
    settle=setTimeout(()=>{
      if(track.clientWidth) update(Math.round(track.scrollLeft/track.clientWidth));
    },130);
  },{passive:true});

  track.addEventListener('keydown',event=>{
    if(event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    go(position+(event.key==='ArrowRight'?1:-1));
  });

  root.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button) return;
    if(button.dataset.step) go(position+Number(button.dataset.step));
    if(button.dataset.band) go(Number(button.dataset.band));
    if(button.classList.contains('apu-play')) {
      const player=document.createElement('iframe');
      player.src='https://www.youtube-nocookie.com/embed/neT8fX_dD3Q?autoplay=1&playsinline=1';
      player.title=text.title;
      player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
      player.allowFullscreen=true;
      button.replaceWith(player);
      player.focus();
    }
  });
  go(bandStart,false);
}
