# Requisitos iniciales: de Natillera

Estado: borrador para validar con el usuario.

## Objetivo

Construir una aplicación para administrar varias natilleras y sus operaciones básicas: miembros, aportes, retiros, préstamos, pagos y reportes.

## Alcance confirmado

- La aplicación podrá manejar varias natilleras.
- Cada usuario tendrá exactamente un rol global para toda la aplicación; se contemplan administrador, miembro y prestatario.
- El rol administrador tendrá acceso global a todas las natilleras.
- Toda persona que reciba un préstamo deberá tener un usuario y poder ingresar al sistema como prestatario.
- Los permisos de cada rol corresponderán a los módulos y opciones habilitados en la aplicación.
- Un usuario podrá pertenecer a varias natilleras mediante membresías independientes.
- Cada membresía tendrá exactamente una cuenta interna de ahorros dentro de esa natillera.
- Cada natillera tendrá una o varias cuentas bancarias propias donde recibe y mantiene el recaudo. Bancolombia será el primer banco para la integración transaccional.
- Cada natillera configurará su propio monto mínimo, día de vencimiento y día de notificación mensual para los aportes. El día de vencimiento predeterminado será el 16; ambos días podrán configurarse por natillera. Si un día configurado no existe en un mes corto, se usará el último día de ese mes. Los recordatorios se enviarán in-app y por SMS al teléfono del miembro.
- Los retiros se solicitarán al administrador, quien podrá aprobarlos o rechazarlos. Una solicitud aprobada se ejecutará después; en Release 1 la ejecución será manual.
- Los préstamos seguirán el flujo solicitado → aprobado o rechazado → desembolsado. Cada préstamo tendrá una tasa mensual fija durante todo su plazo; la tasa y el plazo se definirán individualmente. Se calculará con el sistema francés, de cuota periódica fija compuesta por intereses y abono a capital.
- Un préstamo podrá tener como máximo una prenda opcional. Al recibir el objeto, el sistema le asignará un código de barras único para identificarlo y localizarlo; se registrarán su descripción, ubicación de custodia, fecha y responsable de recepción. El objeto permanecerá en custodia hasta que la deuda quede saldada; se registrarán la fecha y el responsable de su devolución.
- Las cuotas de los préstamos serán mensuales. La primera vencerá un mes después de la fecha de desembolso y las siguientes en el mismo día del mes; si ese día no existe, vencerán el último día del mes. Se notificará al prestatario un día antes de cada vencimiento. Los avisos de cuotas vencidas se enviarán simultáneamente in-app y por SMS; podrán repetirse mientras el pago siga pendiente y se detendrán al registrarse el pago. Los atrasos no generarán intereses de mora.
- El usuario podrá registrar cuentas bancarias externas con banco y número de cuenta para usarlas en consignaciones desde la aplicación. Estas cuentas son distintas de las cuentas internas de la natillera.
- Los módulos iniciales serán usuarios, inicio (home), préstamos vigentes y cuenta de ahorros. En los módulos de gestión estarán disponibles las opciones listar, crear, editar y eliminar, según los permisos del rol. En operaciones financieras, eliminar significará anular conservando el historial.
- El MVP permitirá crear usuarios.
- El MVP permitirá asignar usuarios y cuentas.
- El MVP incluirá aportes, retiros, préstamos, pagos y listados de las entidades.
- La moneda de las operaciones será COP.
- Bancolombia será el primer banco priorizado para una integración futura; las integraciones se incorporarán una por una.
- Después de Bancolombia, las siguientes integraciones priorizadas serán Nequi y luego Bre-B.
- DaviPlata también se integrará en un release futuro; Davivienda no está contemplado.
- Los montos admitirán hasta dos cifras decimales y se almacenarán como enteros en centavos para evitar errores de redondeo.
- En Release 1, las operaciones de dinero se registrarán manualmente; los saldos se calcularán desde el historial de operaciones confirmadas.
- Se permitirán transferencias entre cuentas internas de una misma natillera. Cada transferencia identificará la cuenta de origen, la cuenta de destino y el monto; solo al confirmarse debitará el origen y acreditará el destino.
- No habrá métodos de pago integrados inicialmente. Las integraciones bancarias se agregarán de una en una en releases posteriores.

## Alcance por release

### Release 1: MVP manual

