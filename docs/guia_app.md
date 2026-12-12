# Guía App móvil

> Esta guía describe la app móvil de Gresst para conductores, personal de campo y quien registra residuos en una sede (iOS/Android).

## Acceso al sistema

![Pantalla de inicio de sesión de la App](img/app-login.png ':size=280')

La pantalla de inicio de sesión pide **correo** y **contraseña**. Si olvidaste tu clave, el enlace **"¿Olvidaste tu contraseña?"** te guía por 3 pasos: ingresar tu correo → ingresar el código que te llega por email → definir una nueva clave.

---

## Pestañas

Al abrir la app con sesión iniciada, verás abajo estas pestañas, con los mismos nombres que las secciones del [WebApp](guia_webapp.md). Nadie te pregunta un rol: salen de lo que tu cuenta y tu usuario pueden hacer.

- **Inicio** — lo que te toca hoy, tu sede y tu vehículo.
- **Residuos** — lo que hay en tu sede y en tu vehículo. La ves si consultas el inventario de alguna sede o tienes un vehículo.
- **Nuevo** (al centro) — empezar algo: leer un QR, registrar generación o registrar una recepción. Aparece solo si puedes hacer alguna de esas cosas.
- **Operaciones** — las operaciones abiertas y cerradas, de ruta y de planta. La ves si tienes rutas o planta.
- **Más** — tu cuenta, terceros, configuración y ayuda. Su ícono son tus iniciales, así siempre ves con qué usuario estás conectado.

Mientras la App no ha podido cargar tus permisos (la primera vez, sin señal), solo muestra **Inicio** y **Más**, con un aviso y un botón para reintentar; no muestra de más para quitarlo después. Los permisos se guardan **para cada empresa para la que trabajas**: al cambiar de empresa se cargan los de esa empresa.

