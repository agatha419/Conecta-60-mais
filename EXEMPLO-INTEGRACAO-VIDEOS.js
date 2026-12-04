// Exemplo de integração dos Vídeos do YouTube ao app.js
// Adicione este código ao arquivo app.js

/*
1. Primeiro, adicione 'videos' ao state inicial:

const state = { 
  screen: 'home', 
  sidebarOpen: false, 
  // ... outros estados ...
  selectedVideo: null,  // NOVO: vídeo selecionado
  videoSearch: '',      // NOVO: busca de vídeos
  videoCategory: '',    // NOVO: categoria de vídeos
  // ... resto do state ...
};

2. Adicione 'videos' às ações de tela:

const active = (actions) => actions.includes(state.screen) ? ' aria-current="page"' : '';

// Exemplo de uso na renderização:
// if (active(['home', 'search', 'tutorial', 'videos', 'safety', 'family']))

3. Adicione o conteúdo de vídeos à renderização:

const content = state.screen === 'home' ? home() 
  : state.screen === 'search' ? searchPage() 
  : state.screen === 'device' ? device() 
  : state.screen === 'tutorial' ? tutorial() 
  : state.screen === 'videos' ? videosPage()  // NOVO
  : state.screen === 'safety-lesson' ? safetyLesson() 
  : state.screen === 'family' ? ... 
  : state.screen === 'complete' ? complete() 
  : category();

4. Implemente a função videosPage():

function videosPage() {
  if (!window.YOUTUBE_TUTORIALS) {
    return '<section class="flow"><button class="back-link" data-action="home">← Voltar</button><p>Vídeos não disponíveis.</p></section>';
  }

  if (state.selectedVideo) {
    // Renderizar player de vídeo individual
    return `<section class="flow">
      <button class="back-link" data-action="videos-back">← Voltar aos vídeos</button>
      ${window.YouTubePlayer.renderVideoPlayer(state.selectedVideo)}
    </section>`;
  }

  // Renderizar lista de vídeos
  let videos = window.YOUTUBE_TUTORIALS;
  
  // Filtrar por categoria se selecionada
  if (state.videoCategory) {
    videos = window.YouTubePlayer.filterVideosByCategory(videos, state.videoCategory);
  }
  
  // Filtrar por busca se houver
  if (state.videoSearch) {
    videos = window.YouTubePlayer.searchVideos(videos, state.videoSearch);
  }

  return `<section class="flow">
    <button class="back-link" data-action="home">← Voltar para o início</button>
    <div class="page-header">
      <h1>📹 Vídeos Tutoriais</h1>
      <p>Aprenda com vídeos passo a passo sobre tecnologia e segurança.</p>
    </div>
    
    <div class="video-controls">
      <input type="text" 
        id="video-search" 
        placeholder="Buscar vídeos..." 
        value="${escapeHtml(state.videoSearch)}"
        class="search-input">
      
      <div class="video-filters">
        ${['Comunicação', 'Internet', 'Segurança', 'Redes Sociais'].map(cat => `
          <button class="filter-btn ${state.videoCategory === cat ? 'active' : ''}" 
            data-category="${escapeHtml(cat)}">
            ${escapeHtml(cat)}
          </button>
        `).join('')}
      </div>
    </div>
    
    ${window.YouTubePlayer.renderVideoList(videos, (video) => {
      state.selectedVideo = video;
      render();
    })}
  </section>`;
}

5. Adicione handlers para ações de vídeos:

// No event listener de clique dos botões, adicione:

if (action === 'videos') { 
  state.screen = 'videos'; 
  state.selectedVideo = null; 
  state.videoSearch = ''; 
  state.videoCategory = '';
}

if (action === 'videos-back') { 
  state.selectedVideo = null; 
  render(false);
}

if (action === 'video-select') {
  const videoId = button.dataset.videoId;
  const video = window.YOUTUBE_TUTORIALS.find(v => v.id === videoId);
  if (video) {
    state.selectedVideo = video;
    render();
  }
}

6. Adicione botão ao menu da sidebar:

No HTML ou no sidebar renderer, adicione um botão para "Vídeos":

<button data-action="videos" aria-label="Vídeos tutoriais">
  <i data-lucide="youtube"></i>
  Vídeos
</button>

7. Adicione busca em tempo real:

// No event listener do documento, adicione:

if (action === 'video-search') {
  state.videoSearch = button.value;
  render(false);
}

// E adicione um event listener para o input:

setTimeout(() => {
  const searchInput = app.querySelector('#video-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.videoSearch = e.target.value;
      render(false);
    });
  }
}, 0);

*/

// Uso das funções do YouTubePlayer

console.log('Total de vídeos:', window.YOUTUBE_TUTORIALS?.length);

// Listar todos os vídeos
console.log('Todos os vídeos:', window.YOUTUBE_TUTORIALS);

// Filtrar por categoria
const videosComunicacao = window.YouTubePlayer.filterVideosByCategory(
  window.YOUTUBE_TUTORIALS, 
  'Comunicação'
);
console.log('Vídeos de Comunicação:', videosComunicacao);

// Buscar vídeos
const videosWhatsapp = window.YouTubePlayer.searchVideos(
  window.YOUTUBE_TUTORIALS,
  'whatsapp'
);
console.log('Vídeos sobre WhatsApp:', videosWhatsapp);

// Render de um vídeo específico
const primeiroVideo = window.YOUTUBE_TUTORIALS[0];
console.log('Player HTML:', window.YouTubePlayer.renderVideoPlayer(primeiroVideo));

// Render de embed YouTube
const embedHTML = window.YouTubePlayer.renderYoutubeVideoEmbed('dQw4w9WgXcQ');
console.log('Embed HTML:', embedHTML);