- Registrar manualmente aportes, retiros, préstamos y pagos/abonos.
- Para una operación realizada directamente en una cuenta bancaria y registrada después en la aplicación, adjuntar el comprobante en JPG, PNG o PDF.
- Mantener el historial de cada operación y calcular los saldos a partir de las operaciones confirmadas.
- Registrar quién hizo cada operación y cuándo; permitir una referencia o nota cuando exista. Para operaciones sin comprobante bancario, la referencia o nota será opcional.
- Permitir adjuntar una o varias evidencias JPG, PNG o PDF. Guardar los archivos en un bucket S3 privado y conservar en MongoDB solo la clave del objeto y sus metadatos.
- Permitir hasta 5 evidencias por operación, con un máximo de 10 MiB por archivo y 50 MiB en total por operación.
- Enviar recordatorios mensuales de aporte dentro de la aplicación y al teléfono del miembro.
- Gestionar solicitudes de retiro con aprobación o rechazo del administrador; registrar el retiro y afectar el saldo solo después de ejecutar y confirmar el movimiento manual.
- Registrar manualmente transferencias entre cuentas internas de una misma natillera, afectando ambas cuentas solo cuando la transferencia se confirme.
- Registrar prendas opcionales de préstamos, asignar un código de barras único, consultar el objeto por ese código y registrar su devolución cuando la deuda esté saldada.
- Permitir iniciar sesión con una cuenta de Google mediante OAuth 2.0 (RF-15).
- No ejecutar movimientos bancarios desde la aplicación.

### Releases posteriores: integraciones transaccionales

- Al inicio de cada release no habrá una integración nueva, salvo que se priorice explícitamente.
- Agregar como máximo un método de pago nuevo por release, empezando por el método que se priorice.
- Primera integración prevista: recibir aportes y abonos de usuarios en la cuenta Bancolombia propia de la natillera.
- Para desembolsar préstamos, la aplicación solicitará la transferencia desde esa cuenta Bancolombia hacia la cuenta externa del prestatario, sujeto a las capacidades y autorizaciones de la integración.
- Para futuras integraciones, permitir recaudos hacia una cuenta bancaria propia de la natillera y evaluar desembolsos desde esa cuenta a la cuenta externa del prestatario, según las capacidades del proveedor.
- Delegar en la pasarela correspondiente la autenticación y autorización del pagador; guardar la referencia de la operación y el estado final reportado.
- Al priorizar una pasarela, consultar su documentación oficial para verificar las capacidades de recaudo, desembolso y consulta o notificación de estado; implementar la integración de acuerdo con esa documentación.

## Requisitos funcionales iniciales

