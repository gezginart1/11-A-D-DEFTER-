(() => {
  // Türe göre süzme
  const grup = document.querySelector('.suzgec');
  const satirlar = [...document.querySelectorAll('.icindekiler li')];
  grup.hidden = false;
  grup.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    grup.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    satirlar.forEach(s => { s.hidden = !!b.dataset.tur && s.dataset.tur !== b.dataset.tur; });
  });

  // Yazma fikirleri: art arda aynı fikir gelmez
  const fikirler = JSON.parse(document.getElementById('fikirler').textContent);
  const istek = document.querySelector('.istek');
  const dugme = document.querySelector('.kivilcim button');
  let i = 0;
  dugme.hidden = false;
  dugme.addEventListener('click', () => {
    i = (i + 1 + Math.floor(Math.random() * (fikirler.length - 1))) % fikirler.length;
    istek.textContent = fikirler[i];
  });
})();
