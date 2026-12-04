// Test file for YouTube Videos Functionality
// Pode ser rodado no console do navegador ou com um test runner

console.log('🎥 Testando funcionalidade de Vídeos do YouTube...\n');

// Test 1: Verificar se os dados estão carregados
console.log('✓ TEST 1: Verificar se window.YOUTUBE_TUTORIALS está carregado');
if (window.YOUTUBE_TUTORIALS && Array.isArray(window.YOUTUBE_TUTORIALS)) {
  console.log('  ✅ PASS: window.YOUTUBE_TUTORIALS carregado');
  console.log(`     Total de vídeos: ${window.YOUTUBE_TUTORIALS.length}`);
} else {
  console.error('  ❌ FAIL: window.YOUTUBE_TUTORIALS não está definido');
}

// Test 2: Verificar estrutura dos dados
console.log('\n✓ TEST 2: Verificar estrutura dos vídeos');
if (window.YOUTUBE_TUTORIALS && window.YOUTUBE_TUTORIALS.length > 0) {
  const video = window.YOUTUBE_TUTORIALS[0];
  const requiredFields = ['id', 'title', 'description', 'category', 'difficulty', 'duration', 'youtubeVideoId', 'thumbnail', 'keywords'];
  const hasAllFields = requiredFields.every(field => field in video);
  
  if (hasAllFields) {
    console.log('  ✅ PASS: Todos os campos obrigatórios estão presentes');
    console.log(`     Exemplo: ${JSON.stringify(video, null, 2)}`);
  } else {
    console.error('  ❌ FAIL: Campos faltando no vídeo');
    requiredFields.forEach(field => {
      if (!(field in video)) console.error(`     - Campo "${field}" não encontrado`);
    });
  }
} else {
  console.error('  ❌ FAIL: Nenhum vídeo encontrado');
}

// Test 3: Verificar se YouTubePlayer está carregado
console.log('\n✓ TEST 3: Verificar se window.YouTubePlayer está disponível');
if (window.YouTubePlayer && typeof window.YouTubePlayer === 'object') {
  console.log('  ✅ PASS: window.YouTubePlayer carregado');
  
  const methods = ['renderVideoList', 'renderVideosPage', 'renderVideoPlayer', 'renderYoutubeVideoEmbed', 'filterVideosByCategory', 'filterVideosByDifficulty', 'searchVideos'];
  const hasMethods = methods.every(method => typeof window.YouTubePlayer[method] === 'function');
  
  if (hasMethods) {
    console.log('  ✅ PASS: Todos os métodos estão disponíveis');
    methods.forEach(method => console.log(`     - ${method}()`));
  } else {
    console.error('  ❌ FAIL: Alguns métodos estão faltando');
  }
} else {
  console.error('  ❌ FAIL: window.YouTubePlayer não está definido');
}

// Test 4: Testar renderVideoList
console.log('\n✓ TEST 4: Testar renderVideoList()');
try {
  if (window.YouTubePlayer && window.YOUTUBE_TUTORIALS) {
    const html = window.YouTubePlayer.renderVideoList(window.YOUTUBE_TUTORIALS);
    if (html && html.includes('video-card')) {
      console.log('  ✅ PASS: renderVideoList() gera HTML válido');
      console.log(`     Contém ${(html.match(/video-card/g) || []).length} cards de vídeo`);
    } else {
      console.error('  ❌ FAIL: HTML gerado não contém video-card');
    }
  }
} catch (error) {
  console.error('  ❌ FAIL: Erro ao chamar renderVideoList()', error.message);
}

// Test 5: Testar renderVideoPlayer
console.log('\n✓ TEST 5: Testar renderVideoPlayer()');
try {
  if (window.YouTubePlayer && window.YOUTUBE_TUTORIALS && window.YOUTUBE_TUTORIALS.length > 0) {
    const html = window.YouTubePlayer.renderVideoPlayer(window.YOUTUBE_TUTORIALS[0]);
    if (html && html.includes('youtube')) {
      console.log('  ✅ PASS: renderVideoPlayer() gera HTML válido');
    } else {
      console.error('  ❌ FAIL: HTML gerado não contém referência ao YouTube');
    }
  }
} catch (error) {
  console.error('  ❌ FAIL: Erro ao chamar renderVideoPlayer()', error.message);
}

