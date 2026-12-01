"""Genera voces por escena; --plan valida sin conectarse al proveedor."""
import argparse
import asyncio
import hashlib
import json
from pathlib import Path


def leer_guion(ruta):
    datos = json.loads(Path(ruta).read_text(encoding='utf-8'))
    if not isinstance(datos, list) or not datos:
        raise ValueError('El guion debe ser una lista no vacía')
    ids = set()
    for p in datos:
        if not isinstance(p, dict):
            raise ValueError('Cada escena debe ser un objeto')
        identificador = p.get('id', '')
        if not isinstance(identificador, str) or not identificador.isalnum() or identificador in ids:
            raise ValueError('Cada id debe ser alfanumérico, único y no vacío')
        if not isinstance(p.get('texto'), str) or not p['texto'].strip():
            raise ValueError('Cada escena necesita texto')
        ids.add(identificador)
    return datos


async def generar(args, pasos):
    import edge_tts
    salida = Path(args.salida)
    salida.mkdir(parents=True, exist_ok=True)
    for p in pasos:
        firma = hashlib.sha256(json.dumps([p['texto'], args.voz, args.velocidad], ensure_ascii=False).encode()).hexdigest()
        audio = salida / (p['id'] + '.mp3')
        cache = salida / (p['id'] + '.sha256')
        if audio.exists() and audio.stat().st_size and cache.exists() and cache.read_text() == firma:
            print('Reutilizada:', p['id'])
            continue
        temporal = salida / (p['id'] + '.parcial.mp3')
        try:
            await edge_tts.Communicate(p['texto'], args.voz, rate=args.velocidad).save(str(temporal))
            if not temporal.stat().st_size:
                raise RuntimeError('El proveedor devolvió un audio vacío')
            temporal.replace(audio)
            cache.write_text(firma)
        finally:
            temporal.unlink(missing_ok=True)
        print('Generada:', p['id'])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('guion')
    parser.add_argument('--salida', default='trabajo/voz')
    parser.add_argument('--voz', default='es-MX-DaliaNeural')
    parser.add_argument('--velocidad', default='-5%')
    parser.add_argument('--plan', action='store_true')
    args = parser.parse_args()
    pasos = leer_guion(args.guion)
    if args.plan:
        print(json.dumps({'escenas': len(pasos), 'voz': args.voz, 'envio_tts': False}, ensure_ascii=False))
    else:
        asyncio.run(generar(args, pasos))


if __name__ == '__main__':
    main()
