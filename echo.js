const echoCopy = {
 en: {
  meta: 'DOCUMENTARY · OFFICIAL SELECTION · 2026',
  title: 'Echo (回响)',
  summary: 'A documentary by Wumeng Xu, selected for Film for Mother 2026. Festival guest for the filmmaking workshop and filmmaker conversations.',
  alt: 'Poster for Echo, showing the director’s mother beneath a canopy of trees',
  film: 'About the film',
  filmText: 'In January 2025, I filmed a journey with my mother. It was her first time abroad and our first long trip together.</p><p class="detail-copy">As we walked, waited and talked, I began to see our relationship differently. My mother had long organised her life around caring for her family, often putting her own needs aside. Years of travelling and living on my own had led me to question the roles she had learned to take for granted.</p><p class="detail-copy">Filming showed me how ideas about women, motherhood and family are passed on through ordinary words and gestures, and how they can change. In the film, those ideas surface in small moments between us, creating a friction that echoes across two generations.',
  still: 'Wumeng Xu and her mother in a still from Echo',
  secondStill: 'A smiling woman trying on a cap among patterned clothes',
  selection: 'Official selection',
  selectionText: 'In February 2026, Echo was selected for Film for Mother (母亲影展), the independent film festival organised by Caochangdi Workstation.',
  workshop: 'Mothers’ Filmmaking Workshop',
  workshopText: 'Wumeng took part as a guest in the festival’s Mothers’ Filmmaking Workshop (妈妈拍片工作坊), a documentary programme in which mothers make their own films with support from family members.',
  conversation: 'Filmmaker conversations',
  conversationText: 'Wumeng also joined the festival’s conversations with filmmakers as a guest.',
  festival: 'Film for Mother on Instagram',
  back: 'All projects'
 },
 fr: {
  meta: 'DOCUMENTAIRE · SÉLECTION OFFICIELLE · 2026',
  title: 'Echo (回响)',
  summary: 'Un documentaire de Wumeng Xu, sélectionné à Film for Mother 2026. Invitée à l’atelier de réalisation et aux rencontres avec les cinéastes.',
  alt: 'Affiche d’Echo, montrant la mère de la réalisatrice sous les arbres',
  film: 'À propos du film',
  filmText: 'En janvier 2025, j’ai filmé un voyage avec ma mère. C’était son premier séjour à l’étranger et notre premier long voyage ensemble.</p><p class="detail-copy">Au fil des marches, des attentes et des conversations, j’ai commencé à voir notre relation autrement. Ma mère avait longtemps organisé sa vie autour de sa famille, en faisant souvent passer ses propres besoins au second plan. Mes années de voyage et de vie en solitaire m’avaient amenée à interroger les rôles qu’elle avait appris à considérer comme allant de soi.</p><p class="detail-copy">En filmant, j’ai vu comment les idées sur les femmes, la maternité et la famille se transmettent par les mots et les gestes du quotidien, et comment elles peuvent évoluer. Dans le film, ces idées affleurent dans les petits moments que nous partageons et font entendre les tensions qui résonnent entre deux générations.',
  still: 'Wumeng Xu et sa mère dans un photogramme d’Echo',
  secondStill: 'Une femme souriante essaie une casquette au milieu de vêtements à motifs',
  selection: 'Sélection officielle',
  selectionText: 'En février 2026, Echo a été sélectionné à Film for Mother (母亲影展), le festival de cinéma indépendant organisé par Caochangdi Workstation.',
  workshop: 'Atelier de réalisation pour les mères',
  workshopText: 'Wumeng a participé en tant qu’invitée à l’atelier de réalisation pour les mères (妈妈拍片工作坊). Dans ce programme documentaire, des mères réalisent leurs propres films avec l’aide de leurs proches.',
  conversation: 'Rencontres avec les cinéastes',
  conversationText: 'Wumeng a également participé en tant qu’invitée aux rencontres du festival avec les cinéastes.',
  festival: 'Film for Mother sur Instagram',
  back: 'Tous les projets'
 }
};

function renderEchoPage(language) {
 const copy = echoCopy[language];
 const sections = ['film', 'selection', 'workshop', 'conversation'];
 return '<p class="eyebrow">'+copy.meta+'</p><h1 id="project-title" class="detail-title">'+copy.title+'</h1>'+
  '<figure class="mother-hero" style="max-width:560px"><a href="assets/echo-poster.jpg" target="_blank" rel="noopener"><img src="assets/echo-poster.jpg" width="1152" height="1544" alt="'+copy.alt+'"></a></figure>'+
  sections.map(key=>'<section><h2 class="detail-subtitle">'+copy[key]+'</h2><p class="detail-copy">'+copy[key+'Text']+'</p>'+
    (key==='film'?'<figure class="mother-hero"><img src="assets/echo-film-still.jpg" alt="'+copy.still+'" loading="lazy"></figure><figure class="mother-hero"><img src="assets/echo-film-still-cap.jpg" alt="'+copy.secondStill+'" loading="lazy"></figure>':'')+'</section>').join('')+
  '<p class="detail-copy"><a href="https://www.instagram.com/filmformother/" target="_blank" rel="noopener">'+copy.festival+' ↗</a></p>'+
  '<div class="detail-nav"><a href="#work">← '+copy.back+'</a></div>';
}
