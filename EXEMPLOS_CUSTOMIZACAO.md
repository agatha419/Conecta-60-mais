# EXEMPLOS DE CUSTOMIZAÇÃO - LANDING PAGE CONECTA 60+

## 1. Customizar Cores

### Exemplo: Mudar para tema verde

Edite `landing-styles.css`:

```css
:root {
    --primary-dark: #1b5e3f;      /* Verde escuro */
    --primary-light: #2ecc71;     /* Verde claro */
    --secondary-dark: #27ae60;    /* Verde médio */
    --secondary-light: #d5f4e6;   /* Verde muito claro */
    --bg-light: #ecf0f1;
    --bg-lighter: #f8f9fa;
    --white: #ffffff;
    --text-dark: #2c3e50;
    --text-light: #7f8c8d;
    --border-color: #bdc3c7;
    --radius: 8px;
    --radius-large: 12px;
}
```

---

## 2. Adicionar Vídeo do YouTube

### Adicionar na seção Banner

No `landing-page.html`, dentro de `.banner-content`:

```html
<div class="banner-video">
    <iframe 
        width="100%" 
        height="400" 
        src="https://www.youtube.com/embed/VIDEO_ID?rel=0" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
    </iframe>
</div>
```

E adicione ao CSS:

```css
.banner-video {
    width: 100%;
    max-width: 600px;
    aspect-ratio: 16/9;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(26, 90, 159, 0.2);
}

@media (max-width: 768px) {
    .banner-video {
        max-width: 100%;
        height: auto;
    }
}
```

---

## 3. Substituir Imagem do Banner

### Adicionar imagem local

```html
<!-- Encontre esta linha: -->
<img src="https://via.placeholder.com/600x400" alt="Pessoas 60+ interagindo">

<!-- E substitua por: -->
<img src="/images/pessoas-60-plus.jpg" alt="Pessoas 60+ interagindo em atividade social">
```

### Adicionar imagem com Lazy Loading

```html
<img 
    data-src="/images/pessoas-60-plus.jpg" 
    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'%3E%3Crect fill='%23e8f1f8'/%3E%3C/svg%3E"
    alt="Pessoas 60+ interagindo"
    class="lazy-image"
>
```

---

## 4. Customizar Depoimentos

### Adicionar novo depoimento

No HTML, encontre `.testimonials-grid` e adicione:

```html
<div class="testimonial-card">
    <div class="testimonial-stars">⭐⭐⭐⭐⭐</div>
    <p class="testimonial-text">
        "O Conecta 60+ mudou minha vida! Conheci pessoas incríveis e aprendi coisas novas."
    </p>
    <div class="testimonial-author">
        <div class="author-avatar">MR</div>
        <div>
            <strong>Maria Rosa</strong>
            <small>São Paulo, SP</small>
        </div>
    </div>
</div>
```

---

## 5. Customizar Estatísticas (Community)

### Mudar números

Encontre na seção `.community-stats`:

```html
<div class="stat-item">
    <div class="stat-number">5000</div>  <!-- Mude este número -->
    <div class="stat-label">Membros Ativos</div>
</div>
```

---

## 6. Adicionar novas questões ao FAQ

### Adicionar item de FAQ

No HTML, encontre `.faq-container` e adicione:

```html
<details class="faq-item">
    <summary class="faq-question">
        Como faço para participar de atividades?
    </summary>
    <div class="faq-answer">
        <p>
            Após se registrar no Conecta 60+, você terá acesso a um calendário 
            com todas as atividades disponíveis. Basta escolher as que mais 
            interessam e se inscrever!
        </p>
    </div>
</details>
```

---

## 7. Customizar Formulários

### Adicionar novo campo ao formulário de participação

No modal `#participarModal`, dentro de `.modal-form`:

```html
<div class="form-group">
    <input 
        type="text" 
        placeholder="Sua cidade" 
        name="city" 
        required 
        aria-label="Cidade"
    >
</div>
```

### Adicionar validação customizada no JavaScript

No `landing-script.js`, na função `validateField()`:

```javascript
// Adicione antes do return final:
if (field.name === 'city' && value.length < 3) {
    setFieldError(field, 'Digite uma cidade válida');
    return false;
}
```

---

## 8. Mudar Tipografia

### Usar fonte diferente

No `landing-styles.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Montserrat:wght@600;700&display=swap');

:root {
    --font-title: 'Montserrat', sans-serif;
    --font-body: 'Inter', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-title);
}

body {
    font-family: var(--font-body);
}
```

---

## 9. Adicionar Animação Customizada

### Exemplo: Adicionar animação de entrada para cards

No CSS:

```css
@keyframes bounceIn {
    0% {
        opacity: 0;
        transform: scale(0.8) translateY(20px);
    }
    50% {
        transform: scale(1.05);
    }
    100% {
        opacity: 1;
        transform: scale(1);
    }
}

.benefit-card {
    animation: bounceIn 0.6s ease-out;
}
```

