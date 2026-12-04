# GUIA DA LANDING PAGE - CONECTA 60+

## 📋 Visão Geral

A landing page do projeto **CONECTA 60+** é uma página moderna, acolhedora e responsiva desenvolvida para apresentar o projeto ao público 60+.

**Arquivos principais:**
- `landing-page.html` - Estrutura HTML da página
- `landing-styles.css` - Estilos CSS completos
- `landing-script.js` - Funcionalidades JavaScript

---

## 🎨 Identidade Visual

### Paleta de Cores
- **Azul Primário Escuro**: `#1a5a9f` - Usado em títulos, botões primários e destaque
- **Azul Primário Claro**: `#3d7ec4` - Usado em hover, borders, destaques suaves
- **Branco**: `#ffffff` - Fundo principal
- **Cinza Claro**: `#e8f1f8` - Fundos alternativos, cards
- **Cinza Mais Claro**: `#f5f8fb` - Backgrounds suaves
- **Texto Escuro**: `#2c3e50` - Texto principal
- **Texto Claro**: `#7f8c8d` - Texto secundário

### Tipografia
- **Títulos**: Fonte `Manrope` (bold, 700)
- **Corpo**: Fonte `DM Sans` (regular, 400)
- **Tamanho mínimo**: 16px (acessibilidade para 60+)

### Componentes
- **Botões**: Cantos arredondados (20px), altura mínima 48px, hover com efeito de elevação
- **Cards**: Bordas suaves (12px), sombras ao hover
- **Ícones**: Intuitivos, cores consistentes com a paleta

---

## 📱 Responsividade

A página é totalmente responsiva com breakpoints:

| Breakpoint | Tamanho | Descrição |
|-----------|---------|-----------|
| Desktop | > 1024px | Layout completo com múltiplas colunas |
| Tablet | 768px - 1024px | 2 colunas, fontes menores |
| Mobile | < 768px | 1 coluna, menu hamburger |
| Pequeno | < 480px | Otimizado para telas pequenas |

---

## 🏗️ Estrutura da Página

### 1. NAVBAR (Cabeçalho)
- Logo e nome "CONECTA 60+"
- Menu de navegação responsivo
- Botão "Quero Participar" (CTA principal)
- Menu hamburger em dispositivos móveis

**Navegação:**
- Início
- Sobre o Projeto
- Atividades
- Comunidade
- Contato

### 2. BANNER PRINCIPAL
- Imagem acolhedora de pessoas 60+ (substitua conforme necessário)
- Título: "Depois dos 60, novas conexões e possibilidades!"
- Subtítulo explicativo
- 2 botões CTA:
  - "Conheça o Conecta 60+" (link para seção about)
  - "Faça parte dessa comunidade" (abre modal de participação)

### 3. SEÇÃO: O QUE É O CONECTA 60+?
- Texto descritivo do projeto
- Alinhamento com missão e valores
- Design acolhedor e bem estruturado

### 4. SEÇÃO: BENEFÍCIOS
Grid com 4 cards destacando:
- 🎯 Conexão Social
- 📚 Aprendizado Digital
- 🤝 Inclusão Comunitária
- ✨ Envelhecimento Ativo

### 5. SEÇÃO: FUNCIONALIDADES
Cards com ícones e descrições:
- 💬 Chat e Mensagens
- 📺 Videochamadas
- 📰 Notícias e Conteúdo
- 🎓 Cursos e Tutoriais

### 6. DEPOIMENTOS
Carrossel/grid com testimoniais de usuários (com estrelas de avaliação)

### 7. COMUNIDADE
Estatísticas de engajamento:
- Número de membros
- Conexões realizadas
- Atividades compartilhadas
- CTA para participar

### 8. FAQ (Perguntas Frequentes)
Seção com accordion:
- Quem pode participar?
- Como me registrar?
- É seguro compartilhar dados?
- Como reportar problemas?
- Há custo para participar?

### 9. CONTATO
- Informações de contato (email, telefone, endereço)
- Formulário de contato
- Horário de funcionamento
- Links para redes sociais

### 10. FOOTER
- Links rápidos
- Redes sociais
- Políticas (privacidade, termos)
- Copyright

---

## 🔧 Funcionalidades JavaScript

### Menu Mobile Toggle
- Abre/fecha menu em dispositivos móveis
- Ícone muda de ☰ para ✕
- Fecha automaticamente ao clicar em um link

### Modal - "Quero Participar"
- Abre ao clicar em qualquer botão com `data-modal="participar"`
- Fecha com botão X, ESC ou clicando fora
- Foco automático no primeiro campo (acessibilidade)

### Validação de Formulários
- Validação de campos obrigatórios
- Validação de email
- Validação de telefone (formato: (11) 9xxxx-xxxx)
- Validação de data de nascimento (60+ anos)
- Mensagens de erro contextuais

### Smooth Scroll
- Links com `#section-id` fazem scroll suave
- Comportamento nativo melhorado

