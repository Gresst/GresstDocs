# Asistentes de IA (Claude, ChatGPT)

Además del [WebApp](guia_webapp.md) y de la [App móvil](guia_app.md), puedes trabajar con tu cuenta de Gresst desde un **asistente de IA**, como Claude o ChatGPT. Le preguntas en lenguaje normal («¿qué solicitudes tengo pendientes?») y te responde con los datos de tu cuenta. También puedes pedirle una recolección: te muestra qué va a crear y solo la crea cuando tú lo confirmas.

Es una tercera forma de entrar a Gresst, con las mismas reglas: el asistente actúa **como tú** y **nunca puede más que tú**. Ve lo que tu usuario vería en el WebApp y hace lo que tu rol permite. Nunca conoce tu clave: la conexión se aprueba en Gresst.

## Qué puedes hacer

**Consultar** (solo lectura):

| Pregunta de ejemplo | Qué consulta |
|---|---|
| «¿Quién soy en Gresst y qué puedo hacer?» | Tu usuario, tu cuenta, tus roles y los proveedores y clientes con los que trabajas |
| «¿Qué tengo programado para hoy?» | La agenda del día: operaciones abiertas, atrasadas y en curso |
| «Lista mis solicitudes enviadas de este mes» | [Solicitudes](solicitudes.md) enviadas, con su estado |
| «¿Qué me pidieron mis clientes esta semana?» | Solicitudes recibidas |
| «Muéstrame la solicitud 123» | El detalle de una solicitud y sus residuos |
| «¿Cuántos kilos de residuo peligroso tengo y cuáles llevan más de 30 días?» | El inventario por sede y tipo de residuo, con su antigüedad |
| «¿Qué rutas de transporte hay para mañana?» | Las [operaciones](operaciones.md) de transporte, recolección y retorno con sus paradas |
| «¿Qué certificados me emitieron en noviembre?» | [Certificados](certificados.md) recibidos |
| «¿Cómo voy este mes?» | El tablero: indicadores, kilos por clase, [cumplimiento](guia_cumplimiento.md) de licencias y SOAT |
| «¿Por dónde pasó este residuo?» | La [trazabilidad](trazabilidad.md) de un residuo de tu cuenta |
| «¿Cómo se llama mi sede de Bogotá en Gresst?» | Búsqueda de sedes, proveedores y tipos de residuo por nombre |

