'use strict';

const fs = require('node:fs');
const path = require('node:path');

const output = path.join(__dirname, 'hosting-public');
const files = [
  'index.html', 'home.html', 'tutoriais.html', 'assistente.html', 'conta.html', 'apresentacao.html',
  'styles.css', 'tutorials.js', 'safety-lessons.js', 'news-activity.js', 'catalog.js',
  'assistant.js', 'family.js', 'firebase.bundle.js', 'accessibility.js', 'app.js',
  'images/configuracoes.svg', 'images/tela.svg', 'images/letras.svg', 'images/situacao-ficticia.svg', 'images/senhas.svg', 'img/istockphoto-1413583709-612x612.jpg'
];
const allowed = new Set(files.map((file) => file.split('/').join(path.sep)));

function checkDirectory(directory, prefix = '') {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const relative = path.join(prefix, entry.name);
    if (entry.isDirectory() && (relative === 'images' || relative === 'img')) {
      checkDirectory(path.join(directory, entry.name), relative);
    } else if (!entry.isFile() || !allowed.has(relative)) {
      throw new Error(`Arquivo inesperado em hosting-public: ${relative}. Remova-o antes de publicar.`);
    }
  }
}

if (fs.existsSync(output)) {
  if (!fs.lstatSync(output).isDirectory()) throw new Error('hosting-public precisa ser uma pasta local.');
  checkDirectory(output);
} else {
  fs.mkdirSync(output);
}
fs.mkdirSync(path.join(output, 'images'), { recursive: true });
fs.mkdirSync(path.join(output, 'img'), { recursive: true });

for (const file of files) {
  const source = path.join(__dirname, file);
  const target = path.join(output, file);
  if (file === 'index.html') {
    const html = fs.readFileSync(source, 'utf8');
    const marker = '<html lang="pt-BR">';
    if (!html.includes(marker)) throw new Error('Não foi possível marcar o site como estático.');
    fs.writeFileSync(target, html.replace(marker, '<html lang="pt-BR" data-static-hosting>'));
  } else {
    fs.copyFileSync(source, target);
  }
}
console.log('Arquivos estáticos preparados em hosting-public.');
