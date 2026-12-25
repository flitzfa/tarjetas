#!/usr/bin/env node
/**
 * Compila, valida y publica nuevas tarjetas digitales en GitHub Pages en un solo comando.
 * Uso: npm run publicar
 */
import { execSync } from 'node:child_process';

function run(cmd) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

try {
  run('npm run build');
  run('git add -A');
  const status = execSync('git status --porcelain', { encoding: 'utf-8' }).trim();
  if (!status) {
    console.log('\n✓ No hay cambios nuevos para publicar.');
    process.exit(0);
  }
  const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
  run(`git commit -m "chore: actualizar tarjetas (${stamp})"`);
  run('git push origin main');
  console.log('\n✓ Cambios subidos. En ~30 segundos quedan online en https://flitzfa.github.io/tarjetas/\n');
} catch (err) {
  console.error('\n✗ Falló la publicación:', err.message);
  process.exit(1);
}
