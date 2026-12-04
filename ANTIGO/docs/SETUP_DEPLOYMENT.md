# 🚀 GUIA DE SETUP E DEPLOYMENT - LANDING PAGE CONECTA 60+

## 1. SETUP INICIAL - LOCAL

### 1.1 Verificar Arquivos

```bash
# Windows - PowerShell
$files = @(
    "landing-page.html",
    "landing-styles.css", 
    "landing-script.js",
    "LANDING_PAGE_GUIA.md",
    "EXEMPLOS_CUSTOMIZACAO.md"
)

foreach ($file in $files) {
    if (Test-Path $file) { Write-Host "✓ $file" } 
    else { Write-Host "✗ $file FALTA" }
}
```

### 1.2 Testar Localmente

```bash
# Opção 1: Abrir arquivo direto
start landing-page.html

# Opção 2: Usar Python server
python -m http.server 8000
# Acesse: http://localhost:8000/landing-page.html

# Opção 3: Usar Node.js (http-server)
npm install -g http-server
http-server
# Acesse: http://localhost:8080/landing-page.html
```

### 1.3 Customizar Conteúdo

Edite em `landing-page.html`:

```html
<!-- Mudar título página -->
<title>Conecta 60+ - Conectando pessoas, experiências e possibilidades</title>

<!-- Mudar logo -->
<img src="SEU_LOGO.png" alt="Conecta 60+" class="logo-mark">

<!-- Mudar descrição -->
<meta name="description" content="Sua descrição aqui">

<!-- Mudar imagem banner -->
<img src="SEU_BANNER.jpg" alt="Pessoas 60+ conectadas">
```

---

## 2. OTIMIZAÇÃO PRÉ-DEPLOYMENT

### 2.1 Minificar CSS

```bash
# Usar online: https://cssminifier.com/
# Ou usar Node.js:
npm install -g cssnano-cli
cssnano landing-styles.css -o landing-styles.min.css
```

### 2.2 Minificar JavaScript

```bash
# Usar online: https://jscompress.com/
# Ou usar Node.js:
npm install -g terser
terser landing-script.js -o landing-script.min.js
```

### 2.3 Otimizar Imagens

```bash
# TinyPNG (online): https://tinypng.com/
# ImageOptim (Mac): https://imageoptim.com/
# PNGQuant (CLI):
pngquant 256 image.png

# WebP converter:
cwebp image.jpg -o image.webp
```

### 2.4 Verificar Performance

```
Google Lighthouse:
1. Abra DevTools (F12)
2. Clique em "Lighthouse"
3. Clique "Analyze page load"
4. Vise scores 90+

PageSpeed Insights:
1. Vá para: https://pagespeed.web.dev/
2. Coloque URL do site
3. Analise recomendações
```

---

## 3. DEPLOY - GITHUB PAGES (Gratuito)

### 3.1 Preparar Repositório

```bash
cd seu-projeto
git init
git add landing-page.html landing-styles.css landing-script.js
git commit -m "Add landing page"
```

### 3.2 Enviar para GitHub

```bash
# Criar repositório no GitHub
# Depois:
git remote add origin https://github.com/seu-usuario/conecta-60-mais.git
git branch -M main
git push -u origin main
```

### 3.3 Habilitar GitHub Pages

1. Vá para: `https://github.com/seu-usuario/conecta-60-mais`
2. Clique em "Settings"
3. No menu lateral, clique "Pages"
4. Em "Source", selecione "main branch"
5. Clique "Save"
6. Sua página estará em: `https://seu-usuario.github.io/conecta-60-mais/`

---

## 4. DEPLOY - VERCEL (Recomendado)

### 4.1 Instalar Vercel CLI

```bash
npm install -g vercel
```

### 4.2 Login

```bash
vercel login
# Escolha o método (GitHub, GitLab, etc)
```

### 4.3 Deploy

```bash
cd seu-projeto-conecta-60-mais

# Deploy para staging
vercel

# Deploy para produção
vercel --prod
```

### 4.4 Configurar Domínio

```bash
# No dashboard Vercel:
# 1. Clique no projeto
# 2. Vá para "Settings" > "Domains"
# 3. Adicione seu domínio
# 4. Siga instruções de DNS
```

---

## 5. DEPLOY - NETLIFY

### 5.1 Instalar Netlify CLI

```bash
npm install -g netlify-cli
```

### 5.2 Login

```bash
netlify login
```

### 5.3 Deploy

