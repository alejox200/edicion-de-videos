# Crear y editar videos con una IA

Guía en español para que un agente pueda grabar aplicaciones, editar material existente o crear videos animados. Incluye una skill propia, dependencias fijadas y un ejemplo ficticio ejecutable. Cada proyecto se trabaja con sus propios objetivos y recursos.

## Qué puedes pedir

| Necesidad | Flujo | Herramientas |
|---|---|---|
| Tutorial o demostración de una app | Guion → recorrido verificado → captura → edición | Playwright + FFmpeg; voz opcional |
| Videoblog, entrevista o material que tú grabaste | Selección de tomas → montaje → audio/color → entrega | FFmpeg; transcripción opcional |
| Reel, Short o video promocional | Selección/guion → montaje vertical → títulos/subtítulos | FFmpeg y, si hay animación, Remotion |
| Explicación animada, gráficos o presentación en movimiento | Guion visual → composición → animación → render | Remotion; voz opcional |
| Curso o capacitación | Capítulos → escenas → montaje → revisión | Combinar las herramientas necesarias |

**Editar no exige generar una voz.** Si el material ya tiene tu voz, se conserva y se mejora. Playwright solo hace falta para capturar una web. Remotion solo hace falta si se elige componer o animar con React. La animación de personajes o 3D avanzada puede requerir Blender u otras herramientas: no está implementada por este starter.

## Inicio para otra IA

Abre este repositorio como proyecto y entrega este mensaje al agente:

> Lee README.md, AGENTS.md y .agents/skills/crear-editar-videos/SKILL.md. Quiero crear o editar un video. Primero identifica si se trata de una captura de app, edición de material existente o animación. Revisa los recursos que te entregue y propón un guion o montaje breve, con formato, duración, audio y entregables. Instala solo lo necesario según los permisos de tu entorno. Conserva mis originales y trabaja en trabajo/; entrega en salidas/. No publiques material. Comprueba el resultado y distingue las pruebas ejecutadas de las pendientes.

Añade el público, propósito, destino, duración deseada, material disponible y estilo. Si solo deseas un corte sencillo, basta con indicar el archivo y los segundos a conservar.

## Dependencias y skills en un solo lugar

### Programas y paquetes

| Componente | Versión/base | Para qué se instala | Obligatorio |
|---|---|---|---|
| Git | Versión mantenida | Clonar este repositorio | Para clonar |
| Node.js + npm | Node 22+ | Ejemplo Playwright, proyectos Remotion e instaladores `npx` de skills | Captura/animación o instalación con `npx` |
| Python | 3.10+ | Skill FFmpeg y script de narración | Edición con esa skill/narración |
| FFmpeg + ffprobe | 6.1+ para ffmpeg-skill | Edición, inspección de audio/video, exportación | Edición |
| `@playwright/test` | 1.65.2, fijada en package-lock.json | Recorridos y grabación del navegador | Captura web |
| Chromium de Playwright | El correspondiente al paquete instalado | Ejecutar la captura | Captura web |
| `edge-tts` | 7.4.2, fijada en requirements.txt | Narración sintética por escenas | Opcional |
| Remotion y React | Los resueltos por el generador; conservar su lockfile | Animación y composición editable | Opcional |
| Fuentes de marca | Aportadas para el trabajo | Evitar sustituciones tipográficas | Según el diseño |
| Transcriptor local, por ejemplo Whisper | Elegir e instalar aparte | Obtener subtítulos de voz grabada | Opcional |

No se incluyen ejecutables, navegadores, modelos de transcripción ni paquetes instalados. Las dependencias de sistema, las skills externas y los modelos no quedan fijados por package-lock.json; registra sus versiones en cada trabajo si necesitas reproducibilidad exacta.

### Skills

