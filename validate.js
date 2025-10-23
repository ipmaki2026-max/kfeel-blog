import fs from 'fs';
import path from 'path';
const requiredFiles = ['index.html', 'vite.config.js', 'tailwind.config.js', 'postcss.config.js', 'package.json', 'src/App.jsx', 'src/main.jsx'];
console.log('🧩 Validando estructura...');
let valid = true;
for (const file of requiredFiles) {
  const exists = fs.existsSync(path.join(process.cwd(), file));
  console.log(exists ? '✅ ' + file : '❌ Falta: ' + file);
  if (!exists) valid = false;
}
console.log(valid ? '🎉 Todo listo para K’feel Blog' : '⚠️ Faltan archivos.');