- **RF-01: Natilleras múltiples.** La aplicación permitirá registrar y administrar más de una natillera.
- **RF-02: Usuarios.** Un administrador podrá crear usuarios.
- **RF-03: Roles y permisos.** Cada usuario tendrá exactamente un rol global entre administrador, miembro y prestatario. Los permisos se asignarán por módulo y opción, incluyendo listar, crear, editar y eliminar cuando corresponda.
- **RF-04: Acceso de prestatarios.** Toda persona que reciba un préstamo deberá tener un usuario activo para ingresar al sistema y consultar las opciones autorizadas para su rol. Un miembro que pide un préstamo conserva su rol de miembro. El rol prestatario corresponde a quien recibe préstamos sin ser ahorrador de la natillera: tiene una membresía (con su propio estado) y una cuenta interna para el préstamo, pero no aporta, no ahorra y no recibe recordatorios de aporte.
- **RF-05: Membresías.** Un usuario podrá pertenecer a varias natilleras. Cada pertenencia tendrá su estado y fecha de ingreso.
- **RF-06: Cuentas internas.** Cada membresía tendrá exactamente una cuenta de ahorros interna en su natillera.
- **RF-07: Cuentas bancarias de la natillera.** Cada natillera tendrá una o varias cuentas bancarias propias para recibir y mantener su recaudo. Las cuentas se podrán registrar desde Release 1; Bancolombia será el primer banco cuya integración se evaluará para operaciones desde la aplicación.
- **RF-08: Cuentas bancarias externas de usuarios.** Un usuario podrá registrar el banco y número de sus cuentas externas. En Release 1 serán datos de referencia; las operaciones desde o hacia esas cuentas se consideran para Release 2.
- **RF-09: Aportes.** Cada natillera configurará un monto mínimo, un día de vencimiento mensual y un día de notificación mensual para los aportes. El día de vencimiento predeterminado será el 16; ambos días serán configurables por natillera. Si el día configurado no existe en un mes corto, se usará el último día del mes. Los miembros recibirán recordatorios in-app y por SMS. El aporte es voluntario: se puede pagar cualquier monto, incluso menor que el mínimo, o varios meses juntos; el mínimo y los días configurados sirven de referencia y recordatorio, y no generan mora. En Release 1, el aporte se registrará manualmente; el recaudo integrado se incorporará en un release futuro.
- **RF-10: Retiros.** Los usuarios no retiran directamente: toda salida parte de una solicitud del miembro que un administrador evalúa y aprueba o rechaza. El miembro podrá eliminar su solicitud mientras no esté aprobada. El monto solicitado no podrá superar el saldo disponible de aportes/recaudos, descontando retiros ya ejecutados. En Release 1, una solicitud aprobada se ejecutará manualmente; el retiro afectará el saldo solo cuando se registre como ejecutado y confirmado.
- **RF-11: Préstamos.** En Release 1, un préstamo asociado a una membresía seguirá los estados solicitado, aprobado o rechazado y desembolsado (ver glosario: *desembolsar*). Cada préstamo tendrá una tasa mensual fija durante su plazo y un plazo definido individualmente. Podrá tener cero o una prenda; el sistema asignará al objeto recibido un código de barras único y registrará su descripción, ubicación, recepción y devolución. La prenda permanecerá en custodia hasta que el préstamo esté totalmente pagado. La aplicación no impone topes ni validaciones (monto máximo, plazo, relación con el ahorro, fondos disponibles): el administrador los evalúa manualmente al aprobar. Quien hizo la solicitud podrá eliminarla mientras no esté desembolsada. Un administrador podrá eliminar un préstamo solo si no está liquidado y no tiene registrado su primer pago, sin importar si ya fue desembolsado (ver glosario: *eliminar* y *liquidar*). Un préstamo con primer pago registrado no se elimina; se liquida o se cierra conforme a RF-17. En una integración futura, la aplicación solicitará el desembolso desde la cuenta Bancolombia de la natillera hacia una cuenta externa del prestatario, sujeto a las capacidades y autorizaciones disponibles.
- **RF-12: Cuotas y pagos.** Las cuotas serán mensuales y se calcularán con el sistema francés: cada cuota tendrá un valor fijo e incluirá intereses del período y abono a capital. La aplicación notificará al prestatario un día antes de cada vencimiento. Si una cuota vence sin pago, enviará avisos simultáneamente in-app y por SMS; podrá repetirlos hasta que la cuota quede cubierta. No se cobrarán intereses de mora. Los pagos son abonos libres, como en una cuenta de ahorros: pueden ser de cualquier monto y en cualquier momento, sin obligación de pagar la cuota ni de cubrirla completa. Cada pago se imputa primero a los intereses pendientes y luego a capital, de la cuota más antigua a la más reciente. Una cuota está en mora si, pasada su fecha de vencimiento, los pagos aplicados no cubren su valor. En Release 1, los pagos se registrarán manualmente.
- **RF-13: Listados.** El MVP ofrecerá listados de las entidades, con acceso controlado por los permisos asignados a cada rol. No se requieren reportes analíticos en esta versión.
- **RF-14: Transferencias internas.** En Release 1, un administrador podrá registrar manualmente transferencias entre cuentas internas de una misma natillera. Cada transferencia identificará origen, destino y monto; al confirmarse debitará la cuenta de origen y acreditará la de destino. Las transferencias entre cuentas de natilleras distintas no estarán permitidas.
- **RF-15: Autenticación con OAuth 2.0 (Google).** La aplicación permitirá iniciar sesión con una cuenta de Google mediante OAuth 2.0 / OpenID Connect (flujo de código de autorización con PKCE). La autenticación se delegará en Amazon Cognito, con Google como proveedor federado (AD-05); la aplicación móvil y la API trabajarán con los tokens emitidos por Cognito y no con los de Google. Solo podrán ingresar usuarios previamente creados por un administrador (RF-02) y en estado activo: el sistema los identificará por el correo verificado de Google y, en el primer ingreso, vinculará al usuario el identificador único que Cognito asigna a esa identidad (`sub` de Cognito), que se usará en los ingresos posteriores. Un intento de ingreso con una cuenta de Google sin usuario registrado se rechazará y no creará ningún usuario. Google no asigna roles; el rol y los permisos siguen siendo los del usuario en la aplicación. La arquitectura será extensible a otros proveedores federados en releases posteriores. Solo se solicitarán los alcances `openid`, `email` y `profile`, y la aplicación no guardará tokens de Google. Un usuario desactivado no podrá ingresar aunque Google autentique su cuenta.
- **RF-16: Intereses por préstamo.** El administrador podrá consultar, por préstamo, los intereses programados (según el plan de cuotas) y los efectivamente cobrados (según los pagos imputados), con totales por natillera. El reparto de intereses entre los asociados lo realiza el administrador fuera de la aplicación; al quedar pagado un préstamo, podrá repartir sus intereses entre los asociados en proporción al monto ahorrado por cada uno hasta ese momento.
- **RF-17: Cierre de préstamos.** Un préstamo desembolsado con primer pago registrado se cierra de dos maneras: (a) **liquidado**, cuando la suma de los pagos imputados cubre todo lo adeudado, ya sea pagando todas las cuotas o con un solo pago; el sistema lo marca como liquidado de forma automática al registrarse el pago que lo completa, conservando la fecha en que se completó; (b) **cerrado sin liquidar por el administrador**, cuando el administrador decide cerrarlo con deuda pendiente, en cualquier momento, con motivo obligatorio. Cada natillera fija su propia fecha límite de cierre. Si el cierre sin liquidar ocurre en o después de esa fecha y la deuda no fue saldada, la prenda se conserva como parte del pago; si el prestatario paga o salda su deuda, la prenda se devuelve. El motivo, quién cerró el préstamo y cuándo quedan registrados. Un préstamo cerrado por cualquiera de las dos vías no admite nuevos pagos ni genera nuevos avisos de cuota o de mora, y conserva todo su historial y los intereses cobrados hasta ese momento (RF-16). Un préstamo cerrado no se elimina (RF-11). Un préstamo cerrado no se reabre; si se requiere continuar la relación crediticia, se crea un préstamo nuevo.

