'use strict';

const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');
const fs = require('node:fs');

async function main() {
  const username = process.env.ADMIN_USERNAME || '';
  const password = process.env.ADMIN_PASSWORD || '';
  if (!/^[a-z0-9._-]{3,64}$/.test(username) || password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) throw new Error('Defina ADMIN_USERNAME e uma ADMIN_PASSWORD com pelo menos 12 caracteres e no máximo 72 bytes.');
  const host = process.env.DB_HOST || '127.0.0.1';
  if (!['127.0.0.1', 'localhost', '::1'].includes(host) && !process.env.DB_TLS_CA) throw new Error('Conexões remotas ao banco exigem DB_TLS_CA.');
  const connection = await mysql.createConnection({ host, port: Number(process.env.DB_PORT || 3306), user: process.env.DB_USER || 'conecta', password: process.env.DB_PASSWORD || '', database: process.env.DB_NAME || 'conecta60', ...(process.env.DB_TLS_CA ? { ssl: { ca: fs.readFileSync(process.env.DB_TLS_CA), rejectUnauthorized: true } } : {}) });
  try {
    await connection.execute('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)', [username, await bcrypt.hash(password, 12)]);
    console.log('Conta administrativa criada.');
  } finally { await connection.end(); }
}
main().catch((error) => { console.error(error.code === 'ER_DUP_ENTRY' ? 'Este administrador já existe.' : error.message); process.exitCode = 1; });