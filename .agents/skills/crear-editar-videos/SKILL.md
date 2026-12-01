---
name: crear-editar-videos
description: Crear y editar videos con material grabado, capturas de aplicaciones o composiciones animadas; elegir entre montaje, narración opcional y animación según el encargo.
---

# Crear y editar videos

Consulta el README de la raíz para instalación, herramientas externas y ejemplos ejecutables. Esta skill coordina el flujo; FFmpeg y Remotion aportan la edición específica cuando estén instalados.

## Elegir el flujo

- Tutorial de app: interfaz real en entorno de demostración, recorrido automatizado con aserciones y captura a resolución de escritorio.
- Video existente: inspecciona duración, encuadre y audio con la skill FFmpeg; conserva la toma original y edita una copia.
- Animación, explicación o video promocional: usa Remotion si está disponible; consulta sus skills de creación, markup, Studio y render según corresponda.
- Vertical: compón para móvil. No reduzcas un escritorio entero a una columna ilegible; conserva el contexto mediante tomas parciales o escenas separadas.

## Preparar el recorrido

Identifica público, objetivo, formato y restricciones. Aclara solo preferencias que cambien el resultado. Define una acción comprobable por escena y explica para qué sirve. Revisa la app actual antes de escribir los selectores o el guion.

Prefiere servir el frontend real en un puerto local dedicado con API de demostración en memoria. Fija datos, reloj, idioma y dimensiones. Bloquea peticiones no modeladas y destinos ajenos; desactiva service workers. No cargues sesiones reales para una demo pública ni alteres el producto para facilitar una toma.

El ejemplo del repositorio es una página ficticia autónoma: demuestra la mecánica, no sustituye la integración con otra app. Adapta sus selectores y comprobaciones; no presentes la página ficticia como una captura del producto.

## Probar y filmar

Ejecuta primero sin video ni pausas editoriales. Usa selectores por rol/nombre y espera resultados observables. Verifica los guardados simulados y las descargas; un clic sin resultado no completa el paso.

En modo grabación, fija viewport y tamaño del video explícitamente (por ejemplo 1920×1080). Añade cursor/foco y leyendas como una capa de captura, sin tapar controles. Las esperas editoriales se suman después de las comprobaciones.

Escribe el guion por escenas; genera primero las voces cuando se requiera sincronía. Mide su duración y extiende cada escena hasta que terminen voz y acción. No uses la duración estimada por palabras para una entrega final sincronizada. Registra el tiempo real y el desfase de inicio de la toma. Cierra el contexto del navegador antes de recuperar el video.

## Editar y entregar

Usa la skill FFmpeg para cortes, mezcla, normalización y exportación; Remotion para composición animada. Evita cambiar ambos motores si un flujo basta. Para mezclar narraciones coloca cada clip en el inicio medido de su escena y revisa el desfase del primer fotograma. No superpongas voces para resolver escenas demasiado cortas.

Genera SRT desde tiempos verificados: los tiempos individuales de cada audio deben desplazarse al inicio real de su escena. Una leyenda de escena no equivale a transcripción palabra por palabra. Usa música solo cuando se solicite o aporte al objetivo y cuentes con derechos.

Revisa principio, final, transiciones y escenas con tablas/formularios. Escucha el video completo. Verifica resolución, duración, fps, codecs, picos, sonoridad, subtítulos y ausencia de datos privados. H.264/AAC, yuv420p y faststart son una base común para MP4; adapta al destino.

Informa qué comprobaste y qué no. Entrega solo las salidas pedidas; nunca publiques trabajo, grabaciones, sesiones o voces por el simple hecho de que se haya autorizado editar.