## Matriz inicial de permisos

| Módulo | Administrador | Miembro | Prestatario |
|---|---|---|---|
| Usuarios | Listar, crear, ver, editar y desactivar usuarios | Ver su propio perfil | Ver su propio perfil |
| Inicio (home) | Ver resumen de todas las natilleras y sus datos | Ver su propio resumen | Ver su propio resumen |
| Préstamos vigentes | Listar, crear, ver, editar y gestionar estados del préstamo | Ver sus propios préstamos | Ver sus propios préstamos |
| Cuenta de ahorros | Listar, crear, ver, editar y gestionar cuentas | Ver su propia cuenta | Ver su propia cuenta, si tiene una membresía asociada |

Los miembros y prestatarios tienen permisos de solo lectura, salvo eliminar sus propias solicitudes de retiro y de préstamo en los casos permitidos, y no pueden consultar registros de otras personas. Los intereses por préstamo (RF-16) solo los consulta el administrador. En los registros financieros, las correcciones se realizan mediante anulación conservando el historial, no mediante borrado físico. Esta matriz es la configuración inicial; los permisos podrán ampliarse al agregar módulos y necesidades.

## Reglas y decisiones pendientes

- Quién crea las solicitudes de préstamo: la matriz asigna la creación al administrador, pero el miembro puede eliminar su propia solicitud.
- Si el miembro puede pedir retiros parciales o hay un monto mínimo de retiro.
- Si un abono extra a capital recalcula el plan de cuotas y los intereses futuros, o el plan inicial se mantiene como referencia.
- Si la aplicación debe calcular o registrar el reparto proporcional de intereses entre asociados, o solo mostrar los intereses cobrados.
- Si se pueden anular otras operaciones confirmadas (aportes, pagos, retiros) además de los préstamos no desembolsados; en Release 1 no.
- Matriz de permisos: faltan aportes, retiros, transferencias, natilleras, cuentas bancarias, prendas, evidencias y notificaciones.
- Creación del primer administrador, necesario porque el ingreso con Google exige un usuario existente (RF-15).
- El objetivo menciona reportes, pero RF-13 indica que no se requieren reportes analíticos.


## Criterios iniciales de aceptación

