const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env');
const env = {};

if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, 'utf8')
    .split('\n')
    .forEach(line => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const idx = trimmed.indexOf('=');
      if (idx > 0) {
        const key = trimmed.substring(0, idx).trim();
        const val = trimmed.substring(idx + 1).trim();
        env[key] = val;
      }
    });
} else {
  console.warn('⚠️  No se encontró frontend/.env — usando valores por defecto');
}

// process.env tiene prioridad sobre .env (útil en Docker/CI)
const apiUrl = process.env.API_URL || env.API_URL || 'http://localhost:3000/api';
const n8nBotWebhook = process.env.N8N_BOT_WEBHOOK || env.N8N_BOT_WEBHOOK || '';

const content = `// Archivo generado automáticamente por set-env.js — no editar directamente
export const environment = {
  production: false,
  apiUrl: '${apiUrl}',
  n8nBotWebhook: '${n8nBotWebhook}',
};
`;

fs.writeFileSync(path.join(__dirname, 'src/environments/environment.ts'), content);
console.log('✅ environment.ts generado desde .env');
