// Clapboard General page in German and Brazilian Portuguese.
// English is written in the page itself, so the page and its Google Play button work even if this file never loads.
(function () {
  var T = {
    de: {
      code: 'de',
      title: 'Clapboard General: Krankenhaus-Simulation | VGD Studios',
      desc: 'Leite das Krankenhaus. Überlebe den Stromausfall. Eine witzige 3D-Krankenhaus-Simulation in Afrika. Kostenlos bei Google Play.',
      back: '← Alle Spiele &amp; Apps',
      out: 'Jetzt erhältlich',
      kind: 'Krankenhausspiel',
      tag: 'Leite das Krankenhaus. Überlebe den Stromausfall.',
      sub: 'Eine witzige 3D-Krankenhaus-Simulation in Afrika: Die Patienten sind dramatisch, der Generator ist launisch und die Schlange hat zu allem eine Meinung.',
      get: 'Jetzt bei',
      note: 'Kostenlos · Auf Deutsch spielbar · iOS folgt',
      'do': 'Das machst du',
      h1: 'Baue jeden Raum selbst',
      p1: 'Behandlungszimmer, Stationen, eine Apotheke und vieles mehr, ganz so, wie du willst.',
      h2: 'Stelle ein ganzes Team ein',
      p2: 'Ärzte, Pflegekräfte, Hilfskräfte, Reinigungskräfte und Seelsorger. Sorge dafür, dass alle ausgeruht und zufrieden sind.',
      h3: 'Heile 45 verrückte Krankheiten',
      p3: 'Village Gossip, Owambe Feet, Jollof Coma, Generator Head und viele mehr.',
      h4: 'Sorge für Strom',
      p4: 'Mit Generatoren, Wechselrichtern und Solar kommst du durch jeden Stromausfall.',
      h5: 'Vertreibe die Geister',
      p5: 'Manche Patienten gehen nie. Deine Priester und Seelsorger kümmern sich darum.',
      h6: '12 Krankenhäuser, je 3 Sterne',
      p6: 'Von der Lagunenstadt bis zur Uniklinik in der Hauptstadt.',
      fair: 'Fair spielen',
      free: 'Kostenlos herunterladen.',
      l1: '→ Keine Zwangswerbung. Du siehst Werbung nur, wenn du dafür Geld im Spiel bekommen willst.',
      l2: '→ Offline spielbar. Auf Wunsch speicherst du in der Cloud, mit Google Play Games oder über „Mit Apple anmelden“. Oder du spielst als Gast.',
      l3: '→ Alles lässt sich mit Kauris freischalten, die du beim Spielen verdienst.',
      q: 'Fragen',
      q1: 'Wann erscheint das Spiel?',
      a1: 'Es ist jetzt bei Google Play erhältlich. iOS folgt später.',
      q2: 'Brauche ich Internet?',
      a2: 'Nein. Du brauchst es nur, um dich anzumelden, deinen Spielstand zu sichern oder freiwillig Werbung anzusehen.',
      q3: 'Wie nehme ich mein Spiel auf ein neues Handy mit?',
      a3: 'Melde dich auf beiden Handys mit Google Play Games oder Apple an, dann kommt dein Krankenhaus mit.',
      s1: 'Hilfe (auf Englisch) →',
      s2: 'Datenschutz (auf Englisch) →',
      s3: 'Nutzungsbedingungen (auf Englisch) →',
      s4: 'Deine Daten löschen (auf Englisch) →',
      snd: ['Tippen für Ton', 'Ton an', 'Ton einschalten', 'Ton ausschalten']
    },
    pt: {
      code: 'pt-BR',
      title: 'Clapboard General: jogo de gestão de hospital | VGD Studios',
      desc: 'Comande o hospital. Sobreviva ao apagão. Um jogo 3D divertido de gestão de hospital na África. Grátis no Google Play.',
      back: '← Jogos e apps',
      out: 'Já disponível',
      kind: 'Gestão de hospital',
      tag: 'Comande o hospital. Sobreviva ao apagão.',
      sub: 'Um jogo 3D divertido de gestão de hospital na África, em que os pacientes são dramáticos, o gerador é temperamental e a fila tem opinião sobre tudo.',
      get: 'Disponível no',
      note: 'Grátis · Jogue em português · iOS depois',
      'do': 'O que você vai fazer',
      h1: 'Construa cada sala à mão',
      p1: 'Consultórios, salas de injeção, alas, uma farmácia e muito mais, do seu jeito.',
      h2: 'Contrate uma equipe completa',
      p2: 'Médicos, enfermeiros, auxiliares, faxineiros e capelães. Mantenha todos descansados e felizes.',
      h3: 'Cure 45 doenças malucas',
      p3: 'Village Gossip, Owambe Feet, Jollof Coma, Generator Head e muitas outras.',
      h4: 'Mantenha as luzes acesas',
      p4: 'Use geradores, inversores e energia solar para enfrentar as faltas de energia.',
      h5: 'Expulse os espíritos',
      p5: 'Alguns pacientes nunca vão embora. Seus padres e capelães cuidam disso.',
      h6: '12 hospitais, 3 estrelas em cada',
      p6: 'De uma cidade na lagoa ao hospital universitário da capital.',
      fair: 'Jogo justo',
      free: 'Grátis para baixar.',
      l1: '→ Sem anúncios obrigatórios. Veja um só quando quiser dinheiro extra no jogo.',
      l2: '→ Funciona offline. Se quiser, salve na nuvem com o Google Play Games ou com a Apple, ou jogue como convidado.',
      l3: '→ Tudo pode ser desbloqueado com os Búzios que você ganha jogando.',
      q: 'Perguntas',
      q1: 'Quando será lançado?',
      a1: 'Já está disponível no Google Play. A versão para iOS vem depois.',
      q2: 'Preciso de internet?',
      a2: 'Não. Você só precisa dela para entrar na sua conta, salvar o jogo na nuvem ou assistir a um anúncio opcional.',
      q3: 'Como levo meu jogo para um celular novo?',
      a3: 'Entre com o Google Play Games ou com a Apple nos dois celulares, e seu hospital vai com você.',
      s1: 'Ajuda (em inglês) →',
      s2: 'Política de privacidade (em inglês) →',
      s3: 'Termos de uso (em inglês) →',
      s4: 'Excluir seus dados (em inglês) →',
      snd: ['Toque para ouvir', 'Som ligado', 'Ligar o som', 'Desligar o som']
    }
  };

  var els = [].slice.call(document.querySelectorAll('[data-t]'));
  var meta = document.querySelector('meta[name=description]');
  var en = { code: 'en', title: document.title, desc: meta ? meta.content : '', snd: ['Tap for sound', 'Sound on', 'Turn sound on', 'Turn sound off'] };
  els.forEach(function (e) { en[e.getAttribute('data-t')] = e.innerHTML; });
  T.en = en;

  var box = document.querySelector('.langsw');
  var btns = box ? [].slice.call(box.querySelectorAll('button')) : [];

  function show(l) {
    var t = T[l] || en;
    document.documentElement.lang = t.code;
    document.title = t.title;
    if (meta) meta.content = t.desc;
    els.forEach(function (e) {
      var k = e.getAttribute('data-t');
      e.innerHTML = t[k] || en[k];
    });
    [].forEach.call(document.querySelectorAll('.soundbtn'), function (b) {
      var on = b.getAttribute('aria-pressed') === 'true';
      b.setAttribute('data-off-text', t.snd[0]);
      b.setAttribute('data-on-text', t.snd[1]);
      b.setAttribute('data-on-label', t.snd[2]);
      b.setAttribute('data-off-label', t.snd[3]);
      b.setAttribute('aria-label', on ? t.snd[3] : t.snd[2]);
      b.querySelector('.sb-txt').textContent = on ? t.snd[1] : t.snd[0];
    });
    btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false'); });
  }

  // ?lang= in the address wins, then a language the visitor picked before, then the browser's own language.
  function first() {
    var m = /[?&]lang=(en|de|pt)\b/i.exec(location.search);
    if (m) return m[1].toLowerCase();
    try { var s = localStorage.getItem('cg-lang'); if (s && T[s]) return s; } catch (e) {}
    var n = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase().slice(0, 2);
    return T[n] ? n : 'en';
  }

  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang');
      try { localStorage.setItem('cg-lang', l); } catch (e) {}
      show(l);
    });
  });
  if (box) box.hidden = false;
  show(first());
})();
