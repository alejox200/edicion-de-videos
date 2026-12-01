# Instrucciones para agentes

Lee README.md y `.agents/skills/crear-editar-videos/SKILL.md` antes de preparar un video.

- Este repositorio contiene una base genérica. Adapta el recorrido a la interfaz y al objetivo actuales; no inventes funciones.
- Respeta las herramientas de navegador autorizadas en tu entorno. Si no puedes ejecutar Playwright, usa las permitidas y explica qué captura o comprobación falta.
- Conserva originales. Usa `trabajo/` para tomas, voces, sesiones, subtítulos y diagnósticos; `salidas/` para entregas. Ambas quedan fuera de Git.
- No copies datos, videos, logos, fuentes, documentos o credenciales de otros proyectos. El material aportado para un trabajo no se publica por defecto.
- Usa demostraciones aisladas con datos ficticios. Las simulaciones no prueban el servidor real.
- Para narración externa envía solo texto autorizado. Lee las restricciones de red y de instalación del entorno antes de descargar componentes.
- No subas archivos multimedia ni material de trabajo. Antes de cada commit revisa `git diff --cached --stat` y `git diff --cached`; evita `git add .`.
- Las skills externas son opcionales según la tarea: sigue sus instrucciones vigentes, no las reemplaces por comandos inventados.
- Verifica scripts nuevos con `node --check` o `python3 -m py_compile`. Para el ejemplo de navegador usa `npm run prueba`. No afirmes haber probado narración o render si no se ejecutaron.
- No publiques videos, no despliegues y no hagas push sin autorización del usuario para ese destino.