---

## 10. Integrar com Google Analytics

### Adicionar tracking

No `landing-script.js`, dentro de `DOMContentLoaded`:

```javascript
// Google Analytics
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'GA_MEASUREMENT_ID');

// Rastrear cliques em botões
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', function() {
        gtag('event', 'button_click', {
            'button_text': this.textContent
        });
    });
});
```

E adicione no HTML (no `<head>`):

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 11. Adicionar Animação de Parallax (Avançado)

No `landing-script.js`:

```javascript
// Parallax effect para o banner
window.addEventListener('scroll', function() {
    const banner = document.querySelector('.banner');
    if (banner) {
        const scrolled = window.scrollY;
        banner.style.backgroundPositionY = (scrolled * 0.5) + 'px';
    }
});
```

E no CSS:

```css
.banner {
    background-image: url('sua-imagem.jpg');
    background-attachment: fixed;
    background-position: center;
    background-size: cover;
}

@media (prefers-reduced-motion: reduce) {
    .banner {
        background-attachment: scroll;
    }
}
```

---

## 12. Customizar Modal de Participação

### Mudar título e campos

No HTML, dentro `#participarModal`:

```html
<div class="modal-content">
    <span class="modal-close">&times;</span>
    <h2>Faça parte da comunidade Conecta 60+!</h2>
    <p>Preencha o formulário abaixo para se juntar a milhares de pessoas conectando-se.</p>
    
    <form class="modal-form">
        <div class="form-group">
            <input 
                type="text" 
                placeholder="Seu nome completo" 
                required
                aria-label="Nome completo"
            >
        </div>
        <!-- adicione outros campos -->
    </form>
</div>
```

---

## 13. Integração com Backend - Exemplo Node.js/Express

### Criar endpoint para receber formulário

```javascript
// server.js
const express = require('express');
const app = express();

app.use(express.json());

app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, phone, birthDate } = req.body;
        
        // Validar dados
        if (!name || !email || !phone) {
            return res.status(400).json({ 
                error: 'Dados incompletos' 
            });
        }
        
        // Salvar no banco de dados
        // await saveUser({ name, email, phone, birthDate });
        
        res.json({ 
            success: true, 
            message: 'Cadastro realizado com sucesso!' 
        });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao processar' });
    }
});

app.listen(3000, () => console.log('Servidor rodando'));
```

### Atualizar o JavaScript para chamar API

No `landing-script.js`, na função `handleFormSubmit()`:

```javascript
function handleFormSubmit(form) {
    // ... validação ...
    
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showMessage(form, data.message, 'success');
            form.reset();
        } else {
            showMessage(form, data.error, 'error');
        }
    })
    .catch(error => {
        showMessage(form, 'Erro ao enviar. Tente novamente.', 'error');
    });
}
```

---

## 14. Dark Mode (Tema Escuro)

### Adicionar toggle de dark mode

No HTML, adicione ao navbar:

```html
<button class="theme-toggle" aria-label="Alternar tema">
    <span class="theme-icon">🌙</span>
</button>
```

No CSS:

```css
html.dark-mode {
    --primary-dark: #5a9fd4;
    --bg-light: #1a1a1a;
    --bg-lighter: #242424;
    --text-dark: #f0f0f0;
    --text-light: #b0b0b0;
    --border-color: #444;
}

.theme-toggle {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
}
```

No JavaScript:

```javascript
const themeToggle = document.querySelector('.theme-toggle');
const html = document.documentElement;
const icon = themeToggle.querySelector('.theme-icon');

themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark-mode');
    icon.textContent = html.classList.contains('dark-mode') ? '☀️' : '🌙';
    
    // Salvar preferência
    localStorage.setItem('theme', html.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Restaurar preferência ao carregar
if (localStorage.getItem('theme') === 'dark') {
    html.classList.add('dark-mode');
    icon.textContent = '☀️';
}
```

---

## 15. PWA (Progressive Web App)

### Adicionar Manifest

Crie `manifest.json`:

```json
{
  "name": "Conecta 60+",
  "short_name": "Conecta60+",
  "description": "Conectando pessoas, experiências e possibilidades",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#1a5a9f",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

E adicione no HTML `<head>`:

```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#1a5a9f">
<meta name="apple-mobile-web-app-capable" content="yes">
```

---

## 📝 Notas Importantes

1. **Sempre faça backup** antes de fazer alterações grandes
2. **Teste em diferentes navegadores** após modificações
3. **Valide HTML** em [validator.w3.org](https://validator.w3.org)
4. **Teste acessibilidade** com ferramentas como axe DevTools
5. **Otimize imagens** antes de usar (use TinyPNG, ImageOptim)
6. **Teste em dispositivos móveis** reais quando possível

---

**Última atualização**: 2024
**Versão**: 1.0
