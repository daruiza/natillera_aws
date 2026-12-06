# Estado del proyecto Natillera
> Fuente de verdad del estado. Generado por la skill `estado-proyecto` el 2026-12-06. No editar a mano: regenerar con /estado-proyecto.

## 1. Resumen ejecutivo
Fase actual: levantamiento de requisitos y arquitectura, previa a la implementación.

| Frente | Avance |
|---|---|
| Requisitos | 65 % (borrador, 10 decisiones abiertas) |
| Arquitectura | 65 % (9 aceptadas, 2 propuestas, 1 parcial) |
| Modelo de datos | 70 % (esquema definido; diagrama desincronizado) |
| Historias de usuario | 0 % (sin evidencia) |
| Plan de release | 10 % (solo descrito en requisitos) |
| Specs OpenSpec | 0 % (0 cambios, 0 specs) |
| Código | 0 % (carpetas vacías) |
| Pruebas y CI | 0 % (sin evidencia) |

Situación: `documentation/` contiene los requisitos, el glosario, las decisiones de arquitectura y el esquema MongoDB. La app Android pasa a Flutter (AD-04) y hay un dispositivo de pruebas verificado. No hay HU, specs ni código.

## 2. Tablero por frente
| Frente | Estado | Evidencia | Siguiente acción |
|---|---|---|---|
| Requisitos | En progreso (65 %) | `documentation/requerimientos/requerimientos-natillera.md` (borrador, RF-01..RF-17) y `glosario.md` | Cerrar decisiones de negocio y aprobar el documento |
| Arquitectura | En progreso (65 %) | `documentation/arquitectura/decisiones-arquitectonicas.md` (AD-01..AD-12; AD-04 actualizada a Flutter) | Resolver AD-02, AD-07 y AD-10; PoC de Flutter |
| Modelo de datos | En progreso (70 %) | `documentation/diagramas/natillera-mongo-schema.js`; `natillera-mongo-schema-diagram.md` desincronizado | Sincronizar el diagrama ER con el esquema |
| Historias de usuario | Pendiente | Sin evidencia: no hay HU ni backlog en disco | Derivar HU por RF |
| Plan de release | Pendiente (10 %) | Solo en requisitos (sección Alcance por release) | Crear plan con HU priorizadas |
| Specs OpenSpec | Pendiente | `openspec list --json`: 0 cambios; `openspec list --specs --json`: 0 specs | `/opsx-propose` por cada HU del MVP |
| Código | Pendiente | `backend/`, `frontend/`, `database/`, `infraestructure/` sin archivos | `/opsx-apply` tras aprobar specs |
| Pruebas y CI | Pendiente | Sin pruebas. Solo `.github/workflows/copilot-setup-steps.yml` (instala OpenSpec) | Definir estrategia de pruebas y CI (AD-10) |

## 3. Trazabilidad de requisitos
| RF | Título | Release | HU | Spec OpenSpec | Código | Pruebas | Estado |
|---|---|---|---|---|---|---|---|
| RF-01 | Natilleras múltiples | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-02 | Usuarios | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Falta definir el primer administrador (bloqueado) |
| RF-03 | Roles y permisos | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Matriz incompleta (bloqueado) |
| RF-04 | Acceso de prestatarios | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-05 | Membresías | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-06 | Cuentas internas | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-07 | Cuentas bancarias de la natillera | R1 / R2+ | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-08 | Cuentas externas de usuarios | R1 / R2 | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-09 | Aportes | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-10 | Retiros | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Decisión abierta: retiros parciales o monto mínimo (bloqueado) |
| RF-11 | Préstamos | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Decisión abierta: quién crea la solicitud (bloqueado) |
| RF-12 | Cuotas y pagos | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Decisión abierta: abono extra recalcula o no el plan (bloqueado) |
| RF-13 | Listados | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Contradicción con objetivo (menciona reportes) (bloqueado) |
| RF-14 | Transferencias internas | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Definido en requisitos |
| RF-15 | OAuth 2.0 / Google | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Depende del primer administrador (bloqueado) |
| RF-16 | Intereses por préstamo | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Decisión abierta: reparto en app o fuera (bloqueado) |
| RF-17 | Cierre de préstamos | R1 | Pendiente | Pendiente | Pendiente | Pendiente | Decisiones abiertas: devolución de prenda y reapertura (bloqueado) |

## 4. Releases y MVP
- **Release 1 (MVP manual):** registro manual de aportes, retiros, préstamos, pagos y transferencias; evidencias en S3; recordatorios; prendas; login con Google.
- **Releases posteriores:** Bancolombia, luego Nequi, luego Bre-B y DaviPlata.
- **Pendiente:** crear el plan de release en `documentation/`: prioridades, HU, dependencias, orden y criterios de salida.

## 5. Decisiones de arquitectura
| AD | Decisión | Estado | Acción pendiente |
|---|---|---|---|
| AD-01 | AWS serverless us-east-1, un ambiente | Aceptada | — |
| AD-02 | Lambdas en Go, una por módulo | Propuesta | Confirmar organización por módulo |
| AD-03 | API Gateway HTTP API | Aceptada | — |
| AD-04 | Android con Flutter | Aceptada | PoC de login, push y subida de archivos |
| AD-05 | Cognito + Google | Aceptada | Resolver creación del primer administrador |
| AD-06 | MongoDB Atlas | Aceptada | Definir respaldos |
| AD-07 | Evidencias en S3 con URLs prefirmadas | Propuesta | Confirmar estrategia |
| AD-08 | EventBridge + SNS + push | Aceptada | Verificar costo y requisitos de SMS a Colombia |
| AD-09 | AWS CDK en TypeScript | Aceptada | — |
| AD-10 | CI/CD backend; app compilada localmente | Parcial | Detallar CI/CD y entrega del APK |
| AD-11 | AWS real y luego LocalStack | Aceptada | Confirmar cobertura de Cognito, Scheduler y SNS |
| AD-12 | Restricciones de costo | Aceptada | Estimar costo de SMS |