- Se pueden crear dos natilleras y administrar sus datos por separado.
- Un usuario tiene un único rol global y puede pertenecer a dos natilleras, con una cuenta interna independiente en cada membresía.
- El rol global del usuario se conserva al consultar sus membresías en distintas natilleras.
- Toda persona que recibe un préstamo puede iniciar sesión como prestatario y solo accede a módulos y opciones autorizados para su rol.
- Un usuario activo creado por un administrador puede iniciar sesión con su cuenta de Google cuyo correo verificado coincide con el suyo; una cuenta de Google sin usuario registrado o un usuario desactivado no puede ingresar, y el rol del usuario no cambia por autenticarse con Google.
- El administrador puede gestionar los módulos de la matriz; miembros y prestatarios solo consultan sus propios datos.
- El administrador puede consultar y gestionar todas las natilleras; los miembros y prestatarios solo acceden a sus propios datos.
- En Release 1, un administrador puede registrar manualmente aportes, retiros, préstamos y pagos/abonos con fecha, monto, cuenta o membresía relacionada y usuario responsable.
- El mínimo, el día de vencimiento y el día de notificación del aporte pueden configurarse por natillera; el vencimiento predeterminado es el 16 y los días inexistentes en meses cortos se ajustan al último día del mes.
- Una solicitud de retiro aprobada o rechazada conserva su resultado; solo un retiro ejecutado y confirmado modifica el saldo.
- Cada préstamo conserva su solicitud y su resultado de aprobación o rechazo; solo pasa a desembolsado cuando se registra la entrega del dinero.
- Cada préstamo conserva su propia tasa mensual, fija durante todo su plazo.
- Un préstamo puede existir sin prenda o tener una sola; cada prenda tiene un código de barras único, puede localizarse por ese código y su devolución se registra solo cuando la deuda está saldada.
- La primera cuota vence un mes después del desembolso; las siguientes vencen mensualmente en el mismo día, ajustándose al último día en meses cortos. Las cuotas se calculan con el sistema francés; el prestatario recibe un aviso un día antes y los avisos de mora se envían simultáneamente in-app y por SMS, pueden repetirse hasta el pago y no generan intereses de mora.
- Un retiro no puede superar el saldo disponible formado por los aportes/recaudos recibidos menos los retiros ya ejecutados.
- Un miembro que pide un préstamo sigue siendo miembro; un prestatario tiene membresía y cuenta interna, no aporta y no recibe recordatorios de aporte.
- Un aporte puede ser menor que el mínimo o cubrir varios meses, y no genera mora.
- Un pago de préstamo puede ser de cualquier monto; se imputa a intereses y luego a capital, de la cuota más antigua a la más reciente, y una cuota no cubierta tras su vencimiento genera avisos de mora sin intereses de mora.
- Un préstamo solo puede eliminarse si no está liquidado y no tiene registrado su primer pago.
- Un préstamo desembolsado pasa a liquidado cuando los pagos cubren todo lo adeudado, incluso con un solo pago. Un préstamo cerrado sin liquidar requiere motivo obligatorio registrado con quién y cuándo. Un préstamo cerrado no admite pagos ni genera avisos.
- La prenda se devuelve cuando el préstamo queda liquidado o la deuda se salda; si se cierra sin liquidar en o después de la fecha límite de la natillera, la prenda se conserva como parte del pago.
- Un préstamo cerrado sin liquidar no se reabre; para continuar se crea un préstamo nuevo.
- El administrador consulta, por préstamo, los intereses programados y los cobrados, y los totales por natillera.
- Las operaciones registradas manualmente como realizadas directamente en una cuenta bancaria incluyen comprobante en formato JPG, PNG o PDF.
- Los archivos de evidencia se almacenan en S3 privado; MongoDB conserva referencias y metadatos, no el contenido binario.
- Cada operación admite hasta 5 evidencias, con un máximo de 10 MiB por archivo y 50 MiB en total.
- El saldo de una cuenta interna corresponde a sus operaciones confirmadas: aportes y otros abonos menos retiros y otros cargos aplicables.
- Los montos se aceptan con un máximo de dos cifras decimales y se conservan con esa precisión en el historial.
- Una operación pendiente o rechazada no cambia el saldo; las operaciones registradas conservan su historial y no se reemplazan al calcularlo.
- Las operaciones financieras corregidas o anuladas conservan su registro histórico y no se borran físicamente.
- En Release 1, una transferencia interna confirmada debita la cuenta de origen y acredita la cuenta de destino de la misma natillera; no se ejecutan movimientos bancarios desde la aplicación.
- Cada natillera puede registrar una o varias cuentas bancarias propias, diferenciadas de las cuentas de ahorro internas de los miembros y de las cuentas externas de los usuarios.
- Los listados muestran únicamente la información de la natillera seleccionada y respetan los permisos del usuario; no mezclan datos de distintas natilleras.

Estos criterios son preliminares y se deben completar cuando se definan las reglas pendientes.