| Skill | Función | Instalación o lectura |
|---|---|---|
| `crear-editar-videos` | Coordina guion, demostración aislada, captura y revisión; enruta edición y animación | Incluida en [.agents/skills/crear-editar-videos/SKILL.md](.agents/skills/crear-editar-videos/SKILL.md) |
| `ffmpeg-skill` | Cortes, montaje, subtítulos, audio, encuadre y exportación | [Fuente oficial](https://github.com/kajisho5/ffmpeg-skill); ejecutar `npx ffmpeg-skill` y seleccionar el agente |
| `remotion-best-practices` y skills de Remotion | Composiciones, animaciones, Studio y render | [Guía oficial](https://www.remotion.dev/docs/agents/skills); `npx skills add remotion-dev/skills` |

No se redistribuyen las skills de terceros: se instalan desde sus mantenedores, conservando sus licencias. Instalar una skill no instala automáticamente FFmpeg, Python, Chromium o Remotion.

Los agentes que descubren `.agents/skills` pueden encontrar la skill incluida. Si tu cliente no usa esa ruta, indícale que lea el archivo directamente o copia **solo esa carpeta de skill** a la ubicación que documente tu cliente. En Codex suele ser `~/.codex/skills/crear-editar-videos/`; no sobrescribas una skill existente sin revisarla.

## Instalación

### 1. Clonar

```bash
git clone https://github.com/alejox200/edicion-de-videos.git
cd edicion-de-videos
```

### 2. Edición de video: FFmpeg y Python

Instala Python 3.10+ y FFmpeg 6.1+ desde los paquetes de tu sistema o las [distribuciones indicadas por FFmpeg](https://ffmpeg.org/download.html). Comprueba que el paquete de tu sistema no sea anterior a 6.1.

En macOS con Homebrew, una opción es `brew install ffmpeg python`. En Windows, instala Python y una distribución de FFmpeg, y añade sus ejecutables al PATH. En Linux usa el gestor de tu distribución; no todas sus versiones incluyen los mismos codecs y filtros.

```bash
python3 --version
ffmpeg -version
ffprobe -version
npx ffmpeg-skill
```

Sigue el instalador de la skill. Después lee su SKILL.md y ejecuta su diagnóstico documentado si falta alguna capacidad; el comando exacto depende de dónde se haya instalado. No cambies un requisito de la skill para ocultar una dependencia ausente.

### 3. Captura web: Playwright y Chromium

Desde la raíz del repositorio:

```bash
npm ci
npx playwright install chromium
npm run prueba
```

En Linux, si faltan bibliotecas del navegador, Playwright ofrece `npx playwright install --with-deps chromium`. Ese comando puede necesitar permisos de administrador; revísalo antes de ejecutarlo.

El ejemplo abre una **página ficticia autónoma** de tareas, crea una tarea y comprueba el resultado. No requiere cuenta, servidor, base de datos ni acceso a otra aplicación; bloquea las peticiones de red. La prueba normal no graba.

```bash
npm run grabar
```

El modo grabación usa el mismo recorrido con leyendas y pausas para lectura. Playwright guarda el WebM y `verificacion.json` bajo `trabajo/pruebas/`. El video se completa al cerrar el contexto. El tamaño del viewport **y** de la grabación se fija a 1920×1080 para evitar la reducción predeterminada de resolución de Playwright. [Documentación de videos](https://playwright.dev/docs/videos).

La grabación del ejemplo es solo una prueba técnica. No incorpora voz, zoom, música ni montaje final. No se genera ni se publica ningún video al clonar o ejecutar `npm run prueba`.

### 4. Voz sintética, solo si la necesitas

```bash
python3 -m venv .venv
# Linux/macOS:
source .venv/bin/activate
# Windows PowerShell, en lugar del comando anterior:
# .venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python scripts/narrar.py ejemplos/guion.json --plan
python scripts/narrar.py ejemplos/guion.json --salida trabajo/voz --voz es-MX-DaliaNeural --velocidad=-5%
```

`--plan` solo valida el guion y no necesita instalar edge-tts ni conectarse al servicio. La generación envía el texto al servicio en línea usado por edge-tts; usa únicamente texto autorizado. No envía grabaciones o datos de una aplicación. Consulta voces disponibles con `edge-tts --list-voices`; su disponibilidad puede cambiar. [Documentación de edge-tts](https://github.com/rany2/edge-tts).

Cada escena genera un MP3 separado. Una firma de texto, voz y velocidad permite reutilizar clips sin pedirlos de nuevo. Si la red o el proveedor falla, el script falla: no presenta un audio inexistente como generado. Puedes aportar una grabación humana en su lugar.

### 5. Animación con Remotion, solo si corresponde

```bash
npx skills add remotion-dev/skills
npx create-video@latest
```

En el generador elige un proyecto dentro de `trabajo/animacion`. Sigue sus instrucciones de instalación y conserva el package-lock.json que produzca. Dentro de ese proyecto:

```bash
npx remotion studio
# Cuando quieras exportar explícitamente:
npx remotion render
```

La skill orienta el diseño, pero los paquetes de Remotion/React pertenecen al proyecto de animación; no se incluyen en las dependencias del ejemplo Playwright. Revisa la [licencia de Remotion](https://www.remotion.dev/license) para tu uso. El starter no incluye una composición animada terminada.

## Flujo A: grabar una aplicación

1. **Explorar la interfaz actual.** Define lo que debe aprender el público y comprueba nombres de botones, permisos y resultados. No escribas el guion a partir de una interfaz inventada.
2. **Preparar una demo aislada.** Sirve el frontend real en un puerto local dedicado; responde su API con datos ficticios en memoria. No uses un proxy al backend real. Fija reloj, idioma, catálogos y estado inicial; intercepta peticiones y falla ante rutas no modeladas o destinos externos. Bloquea service workers. Las simulaciones requieren un adaptador específico para cada app, que este repositorio no aporta.
3. **Adaptar el recorrido.** Usa `ejemplos/captura.spec.mjs` como mecánica de referencia. Reemplaza su página ficticia por la demo de la app, sus selectores y sus aserciones. Comprueba cada resultado, no solo los clics. Para descargas, registra el evento antes de pulsar y comprueba el archivo resultante.
4. **Separar prueba de grabación.** Primero el recorrido debe pasar sin pausas editoriales. Después activa la grabación. No ajustes permisos ni datos del producto para hacer pasar una toma.
5. **Preparar guion y voces por escena.** Una acción o idea por escena. Explica el objetivo con palabras sencillas. Genera voces antes de la toma final y mide la duración real de cada clip.
6. **Sincronizar.** Cada escena debe durar lo suficiente para completar su acción y su narración. Registra tiempos reales y el desfase entre el inicio del video y del recorrido. El ejemplo solo deja 4.5 segundos editoriales por paso: hay que sustituir esa pausa por la duración medida cuando añadas voz.
7. **Editar.** Recorta preparación y esperas, añade foco/cursor o zoom cuando ayuden y coloca cada voz en su escena. Mantén visibles los datos y controles que explicas. Una toma a 1080p no garantiza que una tabla densa se lea: encuadra el área relevante.
8. **Revisar y exportar.** Usa la skill FFmpeg o Remotion según la composición elegida. El backend simulado verifica el recorrido de demostración, no el funcionamiento del servidor real.

Para añadir cursor y foco, usa una capa de captura que no cambie el producto y que tenga `pointer-events: none`. Las leyendas no deben tapar las acciones. Si el entorno del agente exige otras herramientas de navegador, respeta esas herramientas: los scripts de Playwright no conceden permiso para eludirlas.

## Flujo B: editar tu grabación o videoblog

No instales Playwright ni generes TTS si solo necesitas editar material existente.

1. Coloca copias de tus fuentes en `trabajo/originales/` y define qué conservar, eliminar y entregar. Si hay varias tomas, proporciona su orden o deja que la IA proponga un montaje después de verlas.
2. Con ffmpeg-skill, inspecciona formato, duración, fps, audio y si el material es HDR o tiene velocidad variable. Revisa las imágenes antes de elegir recortes.
3. Usa tu voz original. Recorta pausas o errores sin cambiar el significado; evita cortes que se coman palabras. Ordena las tomas y añade B-roll cuando aporte contexto.
4. Si solicitas subtítulos, transcribe el audio con un motor disponible o aporta un SRT. La transcripción automática requiere instalación/modelo aparte y revisión; TTS no transcribe tu voz.
5. Ajusta nivel de voz, ruido y música de fondo con reducción de música durante el habla cuando corresponda. Corrige color y adapta el encuadre sin deformar la imagen. No conviertas HDR a SDR sin tratar el color.
6. Exporta una copia, revísala completa y conserva las fuentes. Para operaciones sencillas usa una herramienta de la skill; para montajes de varias etapas consulta su flujo de proyecto y caché.

Ejemplo de solicitud:

> Edita el videoblog que adjunto para YouTube, horizontal. Conserva mi voz y el sentido de lo que digo. Propón cortes de pausas y errores; añade títulos de sección y subtítulos revisados. No añadas narración sintética. Entrégame una copia MP4 y el SRT; conserva el original.

La duración que se pueda recortar depende del contenido. No prometas una cantidad de minutos antes de revisar las tomas.

## Flujo C: videos animados

1. Define un guion visual: mensaje, escenas, texto en pantalla, recursos y duración.
2. En Remotion, separa escenas en componentes y expresa tiempos en fotogramas. Mantén logos, fuentes, colores y márgenes coherentes.
3. Anima con las APIs y prácticas de la versión instalada. Consulta sus skills de creación, markup, captions y render según la tarea.
4. Usa recursos aportados o con derechos de uso. Los gráficos, números y diagramas deben tener fuentes verificables. Puede hacerse sin voz, con voz humana o con narración sintética.
5. Abre Studio, revisa fotogramas y transiciones, ajusta legibilidad y exporta cuando se solicite. Para formatos verticales recompón el diseño; no aplastes un diseño horizontal.

Ejemplo de solicitud:

> Crea un video animado de 30 segundos que explique tres pasos de un proceso. Usa tipografía, iconos y diagramas; sin voz. Prepara una composición editable de Remotion y muéstrame la vista previa antes de exportar.

## Edición, audio, subtítulos y entrega

La skill FFmpeg incluye sus comandos y validadores. Para evitar comandos desactualizados, el agente debe leer la versión instalada antes de elegir `cut.py`, `join.py`, `caption.py`, `audio.py`, `loudness.py`, `render.py` o `export.py`.

- **Video:** como base habitual, MP4 H.264, `yuv420p`, fps constantes y `faststart`; adapta resolución y fps al destino y a las fuentes. El ejemplo captura 16:9 a 1080p, pero no representa todos los formatos posibles.
- **Audio:** voz clara, sin saturación ni saltos entre escenas. Se puede proponer −16 LUFS y pico verdadero de −1.5 dBTP como punto de partida; verifica el nivel medido, no solo el filtro aplicado. Ajusta a la plataforma elegida.
- **Subtítulos:** genera SRT/VTT con los tiempos del audio o de las escenas realmente medidos. Si cada narración tiene su propio SRT, desplaza sus tiempos al inicio de su escena. Una leyenda por escena no es una transcripción palabra por palabra. Comprueba que no tape botones o rostros.
- **Varias etapas:** conserva un proyecto de edición o composición y sus fuentes locales. Reutiliza voz y escenas sin cambios. No recodifiques repetidamente si basta con una única exportación final.
- **Revisión:** mira las escenas con tablas, formularios y textos pequeños, además del principio, final y transiciones. Escucha la salida completa. Los metadatos correctos no prueban la calidad visual.

La mezcla y el render final dependen del guion y del material: no hay un comando universal de este starter que convierta cualquier entrada en un video terminado.

## Carpetas

```text
.agents/skills/crear-editar-videos/SKILL.md  Skill propia
AGENTS.md                                   Instrucciones para agentes
README.md                                   Guía, dependencias y fuentes
package.json / package-lock.json            Dependencias de captura
requirements.txt                            Narración opcional
playwright.config.mjs                       Captura de escritorio
scripts/grabar.mjs                          Activa modo grabación
scripts/narrar.py                           Voz por escenas y caché
ejemplos/guion.json                        Guion ficticio de tres pasos
ejemplos/captura.spec.mjs                   Prueba/captura de página ficticia
trabajo/                                    Solo local, excluida de Git
salidas/                                    Solo local, excluida de Git
```

## Qué revisar antes de compartir el repositorio

El repositorio contiene herramientas e instrucciones, no materiales de trabajos. `.gitignore` excluye tomas, voces, subtítulos, imágenes, sesiones, paquetes instalados y salidas. No protege archivos que ya estuvieran versionados: revisa siempre el índice antes de subir cambios. Añade archivos concretos con `git add ruta`, no toda la carpeta.

No incluyas cuentas, tokens, información privada, recursos de marca ni documentos de terceros sin permiso. Las credenciales y los estados del navegador no forman parte de la receta. No publiques videos por el simple hecho de que se haya autorizado crearlos o editarlos.

## Comprobaciones

```bash
node --check playwright.config.mjs
node --check ejemplos/captura.spec.mjs
node --check scripts/grabar.mjs
python3 -m py_compile scripts/narrar.py
python3 scripts/narrar.py ejemplos/guion.json --plan
npm run prueba
```

Comprueba además los MP4 realmente exportados con la skill de edición: duración, dimensiones, fps, codecs, audio y revisión visual. Si una prueba o herramienta no se pudo ejecutar, indícalo. No presentes este ejemplo como una prueba de todas las apps o tipos de video.

## Problemas frecuentes

| Problema | Qué revisar |
|---|---|
| Chromium no inicia | Instala el navegador de la versión de Playwright del lockfile y sus bibliotecas de sistema |
| La grabación sale pequeña | Fija tanto `viewport` como `video.size`; revisa zoom del navegador y fuente de captura |
| La prueba pasa pero la toma es ilegible | Cambia encuadre, tamaño de texto, duración de escena y posición de leyendas |
| La voz termina después de cambiar de pantalla | Mide el clip, alarga la escena o regraba el paso; no aceleres a ciegas |
| TTS falla | Revisa conectividad/voz; usa clips locales o voz humana si el servicio no está disponible |
| No aparecen subtítulos automáticos | Instala un transcriptor y su modelo, o proporciona SRT; no inventes el diálogo |
| FFmpeg no reconoce un filtro | Revisa versión y capacidades de la distribución instalada mediante la skill |
| Remotion no abre o renderiza | Ejecuta desde el proyecto generado, instala sus paquetes y sigue los requisitos de la versión elegida |
| El agente no descubre la skill | Dale la ruta de SKILL.md o usa la carpeta de skills que documenta su cliente |

## Referencias

- [Playwright: grabación de videos](https://playwright.dev/docs/videos) y [navegadores/dependencias](https://playwright.dev/docs/browsers).
- [FFmpeg: descargas](https://ffmpeg.org/download.html) y [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill).
- [edge-tts: instalación, voces y velocidad](https://github.com/rany2/edge-tts).
- [Remotion: skills para agentes](https://www.remotion.dev/docs/agents/skills), [inicio](https://www.remotion.dev/docs) y [licencia](https://www.remotion.dev/license).

Las herramientas externas conservan sus propias licencias y requisitos. Revisa su documentación al actualizar versiones.