## 6. Decisiones de negocio abiertas
1. ¿Se devuelve la prenda si el administrador cancela un préstamo sin pago total?
2. ¿Puede el administrador reabrir un préstamo cancelado?
3. ¿Quién crea las solicitudes de préstamo?
4. ¿Retiros parciales o monto mínimo de retiro?
5. ¿Un abono extra a capital recalcula el plan de cuotas e intereses futuros?
6. ¿La app calcula o solo registra el reparto proporcional de intereses?
7. ¿Se pueden anular operaciones confirmadas (aportes, pagos, retiros) además de préstamos no desembolsados?
8. Completar la matriz de permisos.
9. ¿Cómo se crea el primer administrador?
10. Contradicción entre el objetivo (reportes) y RF-13 (sin reportes analíticos).

## 7. Brechas detectadas
| # | Brecha | Severidad | Dónde | Qué hacer |
|---|---|---|---|---|
| 1 | Requisitos en borrador con 10 decisiones abiertas | Alta | `documentation/requerimientos/requerimientos-natillera.md` | Cerrar decisiones con el negocio y aprobar |
| 2 | No existen historias de usuario ni backlog | Alta | `documentation/` | Derivar HU por RF |
| 3 | No existe plan formal de release ni MVP priorizado | Alta | `documentation/` | Crear plan con HU priorizadas |
| 4 | Creación del primer administrador indefinida | Alta | RF-02, RF-15, AD-05 | Decidir mecanismo y registrarlo en AD-05 |
| 5 | Vocabulario de estados en `AGENTS.md` incompleto | Media | `AGENTS.md`: `loans` y `withdrawal_requests` omiten `cancelled` | Añadir `cancelled` |
| 6 | Diagrama ER desincronizado del esquema | Media | `natillera-mongo-schema-diagram.md` (sin `principal_paid_minor`, `interest_paid_minor`, `cancelled`, `partially_paid`) | Sincronizar con `natillera-mongo-schema.js` |
| 7 | Matriz de permisos incompleta | Media | `requerimientos-natillera.md` | Ampliar módulos: aportes, retiros, transferencias, natilleras, cuentas, prendas, evidencias, notificaciones |
| 8 | Sin estrategia de pruebas ni CI de producto | Media | AD-10 | Definir CI (`flutter test`, pruebas Go, `cdk synth`) y entrega Android |
| 9 | Entorno de compilación de la app incompleto | Media | PC de desarrollo: sin JDK (`java` ausente), sin `ANDROID_HOME`, Flutter SDK sin verificar | Instalar JDK 17 y Flutter; configurar `ANDROID_HOME` y `flutter doctor` |
| 10 | Duplicado desactualizado del informe | Baja | `documentation/estado-proyecto.*` | Eliminar el duplicado; `records/` es la ubicación del informe |
| 11 | `openspec/config.yaml` sin contexto del proyecto | Baja | `openspec/config.yaml` | Añadir restricciones (COP en centavos, Lambdas Go, CDK TS, app Flutter) |

## 8. Próximos pasos recomendados
1. Preparar el entorno de la app: JDK 17, Flutter SDK, `ANDROID_HOME` y `flutter doctor`; luego la PoC de Flutter (login, push y evidencias) sobre el moto g06.
2. Cerrar con el negocio las 10 decisiones abiertas y aprobar `requerimientos-natillera.md`.
3. Decidir el mecanismo del primer administrador y resolver AD-02, AD-07 y AD-10.
4. Corregir `AGENTS.md` (estado `cancelled`) y sincronizar el diagrama ER con el esquema.
5. Derivar HU y MVP del Release 1; por cada HU, `/opsx-propose` → `/opsx-apply`; después `/estado-proyecto`.

## 9. Historial de actualizaciones
| Fecha | Resumen del cambio de estado |
|---|---|
| 2026-12-06 | Se retiró el marco de trabajo OneClick: se eliminaron las rutas de su árbol canónico (02, 05, 07, 08, 11, 12), el bloque de observabilidad de `AGENTS.md` y las referencias a sus skills; las fuentes quedan en `documentation/requerimientos/`, `arquitectura/` y `diagramas/`. AD-04 cambia de Angular Native (Expo) a Flutter. Se verificó por `adb` el dispositivo de pruebas (moto g06, Android 15, API 35, `arm64-v8a`). Se cerró la brecha de rutas a `records/` y se añadió la del entorno de compilación. |
| 2026-12-05 | Regeneración. Se verificó que `records/` no existía (se creó como salida) y que `documentation/` solo contiene 4 Markdown: las carpetas 02, 05, 07, 08, 11 y 12 no existen. Conteo de AD corregido (9 aceptadas, 2 propuestas, 1 parcial). Se añadieron brechas de vocabulario de estados, diagrama ER desincronizado y rutas de `AGENTS.md`. OpenSpec sigue en 0 cambios y 0 specs. |
| 2026-12-02 | Se regeneró el estado usando `documentation/` como fuente principal y `records/` como respaldo legado; se incorporaron las rutas migradas en `AGENTS.md` y los skills. |
| 2026-12-02 | Se incorporó `documentation/` con 94 archivos Markdown y 69 plantillas pendientes. |
| 2026-12-02 | Se añadió la salida HTML y los datos JSON. |
| 2026-12-02 | Primera generación del informe. |