```bash
cd seu-projeto-conecta-60-mais

# Deploy para staging
netlify deploy

# Deploy para produção
netlify deploy --prod
```

### 5.4 Conectar com GitHub

1. Vá para: https://app.netlify.com
2. Clique "New site from Git"
3. Selecione "GitHub"
4. Escolha repositório
5. Configure build settings (se necessário)
6. Clique "Deploy"

---

## 6. DEPLOY - SERVIDOR PRÓPRIO

### 6.1 Preparar Servidor

```bash
# SSH no servidor
ssh usuario@seu-dominio.com

# Criar pasta para projeto
mkdir -p /var/www/conecta-60-mais
cd /var/www/conecta-60-mais
```

### 6.2 Enviar Arquivos

```bash
# Usando SCP
scp landing-page.html usuario@seu-dominio.com:/var/www/conecta-60-mais/
scp landing-styles.css usuario@seu-dominio.com:/var/www/conecta-60-mais/
scp landing-script.js usuario@seu-dominio.com:/var/www/conecta-60-mais/

# Ou usar FTP/SFTP
# FileZilla, WinSCP, etc
```

### 6.3 Configurar Nginx

```nginx
# /etc/nginx/sites-available/conecta-60-mais

server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;
    
    root /var/www/conecta-60-mais;
    index landing-page.html;
    
    location / {
        try_files $uri $uri/ =404;
    }
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css text/javascript 
               application/javascript application/json;
    
    # Cache headers
    location ~* \.(css|js|jpg|jpeg|png|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 6.4 Habilitar SSL

```bash
# Usar Let's Encrypt
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d seu-dominio.com -d www.seu-dominio.com
```

### 6.5 Reiniciar Nginx

```bash
sudo systemctl restart nginx
sudo systemctl enable nginx
```

---

## 7. CONFIGURAR DOMÍNIO

### 7.1 Registrar Domínio

Opções populares:
- GoDaddy (godaddy.com)
- Namecheap (namecheap.com)
- Google Domains (domains.google)
- Registro.br (registro.br) - Brasil

### 7.2 Configurar DNS

Exemplo com Vercel:
```
Vá para registrador do domínio
Mude name servers para:
  - ns1.vercel-dns.com
  - ns2.vercel-dns.com
```

Exemplo com servidor próprio:
```
Adicione record A:
  - Domain: seu-dominio.com
  - Type: A
  - Value: IP_DO_SERVIDOR
  
Adicione record CNAME (www):
  - Domain: www
  - Type: CNAME
  - Value: seu-dominio.com
```

---

## 8. PÓS-DEPLOYMENT

### 8.1 Testar Prod

```
Verificação manual:
✓ Abrir site em navegador
✓ Testar todos os links
✓ Testar formulários
✓ Testar menu mobile
✓ Verificar imagens carregam
✓ Testar em outro dispositivo
✓ Testar em outro navegador
```

### 8.2 Configurar Analytics

#### Google Analytics

```html
<!-- Adicione em landing-page.html antes de </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
</script>
```

Depois:
1. Vá para: https://analytics.google.com
2. Crie novo projeto
3. Adicione "Web"
4. Configure seu domínio
5. Copie ID de rastreamento (G-XXXXXXX)
6. Cole no HTML

#### Facebook Pixel

```html
<!-- Adicione antes de </head> -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  // ... código completo do pixel
}
</script>
<noscript>
  <img height="1" width="1" style="display:none"
       src="https://www.facebook.com/tr?id=SEU_PIXEL_ID"/>
