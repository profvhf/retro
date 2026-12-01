const CONSOLES = {
  gba: { core: 'gba', nome: 'Game Boy Advance' },
  gbc: { core: 'gbc', nome: 'Game Boy Color' },
  gb: { core: 'gb', nome: 'Game Boy' },
  sfc: { core: 'snes', nome: 'Super Nintendo' },
  smc: { core: 'snes', nome: 'Super Nintendo' },
  nes: { core: 'nes', nome: 'Nintendo (NES)' },
  bin: { core: 'segaMD', nome: 'Mega Drive' },
  md: { core: 'segaMD', nome: 'Mega Drive' },
  gen: { core: 'segaMD', nome: 'Mega Drive' },
  sms: { core: 'segaMS', nome: 'Master System' },
  gg: { core: 'segaGG', nome: 'Game Gear' },
  nds: { core: 'nds', nome: 'Nintendo DS' },
  n64: { core: 'n64', nome: 'Nintendo 64' },
  z64: { core: 'n64', nome: 'Nintendo 64' },
  zip: { core: 'arcade', nome: 'Arcade / Fliperama' },
};

function capaPadrao(texto) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="190" height="115">
    <rect width="100%" height="100%" fill="#f0f0f0"/>
    <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle"
          font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#333">
      ${texto}
    </text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const listaEl = document.getElementById('lista');

// Tenta .png se .webp não existir; se também falhar, usa o quadro padrão com o nome do console
listaEl.addEventListener(
  'error',
  (evento) => {
    const img = evento.target;
    if (img.tagName !== 'IMG') return;

    if (!img.dataset.tentouPng) {
      img.dataset.tentouPng = '1';
      img.src = `capas/${img.dataset.base}.png`;
    } else if (!img.dataset.usouPadrao) {
      img.dataset.usouPadrao = '1';
      img.src = capaPadrao(img.dataset.console);
    }
  },
  true
);

if (typeof ROMS === 'undefined' || ROMS.length === 0) {
  listaEl.innerHTML = '<p>Nenhum jogo cadastrado em <b>roms.js</b>.</p>';
} else {
  listaEl.innerHTML = ROMS.map((arquivo) => {
    const ext = arquivo.split('.').pop().toLowerCase();
    const info = CONSOLES[ext];
    if (!info) return '';

    const nomeBase = arquivo.replace(/\.[^.]+$/, '');
    const titulo = nomeBase.replace(/[_-]+/g, ' ');
    const nomeCodificado = encodeURIComponent(nomeBase);
    const link = `jogar.html?rom=${encodeURIComponent(
      arquivo
    )}&core=${encodeURIComponent(info.core)}&nome=${encodeURIComponent(
      titulo
    )}`;

    return `
      <a class="card" href="${link}">
        <img src="capas/${nomeCodificado}.webp"
             alt="${titulo}"
             loading="lazy"
             data-base="${nomeCodificado}"
             data-console="${info.nome}">
        <div>
          <span class="titulo">${titulo}</span>
          <span class="subtitulo">${info.nome}</span>
        </div>
      </a>
    `;
  }).join('');
}