La App muestra solo lo que tu rol permite: un **Conductor** ve sus rutas y lo que lleva en el vehículo, quien tiene **Generación** registra en su sede, y el **Operario** ejecuta cualquier operación menos Ajuste; reabrir una ruta o una recepción y cancelar aparecen solo si tu rol lo permite. La App ejecuta lo programado y lo que haces con tus residuos: planear y programar se hacen en la web, aunque tu rol permita planear ([qué permite cada rol](guia_webapp.md#qué-permite-cada-rol)). Si algo que capturaste sin conexión se rechaza por permisos, queda como **no aceptado** con el motivo (ver más abajo).

### Encabezado: sede y Actividad

Si tienes varias sedes asignadas, eliges la sede en el encabezado de Residuos, Nuevo y Operaciones. Con una sola sede, viene fija y no hay selector. Si no trabajas en una sede (por ejemplo, solo conduces), el encabezado muestra el nombre de la pestaña. Inicio no tiene selector: muestra todas tus sedes a la vez.

### Trabajando para un cliente

Si atiendes sedes de clientes, el selector del encabezado empieza por **Trabajando para**: **Mi empresa** o uno de tus **Clientes que operas**, cada uno con su número de sedes. Después eliges la sede de esa empresa. En Inicio el selector muestra solo la empresa.

![Selector Trabajando para: Mi empresa y los clientes que operas, con su número de sedes](img/app-trabajando-para.png ':size=280')

- **Mi empresa:** tus sedes y tus vehículos. Las sedes de tus clientes no aparecen. Si ninguno de tus roles vale para tu empresa, no aparece: entras trabajando para un cliente (el recordado o el primero), y si es uno solo queda fijo.
- **Un cliente:** la App muestra solo lo de ese cliente, y en todas las pantallas una franja dice *Trabajando para* y su nombre, con **Volver a Mi empresa**. Las pestañas son **Inicio** (sus sedes y sus kilos), **Residuos** (lo que hay en sus sedes; con lo marcado, **Agrupar** y **Agrupar y pedir transporte**), **Nuevo** solo si tiene un acopio (leer el QR y registrar pacas) y **Más** (tu perfil, sincronización, ajustes y cerrar sesión). Operaciones, Red y Configuración son de tu empresa.

![Trabajando para un cliente: franja con Volver a Mi empresa y las pestañas del cliente](img/app-trabajando-para-cliente.png ':size=280')

Cada empresa recuerda su última sede, y el teléfono recuerda para quién trabajabas. Lo que capturas sin señal se envía a nombre de la empresa para la que trabajabas al capturarlo, aunque después cambies. Leer el QR de una sede también te cambia de empresa ([Leer un QR](#leer-un-qr)). Si todas tus sedes son de un mismo cliente, la App entra trabajando para él y no hay nada que elegir.

**Sedes de otra empresa.** Cuando eliges una sede que no es de tu empresa ni del cliente para el que trabajas, y en las sedes de Inicio, ves debajo de su nombre el de la empresa a la que pertenece.

![Lista de sedes: la empresa aparece bajo el nombre de las sedes de otra empresa](img/app-sedes-otra-empresa.png ':size=280')

A la derecha está el ícono de QR, que abre el [lector](#leer-un-qr) desde cualquier pestaña, y **Actividad**, con el número de cosas que esperan por ti: capturas por enviar y capturas no aceptadas (ver [Actividad](#actividad)). Dentro de cualquier pantalla, el encabezado muestra además cómo volver.

### Cómo se navega

- Lo que tiene una flecha **›** se abre para verlo: una tarjeta entera (una operación, un residuo, una sede o un vehículo de Inicio, la lista de un proceso de planta) o una fila como **N operaciones atrasadas sin empezar**. Cada cosa se abre por un solo camino; la lista completa de operaciones está en su pestaña.
- Lo que empieza o hace algo es un botón, con su ícono y un verbo: leer un QR, registrar, agrupar, confirmar. Los botones no llevan flecha.
- Lo que no tiene flecha solo informa; por ejemplo, una operación que se trabaja desde la web lo dice en la tarjeta.
- Al tocar, la pantalla se abre de inmediato. Si los datos todavía vienen en camino, ves la forma de la pantalla en gris y se completa sola; una ruta abre con su placa, su fecha y su avance mientras llegan las paradas.
- Las listas muestran primero lo que viste la última vez y se actualizan solas (arriba dice **Actualizando…**). Si lo que ves tiene más de una hora, dice de cuándo es, por ejemplo **Datos de las 8:15**.

---

## Inicio

![Inicio de la App: lo que toca hoy](img/app-inicio.png ':size=280')

Inicio se arma por secciones, cada una con su título arriba, en este orden y solo las que te aplican:

1. **Hoy:** tus operaciones de hoy y las de otros días que siguen en curso, de cualquier tipo (ruta, recepción, planta). Primero las que están en curso; si una viene de un día anterior dice desde cuándo (*En ejecución · desde el 29 de nov.*). Lo de días anteriores que no se ha empezado no se lista: se cuenta en la fila **N operaciones atrasadas sin empezar**; cada una muestra su estado y te lleva a su flujo de trabajo. Una ruta se ve por su vehículo: la placa (y la descripción del vehículo) y debajo su fecha y lo que se hace; si no tiene vehículo asignado dice **Sin vehículo**. Su avance cuenta paradas, por ejemplo *1 de 3 paradas*. Toca la tarjeta para abrirla. Si solo tienes una, por ejemplo tu ruta, aparece destacada y con su avance. Las atrasadas que no has empezado no se listan aquí: al final de la lista, una fila en color de aviso dice cuántas son (*2 operaciones atrasadas sin empezar*); tócala para abrir **Operaciones → Atrasadas**. Quien supervisa puede alternar entre **Mío** y **Todo**; los demás ven lo suyo. La lista completa está en la pestaña [Operaciones](#operaciones). Si no hay nada, el bloque no aparece.
2. **Dónde están tus residuos:** en un solo bloque, tus **sedes** y tus **vehículos**.
   - **Sedes:** cada sede con residuos muestra cuántos kg tiene **peligrosos** y **no peligrosos** (y **sin clasificar**, si hay tipos de residuo sin código LER, Y, A ni B). Si algo pasó el umbral de días de la cuenta, lo avisa (*3 residuos pasaron 15 días*). Primero van las sedes con algo vencido, luego las de más kg peligrosos y luego las que más pesan; se ven tres y **Y N sedes más**. Toca una sede para elegirla y abrir [Residuos](#residuos) en ella.
   - **Vehículos:** solo si conduces. Una fila por cada placa de lo que llevas cargado, con cuántos residuos y kg; lo que se recogió en una ruta sin vehículo asignado va en **Ruta sin vehículo asignado**. Lo que llevas es lo que de verdad está a bordo, de cualquier día: si algo se recogió antes de hoy, la fila lo avisa (*3 desde el 29 de nov*) y lo ves con su fecha. El vehículo de tu ruta en ejecución (o de tu única ruta de hoy) aparece aunque vaya vacío (**Sin carga**). Si ese vehículo tiene el **SOAT o la tecnomecánica** vencidos, por vencer o sin registrar, lo dice debajo de la placa. Toca un vehículo para abrir [Residuos](#residuos) en el vehículo.
3. **Documentos de vehículos:** solo para quien supervisa rutas. Los vehículos de la cuenta con SOAT o tecnomecánica vencidos, por vencer o sin registrar: hasta tres, los vencidos primero, y **Y N vehículos más**. Es un aviso: los documentos se corrigen en la web. Si todo está en orden, el bloque no aparece.

Si todavía no tienes rutas, sede ni vehículo asignados, Inicio te lo dice: se llena con lo que te asignen.

Quien supervisa ve en **Hoy** un selector **Mío / Todo**. **Todo** incluye las operaciones de transporte de otras personas (aquí la ruta de un vehículo, con su estado, a quién está asignada y las paradas que lleva); **Mío** deja solo las que te asignaron a ti:

![Hoy en Todo: una ruta de transporte en ejecución y otras operaciones](img/app-inicio-hoy-todo.png ':size=280')

![Hoy en Mío: solo lo asignado a ti](img/app-inicio-hoy-mio.png ':size=280')

Desde una operación de ruta navegas hacia el detalle de tu trabajo:

```
Inicio u Operaciones → Operación → Paradas → Residuos de la parada → Confirmar/Rechazar residuo
```

---

## Nuevo

![Hoja Nuevo de la App](img/app-nuevo.png ':size=280')

El botón del centro abre una hoja con un botón por cada cosa que puedes empezar, según tus permisos; tócalo fuera de la hoja o en **Cancelar** para cerrarla:

- **Leer QR**: el de una sede o un vehículo te lleva a lo que puedes hacer con él; el de otro registro dice qué es ([Leer un QR](#leer-un-qr)).
- **Registrar generación**.
- **Registrar recepción sin programar**, de lo que llega sin estar programado, si tu cuenta lo permite.

La recepción sin programar abre un formulario con el cliente, el punto de recepción, el punto de recolección, el transportador, el vehículo, la fecha en que ocurrió (hoy o un día anterior, nunca futura) y el tipo de residuo:

![Formulario Registrar recepción directa](img/app-recepcion-sin-programar.png ':size=280')

Tratar, clasificar, transferir o disponer se ejecuta en la App cuando está programado; se programa en la web. Para entregar o disponer residuos sueltos, márcalos en **Residuos**.

Si solo puedes hacer una de estas cosas, el botón lleva su nombre y la abre directamente. Si puedes varias, dice **Nuevo** y las ofrece en una lista. La pantalla se abre sobre donde estabas, y al volver regresas al mismo lugar.

---

## Registrar residuos

**Nuevo → Registrar generación** sirve para anotar lo que se generó sin escribir casi nada.

![Registrar generación: sede, fecha y tarjetas de residuos](img/app-registrar-generacion.png ':size=280')

1. **Sede y fecha** vienen puestas: tu sede y hoy. La fecha nunca puede ser futura.
2. **Lo que registras siempre:** hasta 6 tarjetas con los tipos de residuo de la sede: primero los que el administrador fijó y luego los que más se registraron en los últimos 90 días. Sin historial, buscas en el catálogo de la cuenta. **Otro residuo…** abre la búsqueda para cualquier tipo.
3. En cada tarjeta, **+** y **−** cambian la cantidad en la unidad del tipo. Si el catálogo conoce el peso por unidad, el **peso** se calcula (marcado como **estimado**) y puedes corregirlo.
4. Si el tipo es **peligroso**, ves solo los datos que ese tipo pide, prellenados.
5. Puedes **tomar una foto** de cada tipo (opcional).
6. Puedes registrar **varios tipos a la vez**: **Guardar** los registra todos juntos, con un solo mensaje.

Al sumar con **+** aparece **Agregar foto (opcional)** y, abajo, el resumen de lo que vas a guardar:

![Una cantidad sumada, con foto opcional y el resumen](img/app-registrar-cantidad.png ':size=280')

Con **Otro residuo…** buscas en el catálogo de la cuenta; los tipos peligrosos llevan la etiqueta **Peligroso**:

![Buscar otro residuo en el catálogo de la cuenta](img/app-registrar-otro-residuo.png ':size=280')

### Sin señal y "por enviar"

Si no hay señal, el registro se guarda en el teléfono, dice **"Sin señal: se envía solo cuando vuelva"** y se marca **por enviar** mientras tanto. Al volver la conexión se envía solo, y un reintento nunca lo duplica.

### Leer un QR

![Pantalla Leer QR de la App, con el campo para escribir el código](img/app-leer-qr.png ':size=280')

El lector está a un toque desde cualquier pestaña: el ícono de QR del encabezado, junto a **Actividad**, o **Nuevo → Leer QR** (o **Leer QR de la sede** en la pantalla de registro; si leer es lo único que puedes empezar, el botón del centro se llama **Leer QR**). Lee el [código QR](catalogos.md#código-qr-de-un-registro) de una sede o de un vehículo y te lleva a lo que puedes hacer con él. Si no hay permiso de cámara o el sticker está dañado, escribe el código de 9 caracteres.

Leer no registra nada: solo te dice qué es y te lleva. Lo que hagas después pide un toque.

- Si con ese registro puedes hacer **una sola cosa**, la App la abre directamente.
- Si puedes hacer **varias**, ves el registro (su tipo, su nombre y su código) con un botón por cada cosa, la más probable primero.
- Si **no puedes hacer nada** con él, la App dice qué es y por qué: no tienes el permiso, no hay un acopio de la misma empresa, el vehículo no tiene ruta hoy…

Siempre puedes tocar **Leer otro QR**.

#### El QR de una sede

| Botón | Cuándo aparece | Qué hace |
|-------|----------------|----------|
| **Registrar pacas** | La sede genera, puedes registrar pacas y hay un acopio de la misma empresa | Por cada paca anotas materiales y pesos y tocas **Guardar paca**; al **Terminar** ves el resumen del punto ([QR de sedes y pacas](etiquetas.md#_2-leer-y-registrar-las-pacas)) |
| **Registrar residuo** | Puedes registrar generación | Abre [Registrar generación](#registrar-residuos) en esa sede |
| **Ver los residuos de la sede** | Ves el inventario de la sede | Abre [Residuos](#residuos) con esa sede elegida |

Quien solo registra pacas entra directo al registro al leer una sede que genera. Si la sede está desactivada o el código está anulado, la App lo dice y no ofrece nada.

Si la sede es de un **cliente** y no estás trabajando para él, la App pasa a ese cliente y a esa sede y te lo dice (*Ahora trabajas para* y su nombre); solo ofrece los acopios de ese cliente. Si lees el QR de una sede tuya mientras trabajas para un cliente, vuelves a **Mi empresa** con el mismo aviso. Si todas tus sedes son de un mismo cliente (la App entra siempre trabajando para él), no se cambia nada: la App dice que la sede es de otra empresa.

#### El QR de un vehículo

| Botón | Cuándo aparece | Qué hace |
|-------|----------------|----------|
| **Abrir la ruta** | El vehículo tiene una ruta que puedes ver: de hoy, en ejecución o de un día anterior que sigue abierta | Abre la ruta como desde [Operaciones](#operaciones). Si hay varias, cada una muestra su fecha, su estado y su avance (*0 de 2 paradas*): primero las de hoy, luego las de días anteriores; las de días anteriores que no se han empezado dicen **Atrasada** y las que siguen en curso dicen desde cuándo |
| **Ver residuos a bordo** | Conduces | Abre [Residuos](#residuos) en ese vehículo, sin cambiar tu sede |

Las rutas de días siguientes no se ofrecen. Si el vehículo no tiene ruta para ti, la App dice que *no tiene ruta hoy*. Al abrir una ruta, **Volver** te lleva a donde estabas antes de leer, no al lector. Los vehículos son de tu empresa: si estabas trabajando para un cliente, la App vuelve a **Mi empresa** y te lo dice.

#### Otros registros

El QR de un tercero, un empleado, un tipo de residuo u otro catálogo muestra su tipo y su nombre, y si está desactivado. Por ahora no hay nada más que hacer con él en la App. De un registro que no puedes ver, solo dice de qué tipo es.

#### Sin señal

La App reconoce las sedes que ya conoce, y lo que registres queda **por enviar**. Reconoce también un vehículo si tiene guardada una de sus rutas y te la ofrece. Para cualquier otro código hace falta conexión.

Las pacas las juntas después por material en **Operaciones → Agrupar residuos**. Todo el recorrido está en [QR de sedes y pacas](etiquetas.md).

---

## Residuos

![Residuos de la App, agrupados por sede](img/app-residuos.png ':size=280')

Lo que hay en un lugar: una de tus sedes o uno de tus vehículos. El vehículo cuenta como un lugar más, igual que una sede.

- El lugar se elige en el encabezado. La lista tiene tus **Sedes** y tus **Vehículos**, cada uno con su ícono: un pin para la sede y un camión para el vehículo. El encabezado muestra el ícono y el nombre de lo que estás viendo, así sabes si es una sede o un vehículo.
- Los vehículos son los de este teléfono: cada placa con carga, **Ruta sin vehículo asignado** si la ruta no tiene placa, y el vehículo de tu ruta aunque vaya vacío (**Sin carga**).
- Elegir una sede la deja como tu sede para Nuevo y Operaciones. Elegir un vehículo no cambia tu sede: solo cambia lo que ves en Residuos.
- Si solo tienes un lugar, se muestra fijo y no hay nada que elegir.
- Residuos abre en el vehículo de tu ruta si lleva carga, si no en el primer vehículo con carga, y si no llevas nada, en tu sede. Recuerda tu última elección mientras no cierres sesión.
- Desde Inicio, tocar una sede o un vehículo en *Dónde están tus residuos* abre Residuos en ese lugar.

Arriba está el total del lugar. Debajo, **Agrupar por** elige cómo ves la lista, igual que en la web; no cambia el total y se recuerda mientras no cierres sesión:

- **Tipo**: una tarjeta por tipo de residuo con la cantidad, los kilos, lo más antiguo y la marca **Peligroso**. Toca la tarjeta para ver los residuos de ese tipo.
- **Antigüedad** (solo en una sede): una tarjeta por tramo de días, según el umbral de la cuenta, del más viejo al más nuevo. Con un umbral de 15 días son **Más de 30 días**, **De 16 a 30 días** y **Hasta 15 días**; un tramo sin residuos no aparece. Cada tarjeta dice cuántos kilos son peligrosos. Tócala para ver los residuos de ese tramo, cada uno con su tipo.
- **Sin agrupar** (así abre): los residuos uno por uno, cada uno con su tipo. En una sede se cargan más a medida que bajas.

**Agrupar por** solo cambia cómo se ve la lista. Para juntar varios residuos en uno, mira [Agrupar varios residuos](#agrupar-varios-residuos).

En la sede hay dos pestañas, **Residuos** y **Materiales**; cada tarjeta muestra lo **disponible** y lo **comprometido** en solicitudes y la marca **Más de N días**, y lo que registraste sin señal aparece como **por enviar**. En el vehículo, cada residuo dice dónde se recogió (tercero y sede), sus cantidades, adónde va y hace cuánto se recogió; si algo no se registró, lo dice (**Sin tipo**, **Origen sin registrar**). La carga del vehículo es lo recogido que aún no se entregó ni se rechazó. Con señal, la App la compara con el servidor: lo que se entregó o rechazó desde la web u otro teléfono sale de tu carga, aunque la ruta ya esté cerrada. Sin señal sigue funcionando y cambia al recoger y entregar; lo que registraste y aún no se envió no se toca.

### Agrupar varios residuos

En una sede, entra a los residuos de un tipo o de un tramo de antigüedad, o usa **Sin agrupar**, y **mantén presionado** uno: queda marcado y aparece una barra abajo con cuántos marcaste, sus kilos y **Agrupar**. Con un toque marcas o desmarcas otros; al desmarcar el último, o con **Cancelar**, sales. Se marcan hasta 100 a la vez, y lo marcado sigue marcado mientras bajas y se cargan más residuos.

Se agrupan dos o más residuos del **mismo material** y del **mismo dueño**, en cualquiera de tus sedes, y ninguno comprometido en una solicitud abierta. Si lo marcado no lo permite, el botón queda desactivado con el motivo. **Agrupar** abre **Agrupar residuos** con lo marcado: las cifras empiezan siendo la suma y la diferencia que dejes queda como merma. Se llega a la misma pantalla desde **Operaciones → Agrupar residuos**.

Desde **Operaciones → Agrupar residuos** eliges la sede y el material, marcas los residuos y tocas **Agrupar**:

![Agrupar residuos: sede, material y botón Agrupar](img/app-agrupar-residuos.png ':size=280')

### Agrupar y pedir transporte

[Trabajando para un cliente](#trabajando-para-un-cliente), la barra de lo marcado tiene además **Agrupar y pedir transporte**. Con un solo residuo marcado no agrupa: solo pide el transporte.

1. Entra al material (o usa **Sin agrupar**), **mantén presionado** un residuo y marca los demás. La barra de abajo muestra cuántos marcaste y sus kilos:

![Barra de lo marcado con Agrupar y pedir transporte](img/app-agrupar-pedir-barra.png ':size=280')

2. Toca **Agrupar y pedir transporte** y elige la **fecha de recolección** (hoy por defecto):

![Elegir la fecha de recolección y Pedir transporte](img/app-agrupar-pedir-fecha.png ':size=280')

3. Toca **Pedir transporte**. Al terminar ves el número de la solicitud, si se creó o se amplió, y los kilos por punto.

![Resumen: Se creó la solicitud, con los kilos por punto](img/app-agrupar-pedir-resumen.png ':size=280')

Cada vez pides un material; si pides otro para la misma fecha, entra en la misma solicitud. Sin señal queda **por enviar** y el resumen sale cuando se envía; si no se acepta, la encuentras en [Capturas no aceptadas](#capturas-no-aceptadas). La regla completa está en [Solicitudes](solicitudes.md#pedir-transporte-para-un-cliente).

### Qué hacer con un residuo

Toca un residuo: se abre una hoja con sus cifras, su dueño y de dónde viene, y debajo un botón por cada cosa que puedes hacer con él, según lo que tu cuenta tiene habilitado y tú puedes hacer:

- **Mover a un acopio:** a otra de tus sedes que acopia residuos.
- **Entregar** o **Donar:** a un tercero. Eliges dónde lo recibe.
- **Aprovechar:** en una planta que aprovecha residuos.
- **Disponer:** en una planta que dispone residuos.
- **Confinar:** en una de tus sedes que confina residuos.
- **Corregir:** cambia sus cifras por las que tiene en realidad; pueden subir o bajar.
- **Segregar** o **Digerir:** el residuo se convierte en otros; agregas cada uno con su tipo y sus cifras (al segregar, además, puedes elegir otra de tus sedes donde queda).
- **Refinar:** el residuo se convierte en otro de un tipo que eliges, con sus cifras.

La hoja de un residuo, con todas sus acciones (el botón de cada una aparece solo si tu cuenta la tiene habilitada):

![Hoja de un residuo con sus acciones](img/app-residuo-acciones.png ':size=280')

**Mover a un acopio** lleva el residuo a otra de tus sedes que acopia, en un solo paso: eliges el **acopio destino** (si la sede del residuo tiene elegido [dónde acopia](catalogos.md#sedes-que-generan), solo ves esos, el habitual primero; si ninguno está disponible, la pantalla lo dice), ajustas **lo que se mueve** (unidades, peso y volumen vienen con el saldo y los puedes bajar) y agregas notas si quieres:

![Mover a un acopio: acopio destino y cantidades](img/app-residuo-mover-acopio.png ':size=280')

**Confinar** lleva el residuo a una de tus sedes que confina, en un solo paso: eliges **dónde se confina**, ajustas unidades, peso y volumen (vienen con el saldo) y agregas notas si quieres. El botón dice cuántos residuos confinas:

![Confinar residuo: sede, cantidades y notas](img/app-residuo-confinar.png ':size=280')

**Aprovechar** lleva el residuo a una planta que aprovecha residuos, en un solo paso: eliges la **planta**, ajustas unidades, peso y volumen (vienen con el saldo) y agregas notas si quieres. **Disponer** funciona igual, con una planta que dispone (en la cuenta de prueba, una sola):

![Aprovechar residuo: planta, cantidades y notas](img/app-residuo-aprovechar.png ':size=280')

![Disponer residuo: planta, cantidades y notas](img/app-residuo-disponer.png ':size=280')

**Entregar** y **Donar** van a un tercero: en vez de una sede propia, eliges **a quién y dónde** de la lista de terceros de tu cuenta (cada opción trae el punto y la empresa o persona) y el botón dice cuántos residuos mandas. Las cantidades y las notas se ajustan abajo, igual que en las otras salidas:

![Entregar residuo: a quién y dónde](img/app-residuo-entregar.png ':size=280')

![Donar residuo: a quién y dónde](img/app-residuo-donar.png ':size=280')

Así se ve **Segregar**: el residuo se usa completo y agregas cada residuo que sale con su tipo, unidades, peso, volumen y la sede donde se guarda (por defecto, la misma). **Agregar otro residuo** suma otro renglón y **Segregar** lo registra:

![Segregar: residuos que salen del residuo elegido](img/app-residuo-segregar.png ':size=280')

**Digerir** es igual, pero sin elegir sede: agregas cada residuo que sale con su tipo, unidades, peso y volumen:

![Digerir: residuos que salen del residuo elegido](img/app-residuo-digerir.png ':size=280')

**Refinar** convierte el residuo en **uno solo** de otro tipo que eliges. Las unidades y el peso vienen con los del saldo y los puedes ajustar; también eliges la sede donde queda (por defecto, la misma):

![Refinar: el residuo se convierte en uno de otro tipo](img/app-residuo-refinar.png ':size=280')

Las acciones de más abajo en la hoja (Segregar, Refinar, Digerir y Corregir) se alcanzan deslizando hacia arriba:

![Hoja de un residuo, parte de abajo: Segregar, Refinar, Digerir y Corregir](img/app-residuo-acciones-fin.png ':size=280')

**Corregir** cambia las cifras del residuo por las que tiene en realidad: lo que escribas queda como el **saldo nuevo** (viene con el actual y puede subir o bajar). Agregas notas si quieres y tocas **Corregir**:

![Corregir cantidades: saldo corregido en unidades, peso y volumen](img/app-residuo-corregir.png ':size=280')

Una paca registrada no es un objeto aparte: lo que queda en el inventario son sus materiales, y la hoja del residuo dice de qué punto vino en **Origen por punto**, con los kilos de cada uno. Si el residuo está comprometido en una solicitud, en vez de los botones dice que no hay acciones que puedas hacer con él:

![Hoja de un residuo que viene de una paca: Origen por punto](img/app-residuo-paca-detalle.png ':size=280')

Si el residuo no tiene nada disponible, el botón aparece desactivado con el motivo (corregir siempre se puede). Se hace de a un residuo. Al mover o dar salida empieza con lo **disponible** y lo puedes bajar; al corregir empieza con lo que tiene; al segregar, refinar o digerir, el residuo se usa completo; agregas notas si quieres. Queda con el día de hoy, también sin señal, y si Gresst no lo acepta lo ves en [Capturas no aceptadas](#capturas-no-aceptadas). Mientras espera, el residuo dice **por enviar** y no se puede marcar ni sacar otra vez; los residuos que salen y las cifras corregidas aparecen al sincronizar.

Tratar o procesar un residuo se programa en la web; en la app se ejecuta desde **Operaciones** cuando está programado.

---

## Operaciones

![Operaciones de la App: hoy y atrasadas](img/app-operaciones.png ':size=280')

Las operaciones abiertas que puedes ver, de cualquier tipo, en un solo lugar. Las cerradas no aparecen en la app: se consultan en la web.

- Se abre en **Hoy**: lo planeado para hoy y lo que está en ejecución, aunque sea de otro día. Arriba hay dos fichas con su número: **Hoy** y **Atrasadas** (planeadas antes de hoy y sin empezar); tocas la ficha para verlas. Lo planeado para días siguientes no aparece en la app: la app es para ejecutar lo pendiente, y lo próximo se consulta en la web.
- Quien supervisa puede alternar entre **Mío** y **Todo**.
- Si tienes más de un tipo de trabajo, puedes filtrar por lo que se hace: **Recoger y transportar**, **Recibir**, **Transformar**, **Guardar** o **Dar salida**.
- Cada tarjeta muestra el tipo, el estado, el avance y, en una ruta, sus paradas pendientes (en orden alfabético; el recorrido lo da el mapa). Una ruta se ve por su vehículo y su fecha, con el avance en paradas: la tarjeta es igual a la de Inicio. El responsable aparece solo en **Todo**. Al tocar la tarjeta (con su flecha **›**) se abre su flujo; las que no se trabajan en el teléfono no tienen flecha y lo dicen.
- Debajo, en **Procesos de planta**, están las listas de cada proceso que puedes usar (el filtro de arriba decide cuáles se ven), y después el botón **Agrupar residuos** (ver [Planta](#planta)).

Con el filtro **Recoger y transportar** ves solo las rutas, tarjeta por tarjeta con su vehículo, fecha, estado, responsable y avance en paradas:

![Operaciones con todo y con el filtro Recoger y transportar](img/app-operaciones-todas.png ':size=280')

![Solo las rutas de transporte de hoy](img/app-operaciones-transporte.png ':size=280')

En **Atrasadas** una ruta planeada antes de hoy y sin empezar lleva la etiqueta **Atrasada**:

![Una ruta atrasada](img/app-operaciones-atrasadas.png ':size=280')

Sin señal ves lo último que se consultó, con un aviso, más lo que hayas capturado en el teléfono. Una ruta se puede abrir sin señal si la app ya la había consultado.

---

## Actividad

Se abre desde el encabezado.

![Actividad: lo que registraste, con su estado](img/app-actividad.png ':size=280')

- **Lo que registraste:** tus registros de generación recientes con su estado: **Por enviar**, **Enviada** o **No aceptada**. Una registración no aceptada se toca para reenviarla o descartarla. Sin conexión, solo se muestra lo registrado en ese teléfono.
- **Enviar ahora:** envía lo que está por enviar, sin esperar.
- **Capturas no aceptadas:** lleva a la lista (ver [Capturas no aceptadas](#capturas-no-aceptadas)).

---

## Más

![Pestaña Más de la App](img/app-mas.png ':size=280')

Tu perfil y, justo debajo, **Sincronización y soporte**:

- **Sincronizar ahora:** envía lo pendiente y actualiza los datos; muestra cuándo se sincronizó, cuánto falta por enviar y si no hay conexión.
- **Capturas no aceptadas:** las que el servidor no aceptó.
- **Enviar diagnóstico a soporte:** envía o comparte un archivo sin contraseñas, fotos ni firmas.
- **Compartir cola pendiente:** un respaldo con lo que aún no ha llegado, incluidas fotos y firmas, para enviarlo a soporte. Se activa cuando hay algo pendiente o no aceptado.

Después, **Red** (terceros), **Configuración** (instalaciones, tipos de residuo y embalajes) y **Ajustes** (idioma y apariencia: claro, oscuro o la del sistema). Al final, cerrar sesión.

![Red, Configuración y Ajustes en Más](img/app-mas-configuracion.png ':size=280')

**Capturas no aceptadas** lista lo que el servidor no aceptó: se queda en el dispositivo con lo que ingresaste y la reenvías o la descartas.

![Capturas no aceptadas, sin nada pendiente](img/app-mas-capturas-no-aceptadas.png ':size=280')

Cada lista de **Configuración** y **Red** se busca por nombre, se sincroniza al iniciar sesión y se actualiza deslizando hacia abajo:

![Terceros](img/app-mas-terceros.png ':size=280')

![Instalaciones, agrupadas por tercero](img/app-mas-instalaciones.png ':size=280')

![Tipos de residuo](img/app-mas-tipos-residuo.png ':size=280')

![Embalajes](img/app-mas-embalajes.png ':size=280')

En **Ajustes** eliges el idioma (español o inglés) y la apariencia:

![Elegir el idioma](img/app-mas-idioma.png ':size=280')

![Elegir la apariencia](img/app-mas-apariencia.png ':size=280')

### Perfil y autenticación en dos pasos

Toca tu nombre arriba en **Más** para abrir **Perfil**: tu nombre, correo y rol, y la versión de la App. **Actualizar perfil** vuelve a traer tus datos desde Gresst.

![Perfil: datos del usuario y autenticación en dos pasos](img/app-perfil.png ':size=280')

La **autenticación en dos pasos** es opcional: tus claves siguen en Gresst y solo se añade un código al entrar. Se activa con el botón **Activar**.

### Lo que se hace desde la web

Algunas cosas se hacen desde el [WebApp](guia_webapp.md): pedir recolección o recepción, planear rutas y operaciones de planta, transformar (segregar, refinar, digerir), guardar y dar salida (acopio, ajuste, donación, aprovechamiento, confinamiento), la importación de registros desde un archivo, los certificados, los indicadores y la administración. La App se concentra en registrar, consultar lo que tienes y ejecutar tu ruta o tu planta.

---

## Iniciar una operación de transporte

Antes de ver las paradas de una operación de transporte que aún no has iniciado, la app te pide completar una pantalla de inicio. Si la operación estaba programada para un día posterior a hoy, verás **"Planeada para el X · se registra hoy"**: puedes iniciarla hoy, y hasta que la inicies no se cargan residuos. Lo mismo ves en planta al ejecutar algo planeado para un día posterior.

![Pantalla Iniciar operación: datos del transportador](img/app-transporte-inicio.png ':size=280')

La pantalla de inicio pide:

- Nombre del firmante
- Identificación
- Rol
- Kilometraje
- **Firma dibujada en pantalla**

![Firma, Iniciar operación y Cancelar](img/app-transporte-inicio-firma.png ':size=280')

Una vez firmado, pasas a la lista de paradas.

---

## Paradas de la operación

![Paradas de una ruta de transporte](img/app-transporte-paradas.png ':size=280')

Cada tarjeta de parada muestra el tercero/instalación, la dirección y un resumen de los residuos a recoger o entregar. Desde esta pantalla puedes:

- Tocar una parada para ver sus residuos.
- Agregar una **parada no planeada** con el botón **"+"**, eligiendo la instalación donde vas a recolectar. El punto de entrega es el de la ruta. La parada aparece **al instante** al final de la lista, con o sin señal, y puedes empezar a registrar residuos en ella sin esperar. Mientras Gresst la recibe, la tarjeta dice **"Enviando…"** (o **"Pendiente de enviar"** si no hay señal). No se ofrece si tu cuenta no permite agregar paradas fuera de la ruta; una instalación sin tercero asignado aparece apagada con el motivo, y si la ruta no tiene vehículo la app te lo explica.
- Abrir el mapa desde el encabezado.
- Tocar **"Completar transporte"** cuando ya resolviste todas las paradas.

### Cuándo se cierra una parada por plazo

Una parada que no se resuelve a tiempo la cierra el sistema al terminar el día siguiente al de la operación, y la ruta se cierra con ella. Si lo que falta por cerrar está cerca de su plazo, la tarjeta de la ruta y la parada muestran **"Se cerrará el {fecha y hora}"**: ahí tienes hasta ese momento para recoger o entregar lo pendiente. Cuando el sistema ya la cerró, el encabezado dice **"Cerrada por el sistema · Vencida el {fecha}"**, o **"Completada"** si la ruta terminó con todas sus paradas resueltas. Lo que no alcanzaste a recoger queda como **Sin hacer**, y lo que ya llevas a bordo no se toca. Las reglas completas, con los plazos de tu cuenta, están en [Cierres y vencimientos](guia_cierres.md#paradas-y-rutas-de-transporte).

---

## Residuos de una parada

![Residuos de una parada](img/app-transporte-residuos.png ':size=280')

Cada línea de residuo se puede confirmar rápido (cantidades + botones Cancelar/Editar/Confirmar) o, si hace falta más detalle, abre una pantalla de recepción donde puedes:

- Editar la **cantidad** (conteo, peso o volumen — el peso se calcula automáticamente según el tipo de residuo).
- Elegir el **empaque**.
- **Tomar fotos** (cámara o galería, con límite de cantidad y tamaño).
- **Confirmar** o **Rechazar** el residuo.

![Captura de un residuo: embalaje, cantidad, peso, volumen y foto](img/app-transporte-residuo-detalle.png ':size=280')

También puedes agregar un **residuo no planeado** con el botón "+": es un residuo que recoges en esa parada, y eliges a dónde lo llevas. En una parada donde solo entregas no se agregan residuos. Al terminar con todos los residuos de la parada, el botón del pie de pantalla cambia entre **"Rechazar parada"** y **"Finalizar parada"** (este último abre la pantalla de aprobación: firmante, identificación, rol, firma y, opcionalmente, métricas del vehículo).

---

## Mapa y ruta

![Mapa de la ruta con sus paradas](img/app-transporte-mapa.webp ':size=280')

El mapa muestra cada parada como un pin (con color según su estado) y la ruta calculada desde tu ubicación actual hasta las paradas pendientes. Tocar un pin abre los residuos de esa parada; también puedes agregar una parada no planeada desde aquí.

**Importante:** si usas la app en **Expo Go** (sin instalación nativa completa) o en la **versión web**, el mapa no está disponible — verás un mensaje indicándolo en vez del mapa real. Para tener mapa y GPS necesitas la versión instalada de la app (build nativa).

---

## Modo sin conexión

Si te quedas sin señal, verás un aviso **"Sin conexión a internet"** en la parte superior. Puedes seguir confirmando o rechazando residuos y cerrando paradas con normalidad — la app no te bloquea. Cada acción sin conexión se guarda localmente con el aviso **"Guardado sin conexión. Se sincronizará cuando vuelvas a estar en línea"**, y el número de **Actividad**, en el encabezado, cuenta lo pendiente (desde ahí puedes **Enviar ahora**). Al recuperar señal, la app sincroniza automáticamente lo pendiente.

### Capturas no aceptadas

A veces Gresst no acepta algo que registraste, por ejemplo porque otra persona cerró la parada mientras estabas sin señal. No se pierde nada:

- El residuo queda marcado **No aceptada**, con el motivo. Vuelve a contar como pendiente y sale del inventario del camión hasta que lo resuelvas.
- Las tarjetas de la parada y de la operación indican cuántas capturas no se aceptaron.
- Al terminar de sincronizar aparece un aviso arriba, **"N capturas no aceptadas · Ver"**.
- En **Actividad**, **Capturas no aceptadas** muestra cada una con su motivo y lo que capturaste. Puedes **Reenviarla** (por ejemplo, después de que reabran la parada) o **Descartarla**.

Si el motivo dice que **el sistema cerró la parada por plazo**, la captura llegó después del cierre: pide a un supervisor que reabra la parada y toca **Reenviar**. Si dice que **la parada ya estaba cerrada** (la cerró un supervisor, o el teléfono no sabe quién), también hace falta que un supervisor la reabra antes de reenviar.

Si el motivo dice **"Error de la App"**, no es algo que puedas corregir tú: avisa a soporte. Si dice que **la hora del teléfono está adelantada**, corrige la hora en los ajustes del teléfono y toca **Reenviar**.

**Parada nueva que no se acepta.** Si Gresst no acepta una parada que agregaste (por ejemplo, porque un supervisor ya cerró la ruta), la tarjeta queda marcada **No aceptada** con el motivo, y lo que registraste en ella queda **No aceptado** con el mismo motivo. No puedes seguir registrando en esa parada: toca **Reenviar** (por ejemplo, cuando reabran la ruta) para enviarla de nuevo junto con todo lo que registraste en ella, o **Descartar** para quitarla. Descartar la parada quita también lo registrado en ella, y antes te pregunta cuántas capturas se van con ella. Si el motivo dice **la ruta ya estaba cerrada**, pide a un supervisor que la reabra y luego toca **Reenviar**.

En planta pasa lo mismo: al **Ejecutar**, la pantalla se cierra al instante y vuelves a donde estabas. La orden aparece con **"Enviando…"** mientras Gresst la recibe y no se puede ejecutar otra vez hasta que termine. Si algo no se acepta, te llega un aviso y la orden muestra **"N no aceptadas"**: ábrela para ver el motivo de cada residuo y tocar **Reenviar** o **Descartar** (un residuo descartado vuelve a quedar pendiente y puedes capturarlo de nuevo). En recepción y disposición, si un residuo no se acepta, los demás se registran igual. En tratamiento, clasificación y entrega se envían juntos: si no se aceptan, todos quedan **No aceptados** y también aparecen en **Capturas no aceptadas**.

---

## Planta

Recepción, transferencia, disposición, tratamiento (y clasificación si tu cuenta la tiene). Una orden se abre desde **Inicio** o desde **Operaciones**; la lista de cada proceso está debajo de las operaciones abiertas, y registrar una recepción sin programar está también en **Nuevo**. No es una ruta con paradas:

1. Ves las **órdenes** de ese proceso (planta + fecha), programadas en la web.
2. **Capturas** cantidades (y composición en tratamiento/clasificación) en el teléfono, también **sin red**.
3. **Cierras** la orden de una vez (todas las líneas capturadas); no se cierra residuo a residuo como el transporte. Al tocar **Ejecutar** la pantalla se cierra al instante; la orden dice **"Enviando…"** hasta que Gresst la recibe (ver [Capturas no aceptadas](#capturas-no-aceptadas) si algo no se acepta).

**Procesos de planta**, debajo de las operaciones abiertas, y la lista de uno de ellos (aquí Tratamiento y Recepción):

![Procesos de planta en Operaciones](img/app-planta-procesos.png ':size=280')

![Tratamiento: tu jornada en planta](img/app-planta-tratamiento.png ':size=280')

![Recepción en planta, con el botón Registrar recepción](img/app-planta-recepcion.png ':size=280')

![Clasificación: tu jornada en planta](img/app-planta-clasificacion.png ':size=280')

![Transferencia: tu jornada en planta](img/app-planta-transferencia.png ':size=280')

![Disposición: tu jornada en planta](img/app-planta-disposicion.png ':size=280')

> **Disposición no se programa:** en la web se registra de una vez desde **Residuos** (menú **⋮** del residuo → **Dar salida** → **Disposición**) y queda hecha al instante. Por eso esta lista suele estar vacía: solo aparece aquí una disposición que alguien dejó asignada para el día. Ver [Guía WebApp](guia_webapp.md).

Al abrir una orden en ejecución capturas sus cantidades y, al terminar, la finalizas:

![Registrando un tratamiento: operador, notas y Finalizar tratamiento](img/app-planta-orden.png ':size=280')

En **Clasificación**, una orden programada aparece en la lista de su proceso con su número, la planta y cuántas líneas llevas capturadas:

![Clasificación con una orden asignada](img/app-planta-clasificacion-orden.png ':size=280')

Al abrirla ves cada línea (el residuo y su sede), el operador y las notas. **Capturar** abre la línea; **Finalizar clasificación** cierra la orden cuando todas están capturadas:

![Registrando una clasificación, con su línea por capturar](img/app-planta-clasificacion-registrando.png ':size=280')

En cada línea registras las cantidades, activas **Procesar** y, si hace falta, agregas la **composición** con **Agregar componente**. **Guardar captura** la deja lista:

![Capturar una línea de clasificación: cantidades, Procesar y composición](img/app-planta-clasificacion-capturar.png ':size=280')

En **Transferencia** pasa igual: la orden aparece en la lista con su número, el destino y las líneas capturadas:

![Transferencia con una orden asignada](img/app-planta-transferencia-orden.png ':size=280')

Al abrirla ves cada línea (el residuo y su sede), el operador y las notas; **Finalizar transferencia** cierra la orden cuando todas están capturadas:

![Registrando una transferencia, con su línea por capturar](img/app-planta-transferencia-registrando.png ':size=280')

Cada línea solo pide las cantidades (no lleva composición); **Guardar captura** la deja lista:

![Capturar una línea de transferencia: solo cantidades](img/app-planta-transferencia-capturar.png ':size=280')

La descarga en un depósito propio **no** se hace aquí ni en tus rutas: la cierra **Recepción** de planta en WebApp ([§1.2.a](casos_entrada_salida_residuos.md)).

---

## Descarga en depósito propio (1.2.a)

Si la parada es un **depósito de tu propia cuenta**, **no capturas la descarga** en la App: esa parada no aparece para unload. El cierre lo hace planta con **Recepción** en WebApp. Detalle: [Casos por operación](casos_entrada_salida_residuos.md) §1.2.a.

---

Coordinación, planta y administración trabajan en el WebApp: [Guía WebApp](guia_webapp.md).
