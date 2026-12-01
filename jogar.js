const params = new URLSearchParams(window.location.search);
const rom = params.get('rom');
const core = params.get('core');
const nome = params.get('nome') || 'Jogo';
const tituloEl = document.getElementById('titulo');

if (!rom || !core) {
  tituloEl.textContent = 'Jogo não encontrado';
} else {
  document.title = nome;
  tituloEl.textContent = nome;

  window.EJS_player = '#game';
  window.EJS_core = core;
  window.EJS_gameName = nome;
  window.EJS_gameUrl = `roms/${encodeURIComponent(rom)}`;
  window.EJS_pathtodata = 'https://cdn.emulatorjs.org/stable/data/';
  window.EJS_language = 'pt-BR';
  window.EJS_startOnLoaded = true;

  const script = document.createElement('script');
  script.src = 'https://cdn.emulatorjs.org/stable/data/loader.js';
  document.body.appendChild(script);
}
