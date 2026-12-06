---
name: estado-proyecto
description: Genera o actualiza records/estado-proyecto.md, el informe de trazabilidad y fuente de verdad del estado del proyecto Natillera (requisitos, HU, releases, decisiones de arquitectura, esquema, OpenSpec, código, pruebas y brechas de documentación). Lee las fuentes desde documentation/ y escribe el informe en records/. Usar cuando el usuario pida el estado del proyecto, qué hay y qué falta, brechas, trazabilidad, o al cerrar un cambio relevante.
---

# Skill: estado del proyecto Natillera

Produce `records/estado-proyecto.md` (más su versión `.json` y `.html`, ver sección 4): un informe que cualquier persona o agente lee para contextualizarse. **Reportas estado; no creas artefactos faltantes.** Si algo no existe (HU, plan de release, pruebas…), lo marcas como **Pendiente** e indicas qué debe hacerse y quién/qué flujo lo produce. Nunca inventes HU, releases ni decisiones.

## 1. Fuentes a leer (siempre desde disco, nunca de memoria)

| Fuente | Qué extraer |
|---|---|
| `documentation/requerimientos/requerimientos-natillera.md`, `documentation/requerimientos/glosario.md` | Alcance, objetivos, RF-XX, reglas pendientes, permisos y criterios de aceptación |
| `documentation/arquitectura/decisiones-arquitectonicas.md` | Decisiones arquitectónicas, restricciones, alternativas y decisiones pendientes |
| `documentation/diagramas/natillera-mongo-schema.js`, `documentation/diagramas/natillera-mongo-schema-diagram.md` | Esquema MongoDB y diagrama ER: comparar colecciones, campos y estados |
| Resto de `documentation/` | Historias de usuario, backlog, plan de releases y MVP, si existen |
| `openspec list --json` y `openspec list --specs --json` | Cambios activos, archivados y specs principales |
| `backend/`, `frontend/`, `database/`, `infraestructure/` | ¿Vacías o con código/manifiestos? |
| Pruebas y CI (`**/*_test.go`, `**/*_test.dart`, `**/*.test.ts`, `.github/workflows/`) | Existencia de pruebas y pipelines de producto |
| `AGENTS.md`, `.github/copilot-instructions.md`, `.kiro/steering/` | Reglas de los harness: ¿sus rutas, conteos y vocabulario coinciden con la realidad? |

Si un comando falla (por ejemplo, `openspec` no instalado), anótalo como "No verificable" y continúa.

## 2. Comprobaciones de brechas

Evalúa cada una y clasifícala por severidad (**Alta** bloquea avanzar; **Media** genera inconsistencia; **Baja** es limpieza):

1. RF sin HU asociada.
2. HU sin cambio/spec OpenSpec; spec sin código; código sin pruebas.
3. Requisitos en estado borrador o con "Reglas y decisiones pendientes" abiertas.
4. AD en estado Propuesta, Pendiente o Parcial.
5. Matriz de permisos incompleta frente a los módulos y entidades.
6. Esquema `.js` y diagrama ER desincronizados (colecciones o estados distintos).
7. Vocabulario de estados del esquema distinto del declarado en `AGENTS.md` u otras reglas.
8. Reglas de harness con rutas inexistentes o conteos de RF desactualizados.
9. Falta plan de release, MVP con HU, estrategia de pruebas o CI de producto.

## 3. Formato del informe

Sobrescribe `records/estado-proyecto.md` completo con esta estructura (en español):

```markdown
# Estado del proyecto Natillera
> Fuente de verdad del estado. Generado por la skill `estado-proyecto` el AAAA-MM-DD. No editar a mano: regenerar con /estado-proyecto.

## 1. Resumen ejecutivo
Fase actual, % aproximado por frente (requisitos, arquitectura, HU, specs, código, pruebas) y 3 frases de situación.

## 2. Tablero por frente
| Frente | Estado | Evidencia | Siguiente acción |

## 3. Trazabilidad de requisitos
| RF | Título | Release | HU | Spec OpenSpec | Código | Pruebas | Estado |
(Usar "Pendiente" en las columnas sin evidencia.)

## 4. Releases y MVP
Lo que el documento de requisitos declara por release y qué falta para un plan de release formal.

## 5. Decisiones de arquitectura
| AD | Decisión | Estado | Acción pendiente |

## 6. Decisiones de negocio abiertas
Lista de "Reglas y decisiones pendientes" del documento de requisitos.

## 7. Brechas detectadas
| # | Brecha | Severidad | Dónde | Qué hacer |

## 8. Próximos pasos recomendados
Máximo 5, ordenados, cada uno con el flujo o comando que lo ejecuta (p. ej. `/opsx-propose`).

## 9. Historial de actualizaciones
| Fecha | Resumen del cambio de estado |
```

Reglas de redacción:
- Cada afirmación debe tener evidencia (ruta de archivo). Sin evidencia → "Sin evidencia", no "No hecho".
- Conserva la sección 9 del informe anterior y añade una fila nueva arriba.
- No copies los requisitos completos: resume y enlaza.

## 4. Salida HTML (obligatoria)

El informe se publica en tres archivos con **el mismo contenido**:

| Archivo | Rol |
|---|---|
| `records/estado-proyecto.md` | Lectura en el repo y para agentes |
| `records/estado-proyecto.json` | Datos estructurados (fuente del HTML) |
| `records/estado-proyecto.html` | Tablero visual autocontenido (abrir con doble clic, sin servidor ni CDN) |

Pasos:
1. Reescribe `records/estado-proyecto.json` con los mismos datos del `.md`, respetando este esquema (mira el JSON actual como ejemplo):
   - `project`, `generatedAt` (AAAA-MM-DD), `phase`, `summary`
   - `fronts[]`: `name`, `progress` (0-100), `status` (`pending|in_progress|done|blocked`), `evidence`, `next`
   - `requirements[]`: `id`, `title`, `release`, `hu`, `spec`, `code`, `tests` (usar `"Pendiente"` sin evidencia), `status`, `blocked` (bool: decisión abierta o bloqueo)
   - `releases[]`: `name`, `scope`, `status`; `releasePending` (texto)
   - `decisions[]`: `id`, `title`, `status` (`Aceptada|Propuesta|Parcial|Pendiente`), `action`
   - `openQuestions[]` (texto), `nextSteps[]` (texto)
   - `gaps[]`: `id`, `title`, `severity` (`alta|media|baja`), `where`, `action`
   - `history[]`: `date`, `summary` (conservar las anteriores; la nueva primero)
2. Ejecuta desde la raíz del repo: `node .agents/skills/estado-proyecto/scripts/build-html.mjs`. El script valida las claves e inyecta el JSON en `assets/plantilla.html`.
3. No edites `records/estado-proyecto.html` a mano; para cambiar el diseño edita `assets/plantilla.html`.

Si `node` no está disponible, actualiza `.md` y `.json` e informa que el HTML quedó desactualizado.

## 5. Cierre

Al terminar, responde al usuario con: las 3 brechas más importantes, los próximos pasos y las rutas del informe (`.md` y `.html`). No modifiques ningún otro archivo salvo que el usuario lo pida.
