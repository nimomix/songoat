// The small demo on the home page. No sound, nothing stored, nothing sent.
(() => {
  const start = { year: 1982, title: "Billie Jean", artist: "Michael Jackson" };
  const rounds = [
    { year: 1975, title: "Bohemian Rhapsody", artist: "Queen" },
    { year: 2003, title: "Hey Ya!", artist: "OutKast" },
    { year: 1991, title: "Smells Like Teen Spirit", artist: "Nirvana" },
    { year: 1968, title: "Hey Jude", artist: "The Beatles" },
    { year: 1996, title: "Wannabe", artist: "Spice Girls" },
  ];
  const $ = (id) => document.getElementById(id);
  const list = $("timeline"), title = $("ask-title"), by = $("ask-by"), say = $("ask-say"), next = $("next"), score = $("score");
  let placed, turn, right, last, waiting;

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function draw() {
    list.replaceChildren();
    for (let i = 0; i <= placed.length; i++) {
      const before = placed[i - 1], after = placed[i];
      const gap = el("button", "gap", "+");
      gap.type = "button";
      gap.disabled = !waiting;
      gap.setAttribute("aria-label", !before ? `Before ${after.year}` : !after ? `After ${before.year}` : `Between ${before.year} and ${after.year}`);
      gap.onclick = () => place(i);
      list.append(el("li"));
      list.lastChild.append(gap);
      if (!after) continue;
      const card = el("div", "song" + (after === last?.song ? ` new ${last.ok ? "right" : "wrong"}` : ""));
      card.append(el("b", "", after.year), el("i", "", after.title), el("small", "", after.artist));
      list.append(el("li"));
      list.lastChild.append(card);
    }
    score.textContent = `${right} of ${rounds.length} right`;
  }

  function ask() {
    const song = rounds[turn];
    last = null; waiting = true;
    title.textContent = song.title;
    by.textContent = song.artist;
    say.textContent = "Tap the gap where it belongs";
    say.className = "say";
    next.hidden = true;
    draw();
  }

  function place(i) {
    const song = rounds[turn];
    const ok = (!placed[i - 1] || placed[i - 1].year <= song.year) && (!placed[i] || song.year <= placed[i].year);
    if (ok) right++;
    placed = [...placed, song].sort((a, b) => a.year - b.year);
    last = { song, ok }; waiting = false; turn++;
    say.textContent = ok ? `Correct! It came out in ${song.year}.` : `Not quite. It came out in ${song.year}.`;
    say.className = `say ${ok ? "right" : "wrong"}`;
    next.textContent = turn < rounds.length ? "Next song" : "Play again";
    next.hidden = false;
    draw();
    const card = list.querySelector(".new"), track = list.parentElement;
    track.scrollLeft += card.getBoundingClientRect().left - track.getBoundingClientRect().left - (track.clientWidth - card.offsetWidth) / 2;
    next.focus({ preventScroll: true });
  }

  function reset() { placed = [start]; turn = 0; right = 0; ask(); }

  next.onclick = () => (turn < rounds.length ? ask() : reset());
  reset();
})();