### Animações ao Scroll
- Cards e elementos animam ao entrar na viewport
- Efeito fade-in + slide-up
- Configurável via IntersectionObserver

### Contador Animado
- Números de estatísticas animam quando visíveis
- Incremento suave de 0 ao valor final

### Lazy Loading
- Imagens carregam sob demanda (data-src)
- Melhora performance em conexões lentas

### Botão Scroll to Top
- Aparece após rolar 300px
- Scrolls suave até o topo
- Hover com scale animation

---

## 📝 Como Customizar

### Mudar Cores
Edite as variáveis CSS em `landing-styles.css`:
```css
:root {
    --primary-dark: #1a5a9f;
    --primary-light: #3d7ec4;
    /* ... outras cores ... */
}
```

### Adicionar Imagens
1. Substitua `src` ou `data-src` em `<img>` tags
2. Use `data-src` para lazy loading
3. Sempre inclua `alt` descritivo

### Customizar Textos
Edite direto no HTML em `landing-page.html`:
- Títulos, subtítulos
- Descrições
- Depoimentos
- FAQ

### Mudar Fonte
Em `landing-styles.css`, altere:
```css
@import url('https://fonts.googleapis.com/css2?family=SuaFonte:wght@400;700&display=swap');

:root {
    --font-title: 'SuaFonte', sans-serif;
    --font-body: 'SuaFonte', sans-serif;
}
```

### Adicionar Seções
1. Crie a estrutura HTML
2. Adicione ID único (`id="secao-nova"`)
3. Estilize no CSS
4. Adicione link no navbar

---

## ♿ Acessibilidade

### Já Implementado
✅ Atributos ARIA (aria-label, aria-hidden, role)
✅ Alt text em todas as imagens
✅ Contraste de cores adequado
✅ Tamanho mínimo de texto: 16px
✅ Touch targets mínimos: 44x44px
✅ Suporte a keyboard navigation
✅ Suporte a leitores de tela
✅ Respeitam preferências de motion

### Dicas Adicionais
- Mantenha textos claros e simples
- Use bom contraste em todos os elementos
- Teste com leitores de tela (NVDA, JAWS)
- Teste navegação apenas com teclado (Tab, Enter, Escape)

---

## 📊 Validação e Testes

### Checklist de Validação
- [ ] Todos os links funcionam
- [ ] Responsividade em diferentes tamanhos
- [ ] Formulários validam corretamente
- [ ] Modal abre e fecha
- [ ] Animações são suaves
- [ ] Imagens carregam corretamente
- [ ] Acessibilidade (teclado, leitores)

### Teste de Dispositivos
- Desktop (1920x1080, 1366x768)
- Tablet (768x1024, 834x1112)
- Mobile (375x667, 414x896)

### Browsers Testados
- Chrome/Edge (88+)
- Firefox (87+)
- Safari (14+)
- Mobile Safari (iOS)
- Chrome Mobile

---

## 🚀 Integração com Projeto

### Conexão com Backend
Para integrar formulários com servidor:

1. **Formulário de Participação**
   ```javascript
   // No landing-script.js, substitua o simular envio por:
   fetch('/api/signup', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData)
   })
   ```

2. **Formulário de Contato**
   ```javascript
   // Similar, POST para /api/contact
   ```

### Upload de Imagens
Substitua os paths das imagens:
```html
<!-- De: -->
<img src="https://via.placeholder.com/600x400" alt="...">

<!-- Para: -->
<img src="/images/people-60plus.jpg" alt="...">
```

---

## 🔐 Segurança

### Validação
✅ Validação frontend (já implementada)
✅ **IMPORTANTE**: Sempre validar também no backend

### CSRF
Se usar formulários com envio real:
```html
<input type="hidden" name="csrf_token" value="...">
```

### XSS Prevention
- HTML sanitizado
- Dados de usuário escapados antes de exibir

### GDPR/Privacidade
- Inclua política de privacidade
- Obtenha consentimento explícito
- Link em footer já preparado

---

## 📈 Performance

### Otimizações Implementadas
✅ CSS crítico inline
✅ Lazy loading de imagens
✅ Minificação pronta (use build tool)
✅ Smooth scroll nativo
✅ IntersectionObserver para animações

### Melhorias Futuras
- [ ] Minificar CSS/JS
- [ ] Gzip compression
- [ ] CDN para recursos
- [ ] Service Worker (PWA)
- [ ] WebP para imagens

---

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique o console do navegador (F12)
2. Teste em outro browser
3. Verifique paths de arquivos
4. Consulte a documentação do projeto

---

## 📄 Licença e Créditos

Landing page desenvolvida para **CONECTA 60+**

Design: Moderno, Acolhedor, Responsivo
Fonts: Google Fonts (Manrope, DM Sans)
Icons: Usadas emojis nativos por acessibilidade

---

**Última atualização**: 2024
**Versão**: 1.0
