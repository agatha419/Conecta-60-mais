'use strict';

const fs = require('node:fs');
const path = require('node:path');

const output = path.join(__dirname, 'hosting-public');

// Apenas copiar index.html
if (fs.existsSync(output)) {
  if (!fs.lstatSync(output).isDirectory()) throw new Error('hosting-public precisa ser uma pasta local.');
} else {
  fs.mkdirSync(output);
}

fs.mkdirSync(path.join(output, 'img'), { recursive: true });

// Copiar index.html
const indexSource = path.join(__dirname, 'index.html');
const indexTarget = path.join(output, 'index.html');
const html = fs.readFileSync(indexSource, 'utf8');
const marker = '<html lang="pt-BR">';
if (!html.includes(marker)) throw new Error('Não foi possível marcar o site como estático.');
fs.writeFileSync(indexTarget, html.replace(marker, '<html lang="pt-BR" data-static-hosting>'));
fs.copyFileSync(path.join(__dirname, 'auth.js'), path.join(output, 'auth.js'));

// Copiar imagens se existirem
const imagemSource = path.join(__dirname, 'img', 'grupo-conecta.png');
const imagemTarget = path.join(output, 'img', 'grupo-conecta.png');
if (fs.existsSync(imagemSource)) {
  fs.copyFileSync(imagemSource, imagemTarget);
}

console.log('Arquivos estáticos preparados em hosting-public.');

