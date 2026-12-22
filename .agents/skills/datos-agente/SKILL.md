---
name: datos-agente
description: >
  Contexto de DATOS: dónde están y cómo se usan clientes, cartera, pólizas,
  vencimientos, recibos, siniestros, plantillas y el registro de actividad
  compartido, y cómo se trabaja con el portal del mediador CASER (sin acceso
  directo). Cárgala siempre que otra skill necesite datos o deba dejar
  constancia de una acción.
---

# Fuentes de datos (única fuente de verdad)

| Información | Dónde está | Cómo llega al agente |
|---|---|---|
| Pólizas, vencimientos, recibos, siniestros | Portal del mediador CASER | Rubén exporta o copia; se guarda en `agente/datos/portal/` con la fecha en el nombre |
| Clientes y contactos | [HIPÓTESIS: hoja de cálculo en Google Drive] [PENDIENTE ruta] | Lectura por conector o copia en `agente/datos/` |
| Correo y agenda | [HIPÓTESIS: Gmail y Google Calendar] | Conectores, si están activos |
| Registro de actividad | `agente/datos/registro-actividad.csv` (plantilla en `agente/plantillas/`) | Lectura y propuesta de líneas nuevas |
| Plantillas (propuesta, correos) | [PENDIENTE ruta] | Lectura directa |
| Prospectos | `lead-pipeline/` (salida en `lead-pipeline/data/output/`) | Ver `prospeccion` |
| Ejemplos anonimizados | `agente/ejemplos/` | Lectura directa |

`agente/datos/` está fuera de git: los datos de clientes nunca se suben al repositorio.

## Trabajo con el portal del mediador (sin acceso)
- **Hacia el portal:** prepara una ficha con los campos en el orden en que los
  pide, el valor de cada uno y de dónde sale; los que falten, en lista aparte.
- **Desde el portal:** Rubén trae listados (cartera, vencimientos, recibos,
  siniestros) o el resultado de una tarificación. Lee solo lo que trae; si
  falta una columna necesaria, pídela.
- Datos que pide para tarificar obra [HIPÓTESIS]: tomador, promotor,
  constructor, PEM, duración, tipo de obra, ubicación, licencia, OCT.
- Flujo exacto de pantallas: [PENDIENTE: narrarlo una vez y anotarlo aquí].

## Lectura de PDF (MarkItDown)
1. Convierte: `markitdown "archivo.pdf" -o "agente/datos/convertidos/archivo.md"`
   (crea antes la carpeta). El `.md` contiene datos de clientes: nunca fuera de
   `agente/datos/`. Si falta el programa:
   `pip install 'markitdown[pdf]==0.1.7'`.
2. **Resultado vacío o casi vacío = PDF escaneado.** MarkItDown no hace OCR y no
   avisa: lee las páginas del PDF como imagen.
3. **Tablas:** puede juntar columnas o cambiar datos de celda. Antes de usar
   primas, capitales, franquicias, fechas o números de póliza, compruébalos
   viendo la página original. Si no coinciden, vale el PDF; si no se lee,
   `[PENDIENTE]`.

## Registro de actividad (estado compartido entre áreas)
Una línea por hecho, nunca se borra:
`fecha · cliente · área · asunto · estado · siguiente paso · fecha siguiente paso · responsable`
- Área: captación, propuesta, cartera, siniestro, administración.
- Estado: los de `definiciones-seguros`.
- Toda skill que cierra una tarea propone su línea; Rubén la valida.
