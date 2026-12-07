// Bí mật (DATABASE_URL) KHÔNG để trong git: đọc từ file .env cạnh file này
// (/var/www/ttport/QD209/.env, chmod 600, không commit — .gitignore đã có .env*).
// Thiếu file / thiếu khoá ⇒ dừng ngay, không để app rơi về chuỗi kết nối mặc định.
const fs = require('fs');
const path = require('path');

function readEnvFile(file) {
  const out = {};
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

const envFile = path.join(__dirname, '.env');
const secrets = readEnvFile(envFile);
if (!secrets.DATABASE_URL) {
  throw new Error(`Thiếu DATABASE_URL trong ${envFile}`);
}

module.exports = {
  apps: [{
    name: 'qd209',
    script: 'backend/server.ts',
    interpreter: 'node',
    interpreter_args: '--import tsx',
    cwd: '/var/www/ttport/QD209',
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      TZ: 'Asia/Ho_Chi_Minh',
      PORT: 3000,
      DATABASE_URL: secrets.DATABASE_URL,
    },
    max_memory_restart: '512M',
    instances: 1,
    autorestart: true,
    watch: false,
  }]
};
