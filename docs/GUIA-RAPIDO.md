# 📖 Guia Rápido - Conecta 60+

## 🚀 Como Iniciar

### Opção 1: Usar Live Server (RECOMENDADO)
```powershell
# 1. Instalar live-server (uma única vez)
npm install -g live-server

# 2. Abrir a pasta do projeto
cd "C:\Users\almoxarifado\Desktop\conecta 60 mais"

# 3. Iniciar o servidor
live-server

# A página abrirá automaticamente em http://localhost:8080
# Qualquer alteração que você fizer será refletida automaticamente!
```

### Opção 2: Abrir Diretamente
```powershell
start "C:\Users\almoxarifado\Desktop\conecta 60 mais\home.html"
```

---

## 📁 Arquivos Criados

| Arquivo | Descrição |
|---------|-----------|
| `home.html` | Página inicial com apresentação do projeto |
| `tutoriais.html` | Galeria de tutoriais em vídeo |
| `assistente.html` | Chat com assistente de IA |
| `conta.html` | Perfil e gerenciamento da conta |
| `apresentacao.html` | Página com descrição completa do Conecta 60+ |

---

## 🎨 Estrutura do Projeto

### Barra Lateral (em todas as páginas)
- 🏠 **Início** → home.html
- 📚 **Tutoriais** → tutoriais.html
- 🤖 **Assistente IA** → assistente.html
- 👤 **Minha Conta** → conta.html

### Páginas

#### 1. HOME (home.html)
- Apresentação visual do Conecta 60+
- Seções sobre o projeto
- Cartas com oferecimentos
- Responsivo para mobile

#### 2. TUTORIAIS (tutoriais.html)
- **Integrado com youtube-tutorials.js**
- 5 tutoriais reais:
  - Como usar o WhatsApp
  - Criar e usar email
  - Protegendo suas senhas
  - Conhecendo o Facebook
  - Como procurar informações no Google

**Funcionalidades:**
- Filtrar por categoria
- Visualizar vídeos em modal
- Informações de dificuldade e duração
- Acesso direto ao YouTube

#### 3. ASSISTENTE DE IA (assistente.html)
- **Chat inteligente com 9 tópicos:**
  1. WhatsApp
  2. Segurança/Senha
  3. Videochamada
  4. Exercício/Saúde
  5. Dormir
  6. Amizades
  7. Email
  8. Facebook
  9. Google/Busca

**Funcionalidades:**
- 9 botões de perguntas rápidas
- Respostas personalizadas e bem formatadas
- Chat em tempo real
- Interface amigável

#### 4. MINHA CONTA (conta.html)
- **Perfil do usuário:**
  - Avatar
  - Estatísticas (tutoriais, certificados, amigos)
  - Informações pessoais

- **6 Seções de Gerenciamento:**
  1. 🔐 Segurança - Alterar senha
  2. 🔔 Notificações - Gerenciar preferências
  3. 📊 Meu Progresso - Ver certificados
  4. 👥 Conexões - Amigos
  5. ⚙️ Preferências - Tema, fonte, idioma
  6. ❓ Ajuda - Suporte

#### 5. APRESENTAÇÃO (apresentacao.html)
- Página longa com história completa do Conecta 60+
- Seções: Sobre, Objetivos, Oferecimentos, Para Quem
- Design responsivo

---

## ⚙️ Customizações Realizadas

### ✅ Tutoriais
- Integrados dados reais de `youtube-tutorials.js`
- Emojis automáticos por categoria
- Filtros funcionais
- Modal para visualizar vídeos

### ✅ Assistente
- 9 respostas personalizadas e detalhadas
- Formatação com quebras de linha e emojis
- Suporte a múltiplas palavras-chave
- Interface de chat responsiva

### ✅ Design
- Cores consistentes em todas as páginas
- Barra lateral fixa e responsiva
- Menu hamburger para mobile
- Acessibilidade (WCAG AA)

---

## 🎯 Próximas Etapas Sugeridas

1. **Backend para Tutoriais:**
   - Conectar a um banco de dados
   - Adicionar mais tutoriais
   - Salvardados de progresso

2. **Backend para Assistente:**
   - Integrar com API de IA real (ChatGPT, etc)
   - Salvar histórico de conversas
   - Adicionar mais domínios

3. **Backend para Conta:**
   - Autenticação real
   - Salvar dados do usuário
   - Upload de avatar

4. **Banco de Dados:**
   - Firebase, MongoDB, ou PostgreSQL
   - Tabelas: users, tutorials, conversations

5. **Deploy:**
   - Vercel, Netlify, ou Firebase Hosting
   - Domínio customizado

---

## 📱 Responsividade

Todas as páginas foram testadas para:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1023px)
- ✅ Mobile (< 768px)

No mobile, a barra lateral se torna um menu hamburger que aparece quando clicado.

---

## ♿ Acessibilidade

- Contrastes WCAG AA
- Navegação por teclado
- Tamanhos de fonte grandes
- Semântica HTML correta
- Suporte a leitores de tela

---

## 🔧 Como Editar

### Mudar Cores
Procure por `:root` no CSS de qualquer página:
```css
:root {
    --primary-blue: #0066cc;
    --light-blue: #e8f4ff;
    --accent-green: #2d9d78;
}
```

### Adicionar Tutoriais
Edite `youtube-tutorials.js`:
```javascript
{
    id: 'novo-tutorial',
    title: 'Título do Tutorial',
    description: 'Descrição',
    category: 'Comunicação',
    difficulty: 'Fácil',
    duration: '10:00',
    youtubeVideoId: 'VIDEO_ID',
    thumbnail: 'URL_DA_IMAGEM'
}
```

### Adicionar Respostas no Assistente
Edite o objeto `respostas` em `assistente.html`:
```javascript
const respostas = {
    'palavra-chave': 'Sua resposta aqui...',
};
```

---

## 📞 Suporte

Se tiver dúvidas:
1. Verifique se o live-server está rodando
2. Limpe o cache do navegador (Ctrl+Shift+R)
3. Abra o console (F12) para ver erros

---

**Conecta 60+ - Conectando pessoas, experiências e possibilidades!** 🌟
