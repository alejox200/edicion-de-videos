import { test, expect } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
import { performance } from 'node:perf_hooks';
const guion = JSON.parse(await readFile(new URL('./guion.json', import.meta.url), 'utf8'));
const grabar = process.env.RECORD === '1';

test('recorrido ficticio: crear una tarea y comprobar el resultado', async ({ page, context }, info) => {
  const errores = [];
  const destinos = [];
  page.on('pageerror', e => errores.push(e.message));
  await context.route('**/*', async ruta => {
    destinos.push(ruta.request().url());
    await ruta.abort();
  });
  // Este ejemplo autónomo no representa una aplicación de terceros.
  await page.setContent(`<!doctype html><html lang="es"><meta charset="UTF-8"><title>Agenda de demostración</title>
    <style>body{font:24px Arial;margin:80px;background:#f3f4f6;color:#111}main{max-width:1000px;margin:auto;padding:48px;background:white}input,button{font:inherit;padding:16px}button{background:#111;color:white}#leyenda{position:fixed;bottom:40px;left:10%;width:80%;box-sizing:border-box;background:#111;color:white;padding:24px;text-align:center;pointer-events:none}#estado{color:#166534}</style>
    <main><p>DATOS FICTICIOS</p><h1>Agenda de demostración</h1><form><label for="tarea">Nombre de la tarea</label><p><input id="tarea" required><button>Guardar</button></p></form><p id="estado" role="status"></p><ul aria-label="Tareas"></ul></main><div id="leyenda" hidden></div>
    <script>document.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const li=document.createElement('li');li.textContent=document.querySelector('input').value;document.querySelector('ul').append(li);document.querySelector('#estado').textContent='Guardado';});</script></html>`);
  const inicio = performance.now();
  const tiempos = [];
  async function paso(i, accion) {
    const p = guion[i];
    const desde = (performance.now() - inicio) / 1000;
    if (grabar) await page.locator('#leyenda').evaluate((n,t) => { n.hidden=false; n.textContent=t; }, p.texto);
    await test.step(p.capitulo, accion);
    // La pausa editorial se añade solo a la grabación; nunca sustituye una aserción.
    if (grabar) await page.waitForTimeout(4500);
    tiempos.push({ ...p, inicio: desde, fin: (performance.now() - inicio) / 1000 });
  }
  await paso(0, async () => expect(page.getByRole('heading', { name: 'Agenda de demostración' })).toBeVisible());
  await paso(1, async () => {
    await page.getByLabel('Nombre de la tarea').fill('Preparar una reunión');
    await page.getByRole('button', { name: 'Guardar', exact: true }).click();
    await expect(page.getByRole('status')).toHaveText('Guardado');
  });
  await paso(2, async () => expect(page.getByRole('list', { name: 'Tareas' }).getByRole('listitem')).toHaveText('Preparar una reunión'));
  expect(errores).toEqual([]);
  expect(destinos).toEqual([]);
  await writeFile(info.outputPath('verificacion.json'), JSON.stringify({ aprobado:true, grabado:grabar, pasos:tiempos, errores, destinos },null,2));
});
