# Glosario de conceptos: Natillera

Estado: borrador para validar con el negocio. Define el significado de los términos usados en `requerimientos-natillera.md`.

## Préstamos

| Concepto | Definición | Uso en el sistema |
|---|---|---|
| **Solicitado** | El préstamo fue pedido, pero aún no lo evalúa el administrador. | Estado inicial. Puede eliminarse por quien lo pidió o por el administrador. |
| **Aprobado** | El administrador evaluó la solicitud y la aceptó. | Aún no hay dinero entregado. |
| **Rechazado** | El administrador evaluó la solicitud y la negó. | Estado final. |
| **Desembolsar** | La natillera deposita el dinero al prestatario. | Acción que pasa el préstamo a *desembolsado* y da inicio al plan de cuotas. |
| **Desembolsado** | El dinero ya fue entregado al prestatario. | Estado. Puede eliminarse solo si aún no tiene primer pago ni está liquidado. |
| **Primer pago** | Primer pago registrado sobre el préstamo, sea cual sea su monto. | Marca el punto a partir del cual el préstamo ya no puede eliminarse. |
| **Eliminar** | Quitar del sistema un préstamo que no tiene desembolso ni primer pago, sin dejar rastro de operación financiera. Reemplaza a *cancelar* en el sentido de "cerrar antes del primer pago". | Solo permitido si el préstamo no está liquidado y no tiene primer pago (RF-11). Si el préstamo está *solicitado* o *aprobado*, puede eliminarlo quien lo pidió o el administrador. |
| **Liquidar** | El prestatario completó todos sus pagos y no debe nada. | Cierre automático por pago total (RF-17a). Ya no se pueden registrar pagos. |
| **Cerrar sin liquidar** | El administrador termina el préstamo con deuda pendiente, con motivo obligatorio. Antes se llamaba *cancelar*. | Cierre manual (RF-17b). Aplica solo a préstamos desembolsados con primer pago. No se reabre: para continuar se crea un préstamo nuevo. |
| **Prenda** | Objeto que el prestatario deja en custodia como garantía. Tiene código de barras único. | Se devuelve cuando el préstamo se liquida o cuando la deuda se salda. Si el préstamo se cierra sin liquidar después de la fecha límite, la prenda se queda como parte del pago. |
| **Fecha límite de cierre** | Fecha que fija cada natillera. Si el préstamo se cierra sin liquidar en o después de esa fecha y no está saldado, la prenda se queda como parte del pago. | Configurable por natillera. |

## Operaciones

| Concepto | Definición |
|---|---|
| **Aporte** | Dinero que un miembro deposita en su cuenta de ahorro en la natillera. Es voluntario y puede ser de cualquier monto. |
| **Retiro** | Salida de dinero de una cuenta interna. Siempre parte de una solicitud que el administrador aprueba o rechaza. |
| **Solicitud de retiro** | Pedido del miembro para retirar dinero. Estados: solicitado, aprobado, rechazado, ejecutado. Puede eliminarse por el miembro mientras no esté aprobada. |
| **Transferencia interna** | Movimiento entre dos cuentas internas de la misma natillera. |
| **Pago o abono** | Dinero que el prestatario aplica a su préstamo. Se imputa primero a intereses pendientes y luego a capital. |
| **Anular** | Revertir una operación financiera confirmada conservando el historial. Un registro financiero nunca se borra físicamente. En Release 1 solo se anulan préstamos no desembolsados, no aportes, pagos ni retiros. |

## Acciones generales del sistema

| Concepto | Definición |
|---|---|
| **Listar** | Ver una lista de registros de una entidad, filtrada por permisos. |
| **Crear / Editar** | Registrar o modificar un dato, según permisos. |
| **Eliminar** | Quitar un registro no financiero o un préstamo no desembolsado sin primer pago (ver arriba). |

## Roles

| Rol | Descripción |
|---|---|
| **Administrador** | Acceso global a todas las natilleras. Evalúa solicitudes, desembolsa préstamos y cierra préstamos. |
| **Miembro** | Ahorrador de una natillera. Hace aportes y solicitudes de retiro. Solo consulta sus datos. |
| **Prestatario** | Recibe préstamos sin ser ahorrador. Solo consulta sus datos. |

## Cambio de vocabulario

- *Cancelar* se reemplaza por **eliminar** (solicitudes y préstamos no desembolsados) y por **cerrar sin liquidar** (préstamos desembolsados con primer pago).
- *Pagado* se reemplaza por **liquidado**.
- *Desembolsar* se define como la entrega del dinero por parte de la natillera al prestatario.
