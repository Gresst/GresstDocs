# Trabajar conectados

Cuando dos empresas que trabajan juntas tienen cuenta en Gresst —un **cliente** que contrata servicios y un **proveedor** que los presta— pueden **conectar sus cuentas**. El cliente pide servicios, aprueba lo que el proveedor registra a su nombre y recibe sus certificados; los residuos que una transfiere le llegan a la otra como entrega. Nadie vuelve a digitar lo que ya registró la otra cuenta.

Si una de las dos empresas no tiene cuenta, o no están conectadas, todo sigue funcionando: la cuenta que sí está en Gresst registra por su lado.

---

## Qué es una conexión

- Es un acuerdo **entre dos cuentas**, no entre dos usuarios. Se hace una sola vez.
- Cada cuenta **conserva sus propios datos**. Conectarse no mezcla catálogos ni inventarios: lo que se comparte son las **solicitudes**, las **entregas** y los **certificados** entre las dos.
- Al conectarse, cada una ve **en modo lectura** el historial que la otra ya tiene sobre su empresa (solicitudes y certificados anteriores).
- Una misma empresa puede ser tu cliente y tu proveedor a la vez: la conexión es una sola.

---

## Conectarse

**Configuración → Terceros** muestra tus terceros como tarjetas. La insignia de cada tarjeta dice cómo estás relacionado con esa empresa; las acciones están en su ficha, en **Resumen**, en la tarjeta **Relación**:

| Estado | Qué significa |
|--------|---------------|
| **Conectado** | Trabajan conectados. |
| **Invitación enviada** | Invitaste a esa empresa y aún no responde. |
| **Por responder** | Esa empresa te invitó; en **Relación** pulsa **Aceptar** o **Rechazar**. |
| *(sin insignia)* | **Sin cuenta**: no hay conexión. En **Relación** pulsa **Cuenta propia** para invitarla a trabajar contigo en Gresst. |
| **Subcuenta** | Es una [subcuenta](guia_subcuentas.md) tuya: no necesita conexión. |

