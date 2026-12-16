(function () {
  /* ====== RÉGLAGES ====== */
  var NEXT = 'home.html';        // page suivante
  var HASH = 483224514959069;   // empreinte du mot de passe
  /* Pour changer le mot de passe : ouvre la console du navigateur (F12) sur cette page et tape
     h('tonmotdepasse') en minuscules, puis colle le nombre obtenu dans HASH ci-dessus. */

  function h(str, seed) {
    seed = seed || 0;
    var h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for (var i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
  window.h = h;

  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* étincelles autour de l'avatar 
  var sp = document.getElementById('sparks');
  for (var i = 0; i < 26; i++) {
    var s = document.createElement('i');
    s.className = 'spark';
    var z = rnd(2.2, 6.5);
    var a = rnd(0, Math.PI * 2), r = rnd(22, 52);
    s.style.cssText = 'left:' + (50 + Math.cos(a) * r).toFixed(1) + 'cqw;top:' + (36 * 1.667 / 1.667 + Math.sin(a) * r * .62).toFixed(1) + 'cqw;' +
      'width:' + z.toFixed(1) + 'cqw;height:' + z.toFixed(1) + 'cqw;animation-delay:' + rnd(0, 1.2).toFixed(2) + 's;' +
      'animation-duration:' + rnd(.9, 1.8).toFixed(2) + 's' + (Math.random() < .3 ? ';background:var(--gold)' : '');
    sp.appendChild(s);
  }
    */

  /* ====== MESSAGE TAPÉ PEU À PEU ====== */
  /* Remplace ces paragraphes par ton vrai message (un élément = un paragraphe). */
  var MESSAGE = [
    "Du coup bienvenu, Rary :)",
    "Joyeux anniversaire, I wish you the best, vraiment tout ce qui peut être bien comme la réussite, le bonheur, et beaucoup d'amour car tu le mérites vraiment.",
    "De base j'avais pas prévu de te donner ce lien d'aussi tôt mais je me dis que peut être que oui ihany jsp. Enfin bref du coup voilà mon site journal que j'utilise depuis un bon bout de temps pour m'exprimer sur les sentiments que j'ai pour toi, je te le donne enfaite parce qu'en vrai j'aime pas trop ce silence entre nous, on va pouvoir se revoir que dans quelques mois et je veux pas qu'on s'éloigne d'avantage toi et moi pendant ce temps, parce que entre temps il se pourrait qu'il se passe plusieurs trucs tu vois. Donc au moins au lieu de donner autant de distance j'ai envie d'au moins être claire avec toi sur ce que je ressens tu vois..",
    "Donc voilà, en attendant le jour où on va se revoir, tu sauras au moins l'existence de ce turc.. JOYEUX ANNIVERSAIRE CHAMPIONNE"
  ];

  var dlg = document.getElementById('msgwin'),
      box = document.getElementById('win-text'),
      hint = document.getElementById('skip-hint'),
      pass = document.getElementById('pass'),
      pwd = document.getElementById('pwd'),
      msg = document.getElementById('msg'),
      reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches,
      token = 0, finished = false, skip = false, tries = 0, done = false;

  function showPass() {
    finished = true;
    hint.hidden = true;
    var c = box.querySelector('.cur'); if (c) c.remove();
    pass.hidden = false;
    pass.classList.remove('in'); void pass.offsetWidth; pass.classList.add('in');
    setTimeout(function () { try { pwd.focus({ preventScroll: true }); } catch (e) {} }, 400);
  }

  function renderAll() {
    box.textContent = '';
    MESSAGE.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; box.appendChild(p); });
    showPass();
  }

  function type() {
    var my = ++token;
    box.textContent = '';
    pass.hidden = true; hint.hidden = false;
    finished = false; skip = false;
    if (reduce) { renderAll(); return; }

    var cur = document.createElement('span'); cur.className = 'cur';
    var pi = 0, ci = 0, p = null;

    function step() {
      if (my !== token) return;
      if (skip) { renderAll(); return; }
      if (pi >= MESSAGE.length) { showPass(); return; }
      if (!p) { p = document.createElement('p'); box.appendChild(p); }
      var txt = MESSAGE[pi];
      if (ci < txt.length) {
        var ch = txt.charAt(ci++);
        p.appendChild(document.createTextNode(ch));
        p.appendChild(cur);                       // le curseur suit le dernier caractère
        box.scrollTop = box.scrollHeight;
        var d = 26 + Math.random() * 30;
        if (/[,;]/.test(ch)) d += 140;
        else if (/[.!?…]/.test(ch)) d += 380;
        setTimeout(step, d);
      } else {
        pi++; ci = 0; p = null;
        setTimeout(step, 520);
      }
    }
    setTimeout(step, 450);
  }

  box.addEventListener('click', function () { if (!finished) skip = true; });
  box.addEventListener('keydown', function (e) { if (!finished && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); skip = true; } });

  document.getElementById('confirm').addEventListener('click', function () {
    if (done) return;
    dlg.showModal();
    if (!finished) type();      // si le message a déjà été lu en entier, on le garde affiché
  });

  /* ====== MOT DE PASSE ====== */
  pass.addEventListener('submit', function (e) {
    e.preventDefault();
    if (done) return;
    var v = pwd.value.trim().toLowerCase();
    if (v && h(v) === HASH) {
      done = true;
      msg.textContent = '';
      try { sessionStorage.setItem('rary-ok', '1'); } catch (err) {}
      dlg.close();
      document.body.classList.add('ok');
      setTimeout(function () { location.href = NEXT; }, 1100);
    } else {
      msg.textContent = hints[tries++ % hints.length];
      pass.classList.remove('shake', 'in'); void pass.offsetWidth; pass.classList.add('shake');
      pwd.select();
    }
  });
  var hints = ['Raté... réessaie ;)', 'Pas encore ça , NON!...', 'Hmm, ce n\'est pas ça xD'];
})();