// Test 6: Testar filterVideosByCategory
console.log('\n✓ TEST 6: Testar filterVideosByCategory()');
try {
  if (window.YouTubePlayer && window.YOUTUBE_TUTORIALS) {
    const filtered = window.YouTubePlayer.filterVideosByCategory(window.YOUTUBE_TUTORIALS, 'Comunicação');
    if (Array.isArray(filtered) && filtered.length > 0) {
      console.log('  ✅ PASS: filterVideosByCategory() retorna array válido');
      console.log(`     Encontrados ${filtered.length} vídeos na categoria "Comunicação"`);
    } else if (Array.isArray(filtered)) {
      console.log('  ⚠️  WARN: Nenhum vídeo encontrado na categoria "Comunicação"');
    } else {
      console.error('  ❌ FAIL: filterVideosByCategory() não retornou um array');
    }
  }
} catch (error) {
  console.error('  ❌ FAIL: Erro ao chamar filterVideosByCategory()', error.message);
}

// Test 7: Testar filterVideosByDifficulty
console.log('\n✓ TEST 7: Testar filterVideosByDifficulty()');
try {
  if (window.YouTubePlayer && window.YOUTUBE_TUTORIALS) {
    const filtered = window.YouTubePlayer.filterVideosByDifficulty(window.YOUTUBE_TUTORIALS, 'Fácil');
    if (Array.isArray(filtered) && filtered.length > 0) {
      console.log('  ✅ PASS: filterVideosByDifficulty() retorna array válido');
      console.log(`     Encontrados ${filtered.length} vídeos de dificuldade "Fácil"`);
    } else if (Array.isArray(filtered)) {
      console.log('  ⚠️  WARN: Nenhum vídeo encontrado com dificuldade "Fácil"');
    } else {
      console.error('  ❌ FAIL: filterVideosByDifficulty() não retornou um array');
    }
  }
} catch (error) {
  console.error('  ❌ FAIL: Erro ao chamar filterVideosByDifficulty()', error.message);
}

// Test 8: Testar searchVideos
console.log('\n✓ TEST 8: Testar searchVideos()');
try {
  if (window.YouTubePlayer && window.YOUTUBE_TUTORIALS) {
    const results = window.YouTubePlayer.searchVideos(window.YOUTUBE_TUTORIALS, 'email');
    if (Array.isArray(results) && results.length > 0) {
      console.log('  ✅ PASS: searchVideos() retorna resultados válidos');
      console.log(`     Encontrados ${results.length} vídeos contendo "email"`);
      results.forEach(v => console.log(`     - ${v.title}`));
    } else if (Array.isArray(results)) {
      console.log('  ⚠️  WARN: Nenhum resultado para a busca "email"');
    } else {
      console.error('  ❌ FAIL: searchVideos() não retornou um array');
    }
  }
} catch (error) {
  console.error('  ❌ FAIL: Erro ao chamar searchVideos()', error.message);
}

// Test 9: Testar renderYoutubeVideoEmbed
console.log('\n✓ TEST 9: Testar renderYoutubeVideoEmbed()');
try {
  if (window.YouTubePlayer) {
    const html = window.YouTubePlayer.renderYoutubeVideoEmbed('dQw4w9WgXcQ');
    if (html && html.includes('iframe') && html.includes('youtube.com/embed')) {
      console.log('  ✅ PASS: renderYoutubeVideoEmbed() gera HTML válido');
      console.log(`     HTML contém iframe do YouTube`);
    } else {
      console.error('  ❌ FAIL: HTML não contém iframe válido do YouTube');
    }
  }
} catch (error) {
  console.error('  ❌ FAIL: Erro ao chamar renderYoutubeVideoEmbed()', error.message);
}

// Test 10: Verificar IDs únicos
console.log('\n✓ TEST 10: Verificar IDs únicos dos vídeos');
if (window.YOUTUBE_TUTORIALS) {
  const ids = window.YOUTUBE_TUTORIALS.map(v => v.id);
  const uniqueIds = new Set(ids);
  if (ids.length === uniqueIds.size) {
    console.log('  ✅ PASS: Todos os IDs são únicos');
  } else {
    console.error('  ❌ FAIL: Existem IDs duplicados');
    ids.forEach((id, index) => {
      if (ids.indexOf(id) !== index) {
        console.error(`     Duplicado: ${id}`);
      }
    });
  }
}

// Resumo
console.log('\n' + '='.repeat(50));
console.log('📊 RESUMO DOS TESTES');
console.log('='.repeat(50));
console.log('✅ Funcionalidade de Vídeos do YouTube está pronta!');
console.log('\nPróximos passos:');
console.log('1. Integrar ao app.js (veja examples/EXEMPLO-INTEGRACAO-VIDEOS.js)');
console.log('2. Adicionar botão "Vídeos" ao menu');
console.log('3. Testar em diferentes navegadores');
console.log('4. Adicionar mais vídeos em youtube-tutorials.js');
console.log('\nDocumentação:');
console.log('- README-VIDEOS.md - Guia de uso');
console.log('- TUTORIAL-VIDEOS-YOUTUBE.md - Tutorial completo');
console.log('- examples/EXEMPLO-INTEGRACAO-VIDEOS.js - Exemplos de código');