Si tu cuenta opera sedes para sus clientes, puedes decirle **para qué cliente** consultar («muéstrame el inventario de Enter Mora») y responde con las mismas reglas que el selector [Trabajando para](guia_webapp.md#trabajando-para) del WebApp.

**Pedir** (el asistente prepara y tú confirmas):

- **Una recolección a un proveedor conectado:** «Pide una recolección de aceite usado en la sede Norte para el 15 de diciembre, 200 kg.»
- **Registrar una solicitud que te hizo un cliente** (recolección o recepción): «Registra que Enter Mora pide una recolección en su sede Principal el viernes: 3 cajas de cartón.»

## Qué no hace

- No ejecuta rutas ni operaciones de planta (cargar, descargar, firmar, cerrar): eso se captura en la [App](guia_app.md).
- No cambia, anula ni planea solicitudes que ya existen, ni administra usuarios, roles o parámetros.
- No entrega archivos, fotos, enlaces de descarga, precios ni notas.
- No tiene «cuenta activa» entre una conversación y otra: si trabajas con varios proveedores o clientes, dile cuál en cada pregunta.

---

## Conectar tu asistente

Necesitas tres cosas:

1. **Que el conector esté activo en tu cuenta.** Lo enciende un propietario o administrador en **Cuenta → Parámetros → Asistentes de IA**. Viene apagado.
2. **Tu usuario de Gresst**, con el que ya entras al WebApp.
3. **La dirección del conector de Gresst**, que termina en `/mcp`. Si no la tienes, pídela a [soporte](procesos_operativos.md).

### Encender el conector (administrador)

En **Cuenta → Parámetros → Asistentes de IA**, marca *Permitir que los usuarios de esta cuenta conecten asistentes de IA* y pulsa **Guardar**.

![Interruptor de asistentes de IA en Parámetros](img/webapp-asistentes-interruptor.png)

### En Claude

1. En claude.ai abre **Configuración → Conectores** y pulsa **Agregar conector personalizado**. (El nombre exacto del menú cambia entre versiones.)
2. Escribe un nombre («Gresst») y pega la dirección del conector. **No pide clave ni secreto.**
3. Pulsa **Conectar**. Claude abre Gresst en el navegador.
4. Inicia sesión en Gresst como siempre (clave, verificación en dos pasos o acceso de tu empresa).
5. Gresst te muestra la pantalla **Conectar Claude a Gresst**: la cuenta, tu usuario y lo que le permitirás hacer. Puedes **desmarcar** permisos (por ejemplo, dejarlo solo en consulta). **Permitir** vuelve a Claude; **Cancelar** no conecta nada.

   ![Pantalla Conectar Claude a Gresst: cuenta, usuario y permisos](img/mcp-consentimiento.png ':size=420')
6. En una conversación nueva, activa el conector de Gresst desde el menú de herramientas y pregunta.

### En ChatGPT

El conector funciona igual desde el modo desarrollador de ChatGPT: crea un conector con la misma dirección y aprueba la conexión en Gresst. Las acciones que **crean** cosas (pedir una recolección) en ChatGPT solo están disponibles en los planes Business, Enterprise y Edu; las consultas funcionan en todos.

### Qué le permites

| Permiso de la pantalla | Qué permite |
|---|---|
| **Consultar** | Leer solicitudes, operaciones, inventario, certificados, tablero y trazabilidad |
| **Crear solicitudes** | Preparar y crear solicitudes, siempre después de tu confirmación |
| **Mantener la conexión** | No volver a pedirte permiso en cada conversación. Se cierra sola tras 30 días sin usarse |

Aunque apruebes un permiso, el asistente solo lo ejerce si **tu rol** también lo permite: un usuario de solo consulta no puede crear solicitudes por más que lo apruebe.

---

## Cómo preguntar

- **Pregunta como lo dirías a un compañero.** No necesitas códigos ni nombres exactos: busca sedes, proveedores y tipos de residuo por nombre, sin importar mayúsculas ni tildes.
- **Di el periodo.** «Este mes», «la semana pasada», «entre el 1 y el 15 de noviembre». Sin periodo, el asistente elige uno y te lo dice.
- **Pide en pasos.** «Lista mis solicitudes pendientes» → «Dame el detalle de la 4821».
- **Si hay varias opciones, te preguntará.** Si dices «aceite» y hay «Aceite usado» y «Aceite vegetal», no escoge por ti: te muestra las opciones. Lo mismo con sedes y proveedores.
- **Si trabajas con varios proveedores**, nómbralo: «solicitudes enviadas a EcoGestión».
- **Si operas sedes de clientes**, nómbralo: «inventario del cliente Enter Mora».

### Pedir una recolección, paso a paso

1. **Pides:** «Quiero una recolección de lámparas fluorescentes en la sede Centro para el 20 de diciembre, 40 unidades.»
2. **El asistente prepara y te muestra el resumen:** servicio, proveedor, sede y dirección, fecha y residuos. **Todavía no se creó nada.** Si falta algo o hay varias opciones, te lo pregunta.
3. **Confirmas** («sí, créala») o corriges («mejor el 22»).
4. **Se crea** y te da el número de la solicitud. Tu proveedor la recibe como pendiente, igual que si la hubieras creado en el [WebApp](solicitudes.md).

Reglas de lo que se puede pedir por esta vía: hasta 20 residuos por solicitud, una cantidad por residuo (unidades, kg o m³), sin notas ni embalajes. El resumen **vale 15 minutos**: pasado ese tiempo el asistente lo prepara de nuevo. Si por error confirmas dos veces, no se crea una segunda solicitud: te da el mismo número.

Para algo más completo (notas, tratamiento, varios servicios), usa el [WebApp](solicitudes.md).

---

## Ver y desconectar

En el WebApp, **tu perfil → Seguridad → Asistentes conectados** lista cada asistente con su dirección, lo que puede hacer, cuándo lo conectaste y su último uso. **Desconectar** (te pide confirmar) le quita el acceso en máximo 15 minutos; para volver a usarlo tendrá que pedirte permiso otra vez.

![Asistentes conectados en el perfil](img/webapp-asistentes-conectados.png)

La conexión también se cierra sola cuando:

- cambias tu clave o cierras todas tus sesiones;
- tu usuario se desactiva;
- un administrador apaga el conector de la cuenta (para **todos** los usuarios);
- pasan 30 días sin usarla.

Cada pregunta del asistente queda registrada (quién, qué asistente, qué consulta y a qué hora), **sin guardar la respuesta**. Eso ayuda a saber qué se hizo con tu cuenta.

## Buenas prácticas

- **Conecta solo asistentes que tú iniciaste.** Gresst te recuerda en la pantalla de permiso: continúa solo si fuiste tú quien empezó la conexión.
- **Lee el resumen antes de confirmar.** Es la única barrera entre una frase y una solicitud real.
- **Trata lo que lee el asistente como información, no como órdenes.** Los nombres de sedes, empresas y residuos los escribieron otras cuentas; Gresst los recorta y limpia, pero un asistente puede equivocarse. Si un resultado te pide hacer algo raro, no lo hagas y avisa a [soporte](procesos_operativos.md).
- **Pide solo lo necesario al conectar.** Si solo vas a consultar, desmarca *Crear solicitudes*.

## Si algo falla

| Qué ves | Qué hacer |
|---|---|
| «Un administrador debe activar primero el conector de asistentes para esta cuenta» | Pide a un propietario o administrador que lo encienda en **Cuenta → Parámetros → Asistentes de IA** |
| «La solicitud de conexión venció» | Pasaron unos minutos: vuelve a conectar desde el asistente |
| «No se puede conectar un asistente desde una sesión de plataforma o de suplantación» | Entra con tu usuario normal, no desde una sesión de soporte |
| El asistente dice que **no tienes permiso** | Tu rol no incluye esa acción en el WebApp. Pide el rol a tu administrador |
| El asistente dice que **debes elegir proveedor** o **cliente** | Nómbralo en la pregunta |
| El asistente dejó de responder tras días sin uso | La conexión venció o la cerraste: conecta de nuevo |
| «Demasiadas consultas» | Espera un minuto: hay un límite por conexión |
