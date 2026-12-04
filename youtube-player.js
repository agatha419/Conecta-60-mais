// YouTube Player Component for Conecta 60+
window.YouTubePlayer = (() => {
  const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));

  function renderYoutubeVideoEmbed(videoId) {
    return `<div class="youtube-container">
      <iframe 
        width="100%" 
        height="315" 
        src="https://www.youtube.com/embed/${escapeHtml(videoId)}?rel=0&modestbranding=1" 
        title="YouTube video player" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen
        loading="lazy">
      </iframe>
    </div>`;
  }

  function renderVideoCard(tutorial) {
    const image = tutorial.thumbnail ? `<img src="${escapeHtml(tutorial.thumbnail)}" alt="${escapeHtml(tutorial.title)}" class="video-thumbnail">` : 
      `<div class="video-placeholder">${icon('play')}</div>`;
    
    return `<article class="video-card" data-video-id="${escapeHtml(tutorial.id)}">
      <div class="video-preview">
        ${image}
        <div class="video-duration">${escapeHtml(tutorial.duration)}</div>
      </div>
      <div class="video-info">
        <h3>${escapeHtml(tutorial.title)}</h3>
        <p>${escapeHtml(tutorial.description)}</p>
        <div class="video-meta">
          <span class="category">${escapeHtml(tutorial.category)}</span>
          <span class="difficulty">${escapeHtml(tutorial.difficulty)}</span>
          <span class="source">${icon('youtube')} ${escapeHtml(tutorial.source)}</span>
        </div>
      </div>
    </article>`;
  }

  function renderVideoList(videos, onVideoSelect) {
    if (!videos || videos.length === 0) {
      return '<p class="no-videos">Nenhum vídeo disponível no momento.</p>';
    }

    let html = '<div class="videos-grid">';
    for (const video of videos) {
      html += renderVideoCard(video);
    }
    html += '</div>';

    // Adicionar event listeners após renderizar
    setTimeout(() => {
      document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', (e) => {
          const videoId = card.getAttribute('data-video-id');
          const video = videos.find(v => v.id === videoId);
          if (video && onVideoSelect) onVideoSelect(video);
        });
      });
    }, 0);

    return html;
  }

  function renderVideosPage(videos) {
    return `
      <div class="videos-page">
        <div class="page-header">
          <h1>${icon('youtube')} Vídeos Tutoriais</h1>
          <p>Aprenda com vídeos passo a passo sobre tecnologia, segurança e comunicação.</p>
        </div>
        <div class="videos-container">
          ${renderVideoList(videos, (video) => {
            window.state.selectedVideo = video;
            window.render();
          })}
        </div>
      </div>
    `;
  }

  function renderVideoPlayer(video) {
    if (!video) return '<p>Vídeo não encontrado.</p>';

    return `
      <div class="video-player-page">
        <div class="player-header">
          <button class="back-button" aria-label="Voltar para vídeos">
            ${icon('arrow-left')} Voltar
          </button>
        </div>
        
        <div class="player-content">
          <div class="video-player">
            ${renderYoutubeVideoEmbed(video.youtubeVideoId)}
          </div>
          
          <div class="video-details">
            <h1>${escapeHtml(video.title)}</h1>
            <div class="video-stats">
              <span>${icon('clock')} ${escapeHtml(video.duration)}</span>
              <span>${icon('tag')} ${escapeHtml(video.category)}</span>
              <span>${icon('star')} ${escapeHtml(video.difficulty)}</span>
              <span>${escapeHtml(video.uploadedAt)}</span>
            </div>
            
            <div class="video-description">
              <h2>Sobre este vídeo</h2>
              <p>${escapeHtml(video.description)}</p>
            </div>

            <div class="video-keywords">
              <h3>Tópicos</h3>
              <div class="keywords-list">
                ${video.keywords.map(kw => `<span class="keyword">${escapeHtml(kw)}</span>`).join('')}
              </div>
            </div>

            <div class="video-actions">
              <button class="btn-primary" data-action="recommend">
                ${icon('share-2')} Recomendar para alguém
              </button>
              <button class="btn-secondary" data-action="related">
                ${icon('play')} Ver vídeos relacionados
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function filterVideosByCategory(videos, category) {
    if (!category) return videos;
    return videos.filter(v => v.category.toLowerCase() === category.toLowerCase());
  }

  function filterVideosByDifficulty(videos, difficulty) {
    if (!difficulty) return videos;
    return videos.filter(v => v.difficulty === difficulty);
  }

  function searchVideos(videos, query) {
    if (!query) return videos;
    const q = query.toLowerCase();
    return videos.filter(v => 
      v.title.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q) ||
      v.keywords.some(k => k.toLowerCase().includes(q))
    );
  }

  return {
    renderVideoList,
    renderVideosPage,
    renderVideoPlayer,
    renderYoutubeVideoEmbed,
    filterVideosByCategory,
    filterVideosByDifficulty,
    searchVideos
  };
})();