</noscript>
```

### 8.3 Google Search Console

```
1. Vá para: https://search.google.com/search-console
2. Clique "URL prefix"
3. Digite seu domínio
4. Verifique propriedade (escolha método)
5. Envie sitemap (criar em: https://www.xml-sitemaps.com)
6. Aguarde indexação
```

### 8.4 Configurar Email de Contato

#### Usar Formspree

```html
<!-- Mudar action do form em landing-page.html -->
<form action="https://formspree.io/f/FORM_ID" method="POST">
    <!-- campos do form -->
</form>
```

Setup:
1. Vá para: https://formspree.io
2. Crie conta
3. Crie novo form
4. Copie ID do form
5. Substitua FORM_ID no HTML

#### Usar Backend Próprio

```bash
# Criar arquivo config.js
module.exports = {
  API_URL: 'https://seu-dominio.com/api',
  EMAIL_TO: 'seu-email@gmail.com'
}
```

---

## 9. MONITORAMENTO

### 9.1 Uptime Monitoring

Usar serviços:
- UptimeRobot (grátis): https://uptimerobot.com
- Pingdom: https://www.pingdom.com
- StatusPage: https://www.statuspage.io

```
Setup UptimeRobot:
1. Crie conta
2. Clique "New Monitor"
3. Selecione "HTTP(s)"
4. Digite URL: https://seu-dominio.com
5. Configure alertas por email
```

### 9.2 Performance Monitoring

```
Usar:
- Google Lighthouse (mensal)
- Sentry (erros JavaScript)
- DataDog (logs)
- New Relic (APM)
```

### 9.3 Backup

```bash
# Backup automático
# Usando cron no servidor
0 2 * * * tar -czf /backups/site-$(date +\%Y\%m\%d).tar.gz /var/www/conecta-60-mais/

# Ou usar serviço cloud
# AWS S3, Google Cloud Storage, etc
```

---

## 10. TROUBLESHOOTING

### Problema: Página branca

```
Solução:
1. Abra DevTools (F12)
2. Clique em "Console"
3. Procure por erros
4. Verifique se CSS/JS carregaram
5. Verifique paths dos arquivos
```

### Problema: Imagens não carregam

```
Solução:
1. Verifique se arquivo existe
2. Verifique path (relativo ou absoluto)
3. Verifique permissões do arquivo
4. Tente URL completa: https://seu-dominio.com/image.jpg
5. Verifique CORS se imagem de outro domínio
```

### Problema: Formulário não funciona

```
Solução:
1. Verifique console para erros
2. Teste com backend/formspree
3. Verifique se método POST está configurado
4. Teste em outro navegador
5. Verifique CORS do backend
```

### Problema: Navegador mostra certificado inválido

```
Solução:
1. Espere propagação de DNS (até 24h)
2. Renove certificado SSL: certbot renew
3. Verifique configuração de SSL no Nginx
4. Teste em incógnito (limpar cache)
```

### Problema: Site lento

```
Solução:
1. Execute Lighthouse
2. Comprima imagens
3. Minifique CSS/JS
4. Habilite caching
5. Use CDN para recursos
6. Verifique banco de dados (se houver)
7. Monitore servidor (CPU, RAM, disco)
```

---

## 11. CHECKLIST DE DEPLOYMENT

```
Antes de Deploy:
☐ Testar localmente em múltiplos navegadores
☐ Testar responsividade em mobile
☐ Verificar console sem erros
☐ Otimizar imagens
☐ Minificar CSS/JS
☐ Revisar conteúdo (spelling)
☐ Testar todos os links
☐ Testar formulários
☐ Testar modal
☐ Validar HTML (validator.w3.org)
☐ Validar CSS (jigsaw.w3.org/css-validator)

Deploy:
☐ Escolher plataforma (Vercel, Netlify, etc)
☐ Enviar arquivos
☐ Configurar domínio
☐ Configurar SSL/HTTPS
☐ Testar em produção
☐ Configurar analytics
☐ Configurar backups
☐ Configurar monitoramento

Pós-Deploy:
☐ Verificar site está acessível
☐ Verificar certificado SSL
☐ Verificar performance (Lighthouse)
☐ Verificar acessibilidade
☐ Verificar email de contato
☐ Verificar analytics funcionando
☐ Comunicar ao cliente/stakeholders
☐ Monitorar por 24h
```

---

## 12. ATUALIZAÇÃO FUTURA

Para atualizar a página:

```bash
# 1. Fazer edições localmente
# Editar landing-page.html, landing-styles.css, landing-script.js

# 2. Testar localmente
# Abrir em navegador, testar funcionalidades

# 3. Enviar para repositório
git add .
git commit -m "Descrição das mudanças"
git push

# 4. Aguardar deploy automático
# (Vercel/Netlify fazem deploy automático ao push)
```

---

## 📞 SUPORTE

**Problemas com Vercel?**
- Docs: https://vercel.com/docs
- Support: https://vercel.com/support

**Problemas com Netlify?**
- Docs: https://docs.netlify.com
- Support: https://www.netlify.com/support/

**Problemas com SSL?**
- Let's Encrypt: https://letsencrypt.org/
- Certbot: https://certbot.eff.org/

**Problemas com DNS?**
- Whatsmydns: https://whatsmydns.net/
- MXToolbox: https://mxtoolbox.com/

---

**Versão**: 1.0
**Última atualização**: Dezembro 2024
**Status**: ✅ Pronto para Deploy