- Al **crear un tercero**, Gresst pregunta una sola vez si quieres invitarlo. **No se envía nada** si respondes *No, gracias*.
- Después puedes invitarlo desde la tarjeta **Relación** de su ficha, con **Cuenta propia**.
- Si tiene cuenta, recibe la invitación en su WebApp; si no, un correo para crear su cuenta.
- Para invitar, el tercero necesita su **identificación** (NIT o documento).
- Una **subcuenta** y el proveedor que la administra no se conectan: ya están relacionados, así que no se les ofrece invitar. Otros proveedores sí pueden invitarla. Ver [Subcuentas](guia_subcuentas.md#trabajar-con-varios-proveedores).
- Si te invita una empresa que todavía no tienes como tercero, la invitación aparece **encima de la lista** con **Aceptar** y **Rechazar**. Al aceptar, se agrega a tus terceros.

**La ficha de un tercero conectado:** el **nombre y la identificación** no se editan; vienen de su cuenta ("Conectado en Gresst como …").

- Si es tu **proveedor**, solo verás **Resumen** y **Contactos**: sus sedes, vehículos y catálogo los administra él en su cuenta.
- Si es tu **cliente**, sus **sedes, materiales y precios** siguen siendo **tuyos** y se editan como siempre: con ellos operas tus rutas, recepciones y certificados, y son lo que el cliente ve en *Lo que mis proveedores tienen de mí*. Él tiene además sus propias sedes y sus propios tipos. La correspondencia entre los de él y los tuyos la confirmas tú, que recibes.

---

## Si contratas servicios

Trabajas en las secciones **Solicitudes** (pestaña **Enviadas**), **Documentos** y **Red**.

### Pedir un servicio

1. **Solicitudes → Enviadas → Nueva solicitud.**
2. **Proveedor (destinatario):** elige tu proveedor (aparece con el nombre de su cuenta).
3. **Punto de recolección:** una sede tuya. Gresst propone la sede que el proveedor tiene de ti si coinciden la dirección y la ubicación. Si no tiene ninguna, él crea su registro con tu nombre, dirección y ubicación. También puedes tomar una sede que él ya tiene de ti: se copia como sede tuya y, si tienes una cerca, Gresst pregunta si es la misma.
4. **Punto de recepción:** una planta del proveedor, de su lista. En transporte es **opcional**; él elige la planta cuando programa la recolección. En recepción (tú llevas el residuo) es obligatorio.
5. **Ítems:** cada ítem es un tipo de **tu** catálogo. Si lleva inventario, eliges el residuo que generaste y la cantidad a reservar; si no, una cantidad estimada. Indicas a qué tipo de él corresponde, si aún no está confirmado. Si lo tomaste de su catálogo, la correspondencia nace confirmada. Los tratamientos son los del proveedor. No se piden precios: los fija él.
6. Si él no tiene un tipo equivalente, esa línea no se puede enviar. El formulario lo dice y ofrece **avisarle** por correo con los datos del tipo; cuando lo cree para ti, aparece en su catálogo.
7. Guarda o confirma. La solicitud le llega a tu proveedor como **borrador** para que la revise; tú la sigues en *Solicitudes a proveedores*. Él ve su tipo y su sede, con tu nombre como referencia.

El vehículo y el conductor que llevas (cuando tú entregas en la planta) se corresponden solos: por **placa** y por **número de identificación**. Si él no los tiene vinculados a tu empresa, se crean con tus datos.

Cuando un proveedor agrega un tipo para ti, puede avisarte (*A agregó "Aceites minerales usados" para ti — ¿es uno de tus materiales?*) para que lo correspondas antes de pedir. Es opcional.

¿Quieres ver lo que él tiene registrado de ti? **Lo que mis proveedores tienen de mí**. Cómo se reservan las cantidades: [Solicitudes](solicitudes.md#cantidades).

### Aprobar lo que el proveedor registra a tu nombre

Cuando tu proveedor crea una solicitud a nombre de tu empresa, **no se ejecuta hasta que la apruebes**:

- Al propietario de tu cuenta le llega un **correo** ("… te pide aprobar la solicitud N").
- En el menú, **Solicitudes a proveedores** muestra un **contador** con las pendientes.
- En la lista, la solicitud aparece como **Por aprobar**, con la columna **Responder antes de**.
- Desde el menú **⋮** de la fila: **Aprobar** (queda activa y el proveedor puede ejecutarla) o **Rechazar**.

Tienes **3 días hábiles** (lunes a viernes). Si no respondes, la solicitud **se cancela**; nunca se aprueba sola.

Aprobar y rechazar requiere el permiso de gestionar solicitudes a proveedores; ver la lista, el de consultarlas.

### Crear solicitudes sin aprobación

Si tu proveedor opera tus sedes y no quieres aprobar cada solicitud, abre su ficha en **Configuración → Terceros** y activa **El gestor crea mis solicitudes sin mi aprobación**. Conviene hacerlo al poner en marcha el servicio.

- Desde ese momento, lo que tu proveedor confirme a tu nombre queda **listo para planear**.
- Las solicitudes que ya estaban esperando tu aprobación **siguen esperándola**.
- Solo tú puedes activarlo o apagarlo; tu proveedor ve si está activo. Empieza apagado.
- Vale mientras estén conectados.

### El origen por punto de lo que pides

Si lo que pides viene de [pacas de tus sedes](etiquetas.md), tu proveedor ve en cada ítem y en su entrega los kilos por punto:

- De cada sede tuya, el **nombre y el municipio**.
- La **dirección**, solo si activas **Compartir la dirección de los puntos generadores** en **Administración → Parámetros**. Está apagada al inicio y se aplica a lo que envíes desde que la cambias.
- Lo que venga de sedes de otras empresas, sumado como **otro origen**, sin nombre.

No ve otros datos de tus sedes. Tú sigues viendo el detalle completo.

### Cuando tu solicitud se cierra

En **Solicitudes a proveedores** ves si una solicitud se cerró, **por qué** y la **fecha**:

| Motivo | Significa |
|--------|-----------|
| **Completada** | El proveedor terminó el servicio |
| **Vencida** | Pasó el plazo sin que se ejecutara lo pendiente |
| **Cerrada por supervisor** | Un supervisor del proveedor la cerró |
| **Cancelada** | Se anuló, se rechazó o venció la aprobación |

No ves las notas del cierre ni quién del proveedor lo hizo. Al cerrarse, lo que no se ejecutó libera su reserva y vuelve a estar disponible en tu inventario. Más sobre los cierres: [Cierres y vencimientos](guia_cierres.md).

### Lo que tu proveedor tiene de ti

**Red → Terceros →** ficha de tu proveedor. Ves, en modo lectura, lo que él tiene registrado de tu empresa: **Sedes**, **Residuos**, **Materiales**, **Vehículos** y **Contactos**. Eso aparece en el selector como *Del catálogo de [proveedor]* y puedes adoptarlo como tipo o sede propios. Los puntos de recepción salen de su lista de plantas.

### Certificados

**Documentos →** certificados recibidos: los certificados que tus proveedores te publicaron, con enlace al PDF. Un certificado publicado no se modifica; si el proveedor lo anula, lo verás como *Anulado*.

Si el ítem salió de un tipo tuyo, el certificado trae la columna **Tu referencia**, con el nombre que tenía tu tipo al pedir. En tu cuenta queda ligado a **tu residuo**: el inventario lo muestra dispuesto, con el certificado. Si lo anulan, el residuo sigue dispuesto y queda marcado *certificado anulado, pendiente de reemplazo*.

---

## Si prestas servicios

### Registrar una solicitud a nombre de un cliente conectado

Cuando confirmas una solicitud para un cliente conectado:

- Queda **Esperando aprobación del cliente** y **no se puede ejecutar**.
- El cliente recibe un correo y tiene **3 días hábiles** para aprobarla o rechazarla. Si no responde, se cancela.
- Las solicitudes que el propio cliente te envía llegan como **borrador** a tu lista: no necesitan su aprobación. Cada ítem trae la correspondencia que él propuso con un tipo tuyo. La confirmas o la corriges antes de ejecutarla. Al corregir, Gresst sugiere los tipos que configuraste para ese cliente, los que comparten códigos (LER, Y, A/B, UN) o crear un tipo tuyo rellenado con el nombre y los códigos que él envió. Si el de él está marcado como peligroso y el tuyo no, hace falta una justificación.

Si tu cliente [permitió crear solicitudes sin su aprobación](#crear-solicitudes-sin-aprobación), no espera: queda activa al confirmarla. Se activa una sola vez, desde su cuenta; inclúyelo en la puesta en marcha del servicio.

Con clientes **sin cuenta** o no conectados, la solicitud queda activa al confirmarla.

### Publicar certificados

En **Documentos → Certificados → Emitidos**, **Publicar** deja el certificado visible en la cuenta de tu cliente conectado.

---

## Entregas entre cuentas conectadas

Cuando le **transfieres** residuos a una cuenta conectada contigo:

- **Quien envía:** la Transferencia saca el residuo de tu inventario y le envía una **entrega**. En tu lista de Transferencias verás su estado: *Enviada al receptor*, *Sin respuesta del receptor*, *Recibida*, *Rechazada* o *Cerrada sin confirmar*.
- **Quien recibe:** le llega un correo y la ve en **Operaciones → Recepción**, pestaña **Abiertas**, en *Entregas por recibir* (el menú muestra cuántas hay). Junto a la entrega ve las **fotos y adjuntos** que quien envía tomó de esos residuos; no ve ningún otro archivo de sus operaciones.
  - **Recibir:** eliges tu punto de recepción y, por cada residuo, **tu propio tipo de residuo** y lo que realmente llegó (viene prellenado con lo declarado). Se crea un residuo nuevo en tu inventario; lo que declaró quien envía no cambia y las dos cifras quedan guardadas.
  - **Rechazar:** con un motivo. Nada entra a tu inventario y quien envía registra la devolución.
- **Transportador conectado (opcional):** al hacer la Transferencia, quien envía puede elegir un **Transportador** entre sus cuentas conectadas. El transportador recibe un correo y ve la entrega en **Operaciones → Transporte**, pestaña **Abiertas**, en *Entregas a transportar*: registra la **recogida** y luego la **entrega** (fecha, vehículo y conductor). Su inventario no cambia. Quien recibe ve en su bandeja quién transporta y cuándo se recogió y entregó.
- Quien recibe tiene **5 días hábiles** para responder.
- **Si no responde a tiempo**, quien envía puede usar **⋮ → Cerrar sin confirmación** en la Transferencia. Queda marcada así para las dos cuentas; si quien recibe la registra después, igual se enlaza.
- **Si la rechaza**, quien envía usa **⋮ → Registrar devolución**: los residuos vuelven a su inventario, en el depósito de donde salieron, con las cantidades declaradas. Es el mismo residuo; no hace falta una correspondencia nueva. Se puede rechazar un residuo de la entrega y recibir los demás.
- Una entrega en el sentido contrario es una entrega nueva, del residuo de la otra cuenta, con sus propias correspondencias.

Si la otra empresa no tiene cuenta o no están conectadas, la Transferencia saca el residuo de tu inventario y lo pasa a ese tercero, sin entrega.

### Ver el recorrido de un residuo

En **Indicadores → Reportes → Trazabilidad**, al elegir un residuo que pasó por cuentas conectadas aparece **Recorrido entre empresas**: *de dónde vino* y *a dónde fue*, con la empresa, el tipo de residuo, las fechas, las operaciones, la planta y las cantidades de cada paso. Nunca se muestran precios ni notas internas. Si tu residuo se consolidó con el de otros clientes, ves el resultado y lo que pasó después, pero no los residuos de los otros clientes.

---

## Desconectarse

Desde la ficha del tercero, en **Relación → Desconectar** (cualquiera de las dos cuentas). Dejan de intercambiar documentos nuevos; lo que ya compartieron sigue visible para ambas, con sus archivos (el PDF de un certificado, las fotos de una entrega). Lo que cualquiera registre después de desconectarse ya no lo ve la otra. Las correspondencias quedan inactivas. Si las mismas cuentas vuelven a conectarse, se ofrecen otra vez para confirmar.

---

## Preguntas frecuentes

**No veo a mi proveedor al pedir un servicio.** Revisa en **Terceros** que aparezca como *Conectado*. Si está *No conectado*, invítalo o pídele que te invite.

**No puedo cambiar el nombre de un tercero.** Está conectado: su nombre viene de su cuenta en Gresst.

**Mi sede no aparece en el punto de recolección.** El formulario usa tus sedes. Si el proveedor no tiene una que coincida por dirección y ubicación, él crea su registro al confirmar la correspondencia. Lo que ya tiene de ti se ve en *Lo que mis proveedores tienen de mí*.

**No puedo enviar un ítem.** El proveedor no tiene un tipo equivalente. Avísale desde el formulario para que lo cree; cuando lo tenga, podrás corresponderlo.

**Cambié los códigos de mi tipo y la correspondencia pide confirmación.** Quien recibe tiene que confirmarla de nuevo. Renombrar el tipo no la cambia.

**No puedo editar los datos técnicos de un vehículo.** La cuenta propietaria está conectada contigo y los administra ella: lo ves como *arrendado de* esa cuenta. Tú editas el alias, si está activo para ti, los conductores y tu depósito.

**Una solicitud desapareció de "Por aprobar".** Si pasaron los 3 días hábiles, se canceló. Pídele al proveedor que la registre de nuevo.

Reglas de cada operación: [Casos por operación](casos_entrada_salida_residuos.md).
