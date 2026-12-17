(() => {
    const INBOX_MESSAGES = [
      {
      title: "Juste un petit mot",
      date :"02/12/2026",
      text: `Je sais que c'est un peu idiot, j'agis comme un imbécile, un fou tout ce que tu veux en faisant comme si ça ne m'était jamais arrivé de tomber amoureux comme ça, j'en suis bien conscient que celà peut bien être que passagère et que ça peut se finir un jour et tout, mais c'est le choix que je voudrais faire.

      Like the way t'es constament dans ma tête et tout, une pensée de toi suffit à me faire sourire durant des mois, j'ai envie que ça reste comme ça, que ce soit toi qui continue à me procurer ce sentiment... et qu'à l'inverse je veux être celui qui te fera ressentir la même chose, je veux être là pour toi.

      j'ai envie que tu sois la dernière, j'ai envie que tu sois celle avec qui je vais choisir de commencer ma vie, et aussi celle avec qui je veux choisir de rester à la fin
      
      Mais biensûr t'as aussi ton mot à dire, c'est pas seulement mon choix.. en tout cas même si tu refusais, je comprendrai et je l'accepterai`
      },
      {
      title: "...",
      date: "13/12/2026",
      text: `Dans tout les cas moi aussi je tiens beaucoup à notre amitié et je ne veux perdre ça pour rien au monde.. et t'es pas du tout une mauvaise amie, je pense qu'au contraire c'est plus tôt moi qui le suis... Tu sais je me met à ta place et je t'avoue à quel point ça peut être creepy ce que je fais, voir même ça fait paniquer zany e, mais pour moi c'est évident que c'est toi que j'aime et c'est pour ça que je fais tout ça... maybe toi t'es attachée à quelqu'un d'autre de la même manière que moi avec toi voir même plus jsp, après tout chacun a son histoire, et ne t'en fais pas je n'attends rien et je n'exiges rien de toi en retour... enfin je mentirai si vraiment c'était le cas parceque tout mon être voudrait être avec toi et voudrait rester à tes côtés tu vois... mais voilà, ça c'est juste pour exprimer tout ce que j'ai dans le coeur car comme je te le disais, tu comptes énormement pour moi..`
    },
      {
      title: "btw",
      date: "05/12/2026",
      text: `Temps que je continuerai de faire battre ce coeur dans ce site cela veut dire que je continue de t'aimer... ce coeur qui bat est la représentation en lui même de mon coeur et de l'amour que j'ai pour toi... donc temps que je t'aimerai il continuera de battre ainsi, et je sens qu'il va continuer comme ça un pendant un très très très long moment`
    }
    ];
    
  const msgs = INBOX_MESSAGES;
  const KEY = "gift-read";
  const dlg   = document.getElementById("inbox");
  const list  = document.getElementById("inbox-list");
  const read  = document.getElementById("inbox-read");
  const title = document.getElementById("inbox-title");
  const back  = document.getElementById("inbox-back");
  const dot   = document.getElementById("mail-dot");
  const titleOf = (m, i) => m.title || `Message ${i + 1}`;

  let seen = new Set();
  try { seen = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...seen])); } catch (e) {} };

  function refreshDot() { dot.hidden = seen.size >= msgs.length; }

  function showList() {
    title.textContent = "Messages";
    back.hidden = true;
    read.hidden = true;
    list.hidden = false;
    list.replaceChildren();

    if (!msgs.length) {
      const li = document.createElement("li");
      li.className = "inbox-empty";
      li.textContent = "Aucun message pour l’instant.";
      list.appendChild(li);
      return;
    }

    msgs.forEach((m, i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "inbox-item" + (seen.has(i) ? " is-read" : "");
      b.innerHTML = `<span class="num"></span>
        <span class="meta"><strong class="t"></strong><span class="s"></span></span>`;
      b.querySelector(".num").textContent = i + 1;
      b.querySelector(".t").textContent = titleOf(m, i) + (m.date ? " · " + m.date : "");
      b.querySelector(".s").textContent = m.text.replace(/\s+/g, " ");
      b.addEventListener("click", () => showMessage(i));
      li.appendChild(b);
      list.appendChild(li);
    });
  }

  function showMessage(i) {
    const m = msgs[i];
    title.textContent = titleOf(m, i);
    document.getElementById("inbox-date").textContent = m.date || "";
    const body = document.getElementById("inbox-text");
    body.replaceChildren();
    m.text.split(/\n{2,}/).forEach(t => {
      const p = document.createElement("p");
      p.textContent = t;
      body.appendChild(p);
    });
    body.scrollTop = 0;

    list.hidden = true;
    read.hidden = false;
    back.hidden = false;

    seen.add(i); save(); refreshDot();
  }

  document.getElementById("mail-btn").addEventListener("click", () => {
    showList();
    dlg.showModal();
  });
  document.getElementById("inbox-close").addEventListener("click", () => dlg.close());
  back.addEventListener("click", showList);
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); }); // clic hors fenêtre

  refreshDot();
})();