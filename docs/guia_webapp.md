# Guía WebApp

El **WebApp** es donde ves lo que tu cuenta tiene, lo que te toca hoy y cómo vas: registras residuos, coordinas y operas, pides servicios a otras cuentas y administras la cuenta. Los conductores trabajan en la [App móvil](guia_app.md). También puedes consultar tu cuenta desde un [asistente de IA](guia_asistentes.md).

Reglas de negocio de cada operación (quién firma, cuándo cambia el dueño del residuo): [Casos por operación](casos_entrada_salida_residuos.md).

## Acceso

La pantalla de inicio pide **usuario o correo** y **clave**. Hay **¿Olvidó su clave?** y **Regístrese ahora** si tu empresa aún no tiene cuenta.

Lo que ves depende de las **operaciones habilitadas** en tu cuenta, de los **permisos** de tu rol y de las **sedes** que te asignaron. Nadie elige un tipo de cuenta ni un perfil al entrar: el menú se arma solo con lo que puedes usar.

![Pantalla de ingreso a Gresst](img/webapp-login.png)

### Qué permite cada rol

En cada operación (Recepción, Transporte, Tratamiento, Disposición…) un rol puede **ver**, **planear**, **ejecutar** y **supervisar**. Las acciones que tu rol no permite no aparecen.

| Rol | Ve | Planea | Ejecuta | Supervisa |
|-----|----|--------|---------|-----------|
| **Propietario de la cuenta** | Todo | Sí | Sí | Sí |
| **Coordinador** | Sí | Sí | Sí | Sí |
| **Operario** (`Operator`) | Todas las operaciones | — | Todas menos Ajuste | — |
| **Rol de puesto** (tabla siguiente) | Las de su puesto | — | Las de su puesto | — |
| **Consulta** (`Viewer`) | Sí | — | — | — |

Los roles de puesto dan a cada persona solo lo de su trabajo. En pantalla aparecen con el nombre entre paréntesis.

| Puesto | Operaciones que ve y ejecuta | Además ve |
|--------|------------------------------|-----------|
| **Conductor** (`Driver`) | Recolección · Transporte · Retorno | Lo que lleva en su vehículo, en la [App](guia_app.md) |
| **Generación** (`Generator`) | Generación | Los residuos de la cuenta |
| **Recepción** (`Receiver`) | Recepción · Segregación · Acopio | Solicitudes recibidas y residuos |
| **Planta** (`Plant`) | Procesamiento · Tratamiento · Segregación · Consolidación · Refinación · Digestión · Acopio · Confinamiento | Residuos y materiales |
| **Salidas** (`Dispatch`) | Transferencia · Donación · Aprovechamiento · Disposición | Residuos y materiales |

Una persona puede tener varios roles: suma lo de todos. **Operario** es el rol amplio, para cuentas pequeñas donde una persona hace de todo. **Ajuste** (corregir cantidades del inventario) lo ejecutan Coordinador y Administrador.

- **Planear:** programar operaciones y rutas.
- **Ejecutar:** capturar lo que pasa (recibir, cargar, tratar, cerrar lo que tú hiciste) y reabrir una ruta o una recepción que cerraste tú.
- **Supervisar:** corregir, cancelar, reabrir lo que cerró otro o el sistema, y **Cerrar (supervisor)** con pendientes ([Cierres y vencimientos](guia_cierres.md)).
- Sin permiso para ver una operación, sus listas aparecen vacías.
- Si te asignaron **sedes**, solo ves y usas esas sedes (residuos, operaciones, solicitudes y registro). Sin sedes asignadas ves todas las de la cuenta.
- Al crear un usuario eliges sus roles; viene marcado **Consulta**, y sin elegir ninguno queda de consulta. El propietario cambia los roles después en **Administración → Roles** (abajo).

**Para quién vale cada rol.** Cada rol de un usuario se da **para quién** vale:

| Para quién | Qué significa |
|---|---|
| **Todo** | Vale para tu empresa y para todos tus clientes. Es lo que viene marcado |
| **Mi empresa** | Vale solo en lo tuyo. Trabajando para un cliente, ese rol no cuenta |
| **Todos los clientes** | Vale para cualquier cliente que operas, no para tu empresa |
| **Un cliente** | Vale solo para ese cliente |

Así una persona puede, por ejemplo, ver y registrar residuos de un cliente sin tener ningún permiso sobre tu empresa. Al cambiar el *para quién* de un rol, la pantalla avisa qué sedes asignadas dejan de aplicar y las quita al guardar. Solo se ofrece un cliente para un rol que tenga algo que hacer en un cliente (residuos, agrupar y pedir transporte, solicitudes, certificados, indicadores e instalaciones); las rutas y las operaciones de planta son siempre de tu empresa. Lo que ves y puedes hacer **trabajando para un cliente** son los permisos de los roles que valen para ese cliente.

**Al editar un usuario** (Administración → Usuarios), abajo de sus roles hay tres cosas:

- **Qué hace este usuario:** una tarjeta, solo de lectura, que dice en palabras cada rol con su *para quién*, las operaciones que ejecuta, planea y supervisa, dónde trabaja (*Todas las sedes de la cuenta*, *Ninguna: solo rutas* o la lista de sus sedes) y los vehículos que tiene a cargo. Para el propietario o un administrador dice que puede hacerlo todo.
- **Sedes del usuario:** solo aparece si sus roles trabajan en sedes, y solo ofrece las sedes que esos roles usan, cada una con la capacidad por la que aparece (por ejemplo *Recepción, Tratamiento*). Sin sedes asignadas, ve todas las que sus roles usan. Si sus roles son solo de rutas, en lugar del campo una línea lo explica: *Los roles de este usuario no trabajan en sedes*.

### Verificación en dos pasos

En **Perfil → Seguridad** puedes proteger tu ingreso con un código de 6 dígitos que cambia cada 30 segundos, además de la clave. Es opcional. Ahí mismo cambias tu clave y ves los asistentes conectados (ver [Asistentes de IA](guia_asistentes.md)).

![Perfil → Seguridad: autenticación en dos pasos](img/webapp-seguridad.png ':size=420')

Al pulsar **Activar** aparece un código QR:

1. Instala una app autenticadora en tu teléfono (Google Authenticator, Microsoft Authenticator, Authy o 1Password) si aún no tienes una.
2. Agrega una cuenta nueva y escanea el QR. Si no puedes escanearlo, escribe en la app la **clave manual** que aparece debajo.
3. Escribe en **Código** los 6 dígitos que muestra la app y pulsa **Confirmar**. **Cancelar** deja todo como estaba.

![Activar la verificación en dos pasos: código QR, clave manual y campo de código](img/webapp-dos-pasos-activar.png ':size=420')

El código lo genera tu app autenticadora; no llega por SMS ni por correo. Al confirmar, Gresst muestra unos **códigos de respaldo**, **una sola vez**: guárdalos en un lugar seguro. Desde ese momento, al entrar, Gresst te pide el código después de la clave. Para desactivarla, el mismo bloque pide tu clave y un código vigente. La App también lo ofrece en [Perfil](guia_app.md#perfil-y-autenticación-en-dos-pasos).

---

## El menú

A la izquierda hay una columna de **secciones**; al elegir una se abren sus opciones. Si una sección tiene una sola página para ti (por ejemplo **Solicitudes** o **Red**), se abre directamente. Solo aparecen las secciones que tienen al menos una opción para ti: una operación que tu cuenta no tiene habilitada, o que tu rol no permite, no se muestra en ningún menú. La búsqueda (**Ctrl/⌘ + K**) encuentra opciones de todas las secciones.

| Sección | Para qué | Opciones |
|---------|----------|----------|
| **Inicio** | Lo que te toca hoy y cómo vas | Una sola página con bloques |
| **Residuos** | Lo que tu cuenta tiene | Residuos y materiales · Trazabilidad |
| **Operaciones** | Lo que haces con los residuos | Recolección · Transporte · Retorno · Recepción · Transformar · Acopio · Ajuste · Transferencia · Donación · Aprovechamiento · Disposición · Confinamiento |
| **Solicitudes** | Los servicios que te piden y los que tú pides | Recibidas · Enviadas |
| **Documentos** | Certificados y manifiestos | Los que emites y los que te publican tus proveedores |
| **Indicadores** | Cómo vas | Tableros · Reportes |
| **Red** | Las empresas con las que trabajas | Terceros |
| **Configuración** | Catálogos de la cuenta | Empleados · Instalaciones · Vehículos · Residuos · Materiales · Embalajes · Insumos · Tratamientos · Licencias · Enviar a otros sistemas |
| **Administración** | Solo el propietario de la cuenta | Cuenta · Propietario · Usuarios · Roles · Parámetros · Operaciones · Integraciones |

Si solo tienes acceso a Inicio, la columna de secciones no se muestra. Puedes dejar el menú abierto junto al contenido con el botón de anclar, o dejar que se abra y se cierre al elegir una opción.

![Menú: columna de secciones y las opciones de Operaciones](img/webapp-menu.png ':size=240')

En la imagen, la sección **Operaciones** abierta: solo ves las operaciones que tu cuenta tiene habilitadas y que tu rol puede usar. El ícono de anclar, arriba a la derecha del título, deja el menú fijo junto al contenido.

### Buscar por código

En el encabezado, **Buscar por código** recibe el texto de un [código QR](catalogos.md#código-qr-de-un-registro) y te lleva al registro: la ficha del tercero o del empleado, o el formulario sobre la lista de su catálogo. Si el código está anulado ves el motivo; si no es de tu cuenta, *Código no reconocido*; y si no tienes permiso para ver ese registro, solo de qué tipo es.

### Trabajando para

Si atiendes sedes de clientes, a la izquierda del encabezado aparece **Trabajando para**. Ahí eliges desde qué empresa ves toda la aplicación: **Mi empresa** o uno de tus **Clientes que operas**, cada uno con el número de sus sedes. Con muchos clientes tiene búsqueda y muestra primero los últimos que usaste. Solo aparecen los clientes cuyas sedes atiende tu empresa y que tú puedes ver; la lista completa de terceros está en **Red**.

- **Mi empresa:** lo tuyo. Las sedes de tus clientes y los residuos que están en ellas no aparecen. Lo que llevas de un cliente en tus vehículos o tienes en tus plantas sí, porque transportar y recibir es tu trabajo: en Residuos lleva la columna **Cliente**, con su filtro.
- **Un cliente:** toda la aplicación muestra solo lo de ese cliente. Debajo del encabezado una franja dice *Trabajando para* y su nombre, con **Volver a Mi empresa**, que te deja en la misma página.

| Sección | Trabajando para un cliente |
|---|---|
| **Inicio** | Sus sedes y los kilos de cada una |
| **Residuos** | Sus sedes y lo que hay en ellas, con el punto de origen. Para lo marcado: **Agrupar** y **Agrupar y pedir transporte** |
| **Solicitudes** | Las que creaste para ese cliente |
| **Documentos** | Los certificados que le emitiste |
| **Indicadores** | **Reportes → Por punto**, de ese cliente |
| **Operaciones**, **Red**, **Configuración**, **Administración** | No aparecen: son de tu empresa |

Si ninguno de tus roles vale para tu empresa, **Mi empresa** no aparece en el selector: entras trabajando para un cliente, y si es uno solo queda fijo y no hay nada que elegir.

En **Configuración → Instalaciones** puedes crear y editar las sedes de un cliente trabajando para él, si tienes el permiso de administrar instalaciones en ese cliente: la sede nueva queda a su nombre. Una sede de otra empresa no se abre ni se edita desde ahí.

Si abres un enlace a una sección que no aparece, ves *Esta sección es de Mi empresa* con **Ir a Mi empresa**. Lo que haces trabajando para un cliente queda a su nombre.

**Sedes de otra empresa.** Una sede que no es de tu empresa ni del cliente para el que trabajas se lee con el nombre de la suya, *Bodega 1 · Alimentos HHH*, en las listas para elegir sede, en las grillas, en Solicitudes y en la historia del residuo; en el selector de área también la encuentras escribiendo el nombre de la empresa. Donde la empresa ya está a la vista, en otra columna o porque la elegiste antes, la sede va sola.

En la historia del residuo (**Reportes → Trazabilidad** o *Ver historia*), la columna **Usuario** dice quién hizo cada acción y para quién: *Juan Pérez, para Alimentos HHH*.

Lo que elijas se recuerda en ese navegador. La dirección de la página lleva el cliente: si la copias y la compartes, se abre trabajando para ese cliente; si quien la abre no atiende a ese cliente, entra en **Mi empresa** con el aviso *No tienes acceso a ese cliente*. Si todas tus sedes son de un mismo cliente, entras trabajando para él y no hay nada que elegir. Si no atiendes sedes de clientes, no hay selector.

También entras a un cliente desde **Red → Terceros**, en su ficha ([más abajo](#red)).

Si tu cuenta trabaja para varios proveedores, el mismo control los lista bajo *Gestores para los que trabajas*: ahí eliges con cuál trabajas ([Subcuentas](guia_subcuentas.md#trabajar-con-varios-proveedores)).

### Selector de área

Si puedes ver más de una sede, arriba aparece el **selector de área**: **Toda la cuenta**, o un departamento, un municipio o una sede (cada grupo tiene búsqueda, útil con cientos de sedes). Lo que elijas filtra Inicio y Residuos, y se recuerda la próxima vez que entres. Solo ofrece sedes que puedes ver, y solo las de la empresa para la que trabajas. Si solo ves una sede, no hay selector.

---

## Inicio

Inicio es una página de bloques; cada bloque aparece solo si tiene algo para ti.

![Inicio: el bloque Hoy con lo planeado y lo que sigue sin cerrar](img/webapp-inicio.png)

- **Hoy:** todo lo planeado para hoy, y lo de días anteriores que sigue sin cerrar, de cualquier tipo de operación (ruta, recepción, transformación, guardado, salida). Primero lo que está en ejecución y lo atrasado, luego por hora. **Atrasada** marca solo lo planeado antes de hoy que no se ha empezado; lo que sigue en curso dice desde cuándo (*En ejecución · desde el 29 nov*). En **Qué** cada fila dice primero el nombre de la operación (*Recolección*, *Recepción*, *Tratamiento*…) y debajo qué es y su avance; además muestra el lugar, el estado y el responsable, y **Ver** abre la operación para trabajarla. Una ruta (recolección, transporte o devolución) se ve por su vehículo: la placa y la descripción del vehículo, su fecha y el avance en paradas (*1 de 3 paradas*); sin vehículo asignado dice **Sin vehículo**. En **Dónde** una ruta muestra sus paradas pendientes en orden alfabético (si son muchas, *… y 3 más*): no tienen un orden fijo, el recorrido lo da el mapa. Las demás operaciones muestran su sede. Su **Ver** abre esa ruta con sus paradas. Con **Mío / Todo** eliges entre lo tuyo (de lo que eres responsable, más lo programado en tus sedes o tu vehículo sin responsable) y todo lo del área; **Todo** es para quien supervisa y es su vista de entrada. Si una operación atrasada no tiene responsable, quien supervisa ve **Asignar**. Al pie, una línea anuncia lo que hay para mañana. Si no hay nada para hoy ni atrasado, el bloque no aparece.
- **Registrar residuos:** el botón principal del encabezado, para quien puede registrar generación ([más abajo](#registrar-residuos)).
- **Resumen:** lo que tienes (kilos, sedes y tipos), lo aprovechado en el mes, las sedes que llevan sin entregar residuos más días que el umbral y los residuos que llevan más de ese tiempo, con la lista de sedes para entrar a cada una. Todo según el área elegida.
- **Pendientes:** contadores con enlace a lo que puedes atender: solicitudes sin confirmar, entregas por recibir, equivalencias por revisar y cierres por vencer.
- **Cumplimiento:** cuántas licencias, permisos, SOAT y tecnomecánicas están vigentes, por vencer, vencidos o sin registrar, con los más urgentes y un acceso para corregirlos, más las demás alertas que Gresst calcula. Si no hay nada, el bloque no aparece. Ver [Licencias, SOAT y tecnomecánica](guia_cumplimiento.md).

---

## Residuos

Aquí está lo que tu cuenta tiene.

- **Residuos y Materiales** son dos pestañas sobre el mismo inventario. Para pasar un tipo de un lado al otro usa el menú de la fila (**Convertir a material / residuo**).
- **Filtrar** por sede, tipo de residuo, peligrosidad y antigüedad. Cada opción dice cuántas líneas tiene; las tarjetas de arriba y la tabla siguen los filtros.
- **Agrupar por** sede, tipo o antigüedad (o **Sin agrupar**). Cada grupo muestra cantidad, kilos, lo más antiguo, lo **comprometido** en solicitudes abiertas y lo **disponible**. Los totales cuentan toda el área elegida; la lista de detalle se pagina sin alterarlos.
- **Marcas:** un residuo peligroso, o que lleva más días que el umbral de la cuenta, aparece marcado (**Peligroso**, **Más de N días**). El umbral lo define el propietario en [Parámetros](#administración) (15 días por defecto).
- **¿Qué hago con esto?:** el menú **⋮** de cada fila actúa **solo sobre ese residuo**, aunque haya otros marcados, y ofrece, según tus permisos y las operaciones habilitadas: *Recoger* (recogida propia, pedir recogida o pedir recepción a un proveedor), *Transformar* (segregar, refinar, digerir, tratar, procesar), *Guardar*, *Dar salida* (transferencia, donación, aprovechamiento, disposición, confinamiento), *Ver historia* y *Corregir cantidades*. Cada opción abre su formulario con ese residuo ya elegido.
- **Varios a la vez:** marca residuos para agruparlos o pedir su recogida o recepción ([más abajo](#marcar-varios-residuos)).

![Catálogo de Residuos con su clasificación, características y tratamientos](img/webapp-residuos.png)

Lo que se genera se anota aquí mismo, con **[Registrar residuos](#registrar-residuos)**. Si solo puedes registrar, **Residuos** te ofrece únicamente esa acción.

**Comprometido:** hoy reservan cantidad las solicitudes a un proveedor conectado que nombran residuos tuyos. Las solicitudes a proveedores sin conexión y lo cargado en una ruta no comprometen nada.

### Marcar varios residuos

Marca los residuos con la casilla de cada fila. También puedes marcar todos los que ves con la casilla del encabezado, o todos los de un grupo con **Marcar todos** en su fila. En lugar del encabezado de la tabla aparece una barra con cuántos marcaste y sus kilos, **Pedir recogida**, **Pedir recepción**, **Agrupar** y **Desmarcar todo**.

- Se marcan **hasta 100** residuos a la vez. Si pasas el límite, la lista te lo dice y no marca más.
- Lo marcado se conserva al cambiar de página y de agrupación. Se limpia al cambiar de pestaña, de área o de filtro, y después de registrar una acción.

La barra tiene solo lo que se hace de una vez, sin confirmar ni tomar evidencias residuo por residuo. Muestra lo que tu cuenta tiene habilitado y tú puedes hacer; si lo marcado no permite una acción, aparece desactivada con el motivo (por ejemplo, *Solo se agrupan residuos del mismo material*).

| Acción | Cuántos | Regla |
|---|---|---|
| **Agrupar** | 2 o más | Todos de la **misma sede**, el **mismo material** y el **mismo dueño**. Ninguno puede estar comprometido en una solicitud abierta: se agrupan enteros |
| **Pedir recogida** | 1 o más | Necesita un proveedor conectado que recoja. Todos en **una sola sede**, que es el punto de recolección |
| **Pedir recepción** | 1 o más | Necesita un proveedor conectado que reciba. Todos en **una sola sede**, que es desde donde los llevas |

Trabajando para un cliente, la barra tiene solo **Agrupar** y **Agrupar y pedir transporte**, que agrupa cada material y lo deja en una solicitud de transporte para ese cliente; admite varios materiales a la vez y, con un solo residuo marcado, solo pide el transporte ([Pedir transporte para un cliente](solicitudes.md#pedir-transporte-para-un-cliente)). Los residuos de un cliente no se piden a un proveedor.

- **Agrupar** abre un formulario con los residuos marcados. El resultado es del mismo material y no se elige; sus cifras empiezan siendo la **suma** y las puedes bajar (la diferencia queda como **merma**). Puedes quitar un residuo sin volver a la lista.
- **Pedir recogida** y **Pedir recepción** abren una solicitud nueva con un ítem por residuo y su sede como origen; la completas y la envías como cualquier [solicitud](#solicitudes). En una recepción indicas además quién entrega y con qué vehículo.

Guardar y dar salida se hacen **de a un residuo**, desde el menú de su fila, igual que segregar, refinar, digerir, tratar, procesar, ver la historia y corregir cantidades.

| Desde el menú de la fila | Regla |
|---|---|
| **Guardar** (mover a un acopio) | El destino es un acopio de tu cuenta, distinto de la sede del residuo. Si la sede del residuo tiene elegido [dónde acopia](catalogos.md#sedes-que-generan), solo se ofrecen esos acopios |
| **Transferencia** · **Donación** | Un receptor |
| **Aprovechamiento** · **Disposición** · **Confinamiento** | Una planta de destino que haga esa operación |

**Al agrupar o dar salida:**

- Cada cantidad empieza en lo **disponible** y la puedes bajar, no subir: lo comprometido en una solicitud abierta no se usa (para usarlo, primero cancela o ajusta la solicitud).
- Una salida pide el destino o el receptor, la fecha, las notas y los soportes; en aprovechamiento, disposición y confinamiento puedes además agregar notas, fotos y un soporte del residuo.
- **Todo o nada:** al confirmar quedan registrados todos los residuos, o ninguno. Si uno falla, el formulario lo marca y dice por qué.
- **Sin pasos previos:** queda registrado como hecho. Una salida se registra con la fecha de hoy o un día anterior; nunca futura.
- **Sin duplicados:** confirmar otra vez lo mismo, por ejemplo tras un corte de conexión, no lo registra dos veces.

Al terminar, la lista se actualiza, lo marcado se limpia y ves el resultado, con el enlace a la operación cuando la hay.

### Registrar residuos

**Registrar residuos** (en Inicio y en Residuos) abre un panel con tres formas de hacerlo. Las sedes que ofrece son las de tu cuenta con la capacidad **Genera** ([Catálogos](catalogos.md#capacidades)) que además tienes asignadas.

- **En una sede:** los tipos que la sede suele registrar aparecen como atajos (primero los que el administrador fijó, luego los más registrados en los últimos 90 días); con la búsqueda agregas cualquier tipo del catálogo. Cada tipo es una línea con su cantidad (con **−** y **+**, en la unidad del tipo), su peso (se estima con el peso por unidad del catálogo hasta que lo escribas), su fecha y notas o adjuntos. Los tipos peligrosos traen sus datos prellenados. Un solo **Guardar** registra todas las líneas juntas, o ninguna; si una falla, ves cuál y por qué.
- **En varias sedes:** igual, con la sede en cada línea, para quien coordina varias sedes en un mismo registro. Solo aparece si puedes registrar en más de una sede.
- **Desde un archivo:** descargas la **plantilla** (sede, tipo, fecha, cantidad y peso), la llenas y la subes. Antes de guardar ves una **vista previa**: cuántas filas son válidas, cuáles tienen errores y el motivo de cada una (puedes mostrar solo las que fallan). **Registrar N filas válidas** guarda las buenas con las mismas reglas del registro manual; importar el mismo archivo otra vez no duplica nada. Si algún bloque falla, puedes reintentarlo.

Así se ve el panel **En una sede**: eliges la sede, tocas un tipo frecuente (o buscas uno) y se agrega su línea:

![Registrar residuos: sede y tipos frecuentes](img/webapp-registrar-residuos-sede.png ':size=320')

Cada línea pide la cantidad (con − y +), el peso, la fecha y, si quieres, notas y adjuntos:

![Registrar residuos: una línea con cantidad, peso y fecha](img/webapp-registrar-residuos-linea.png ':size=320')

**En varias sedes** es igual, pero cada línea trae su propia **sede**: la que eliges arriba («Sede de las líneas nuevas») es la de las líneas que agregues desde ese momento, y puedes cambiarla en cada línea. Aquí, «Acero menor» queda en Almacenamiento Aprovechables y «Vena de acero» en Planta 2, en un mismo registro:

![Registrar residuos en varias sedes: cada línea con su sede](img/webapp-registrar-residuos-varias-sedes.png ':size=320')

Y **Desde un archivo**, con la descarga de la plantilla CSV (máx. 5 MB y 5.000 filas):

![Registrar residuos desde un archivo](img/webapp-registrar-residuos-archivo.png ':size=320')

Al subir el archivo ves la **vista previa**: cuántas filas son válidas y cuántas tienen errores, con la fila, la sede, el residuo, la fecha y la cantidad de cada una (aquí, un ejemplo de tres filas). Marca **Solo con errores** para ver únicamente las que fallan:

![Vista previa del archivo: filas válidas y filas con errores](img/webapp-registrar-residuos-vista-previa.png ':size=320')

Con **Solo con errores** marcada, la tabla muestra únicamente las filas que fallan (aquí, la 3 y la 4), para corregirlas en el archivo y volver a subirlo:

![Vista previa con solo las filas con errores](img/webapp-registrar-residuos-solo-errores.png ':size=320')

Desplazando la tabla a la derecha ves el peso, el volumen y el **estado** de cada fila: **Válida**, o el motivo del error (por ejemplo, «No se encontró la sede» o «La fecha no es válida o es futura»). **Registrar N filas válidas** guarda solo las buenas; **Elegir otro archivo** vuelve a empezar:

![Estado de cada fila de la vista previa](img/webapp-registrar-residuos-vista-previa-estado.png ':size=320')

La fecha nunca puede ser futura. En Inicio, un registro **programado para hoy** abre Residuos con el panel ya puesto en su sede.

El **QR de cada sede** se crea e imprime en **Configuración → Instalaciones** y las pacas se registran leyéndolo desde la [App](guia_app.md#leer-un-qr). En **Residuos** y en la consolidación ves el **origen por punto** de cada residuo. El recorrido completo está en [QR de sedes y pacas](etiquetas.md).

---

## Operaciones

El panel de Operaciones agrupa las operaciones por lo que haces:

| Verbo | Operaciones |
|-------|-------------|
| **Recoger y transportar** | Recolección · Transporte · Retorno |
| **Recibir** | Recepción |
| **Transformar** | Procesamiento · Tratamiento · Segregación · Consolidación · Refinación · Digestión, en una sola opción |
| **Guardar** | Acopio · Ajuste |
| **Dar salida** | Transferencia · Donación · Aprovechamiento · Disposición · Confinamiento |

Generación no está aquí: registrar es la forma en que un residuo entra a la cuenta, y vive en [Residuos](#registrar-residuos). Qué hace cada operación y qué le pasa al residuo: [Operaciones y cambios del residuo](operaciones.md).

### Recoger, transportar y recibir

Se trabajan igual en **Transporte** y **Recepción**:

1. **Abiertas**: todavía se puede modificar. **Cerradas**: finalizadas, solo lectura.
2. Una ruta (transporte) o un día de recepción **no se parte** entre las dos pestañas. Si una parada o un cliente ya cerró pero la operación sigue abierta, la fila permanece en **Abiertas**.
3. La **fecha** de la fila es la fecha operacional: cuándo se cargó o recibió de verdad; si aún no, la programada; si nunca se programó, la solicitada.
4. **Planear** (cuándo, con qué vehículo o en qué punto) no es obligatorio para todas las cuentas: puedes **registrar la carga o la recepción** directamente y el sistema arma solicitud, orden e inicio por debajo.
5. El trabajo se cierra **por parada** (transporte) o **por cliente en un punto** (recepción): todos los residuos de ese grupo quedan con la misma fecha.
6. Nada se registra hacia el futuro. Si ejecutas hoy algo planeado para otro día, la fila muestra **"Planeada para el 21 · se registra hoy"**: queda con la fecha de hoy y conserva la fecha planeada. Una ruta programada para otro día se puede **iniciar** hoy; hasta que la inicies no se cargan residuos. En planta (tratar, clasificar, disponer, donar, entregar) puedes indicar una **fecha de ejecución** anterior si lo hiciste otro día; nunca una futura.

**Transporte (árbol):** ruta → paradas → residuos. Acciones del menú de fila: iniciar, reprogramar, recoger o rechazar, agregar residuo o parada, finalizar la ruta. Hay vista de **mapa** con placa, paradas y captura en panel.

#### Manifiesto de carga de una parada

En el menú de una parada, **Generar manifiesto de carga** crea el PDF de lo cargado en ella. Es **uno por orden y parada**: si la parada reúne varias solicitudes, un solo manifiesto las incluye, y volver a generarlo lo reescribe con los datos de ese momento, sin dejar copias.

Generarlo toma un rato, así que no tienes que esperar:

1. Al pedirlo, aparece en la **campana de notificaciones** (arriba a la derecha) como **En curso**. Puedes seguir trabajando o cambiar de pantalla.
2. Cuando termina, la campana te avisa con un número y la entrada pasa a **Ver documento**. Si falló, dice por qué en lenguaje claro; por ejemplo, que falta la plantilla del documento (avisa a soporte) o que la orden no tiene vehículo o planeación.
3. Si lo pides otra vez mientras sigue en curso, la campana lo muestra como **ya estaba en curso** y no lo duplica.
4. Si pasados 10 minutos no llega respuesta, la entrada dice **Sin respuesta todavía**. Vuelve a pedirlo o revisa **Ver manifiestos**.

**Ver manifiestos** (también en el menú de la parada, incluso en *Cerradas*) lista los manifiestos ya generados de esa orden, con su número, fecha y enlace al PDF.

La campana es **personal**: solo ves los avisos de lo que pediste tú, no los de otros usuarios de tu cuenta. Si quien cierra una parada es un usuario, también le avisa de su manifiesto automático; si la cierra el sistema por plazo, no hay aviso (el correo al cliente sigue igual).

![Transporte: pestañas Abiertas y Cerradas, filtros y rutas con sus paradas](img/webapp-recoleccion.png)

Al expandir una ruta ves sus paradas, y al expandir cada parada, sus residuos:

![Ruta de transporte expandida con sus paradas y el estado de cada una](img/webapp-transporte-ruta.png)

El menú **⋮** de la ruta ofrece **Editar datos de inicio**, **Agregar residuo** y **Ver mapa**:

![Menú de acciones de una ruta de transporte](img/webapp-transporte-menu-fila.png)

**Recepción (maestro–detalle):** cliente + fecha + punto de recepción; en el detalle, los residuos.

![Recepción: recepciones abiertas por cliente, fecha y punto de recepción](img/webapp-recepcion.png)

**Agregar residuo** abre el panel de recepción directa: punto de recepción, cliente, transportador, vehículo, fecha, tipo de residuo y cantidades.

![Panel Registrar recepción directa](img/webapp-recepcion-agregar-residuo.png)

Además, si trabajas con cuentas conectadas:

- **Recepción → Abiertas → Entregas por recibir:** residuos que otra cuenta te transfirió. Los recibes con tu propio tipo de residuo o los rechazas.
- **Transporte → Abiertas → Entregas a transportar:** entregas en las que otra cuenta te eligió como transportador. Registras la recogida y la entrega.

El menú muestra cuántas hay pendientes. Detalle: [Trabajar conectados](guia_conexiones.md#entregas-entre-cuentas-conectadas).

### Transformar

Una sola opción para los seis tipos de transformación. Con **Todos** ves en una lista los procesamientos y tratamientos (y lo que espera refinación o digestión), con el tipo, lo que entra y lo que sale, la fecha, el estado y la sede, en pestañas **Abiertas / Cerradas**. El filtro **Tipo** te lleva a la pantalla propia de cada tipo. Segregación y consolidación no dejan una fila propia en la lista: se ejecutan sobre residuos que ya tienes, y se llega a ellas desde el filtro de tipo o con **+ Nueva transformación**.

**+ Nueva transformación** pide el tipo y luego el residuo (en consolidación, dos o más de la misma sede, el mismo material y el mismo dueño) y abre la captura de ese tipo. Desde Residuos, **¿Qué hago con esto? → Transformar** llega al mismo lugar con el residuo elegido.

### Guardar y dar salida

Acopio, Ajuste, Transferencia, Donación, Aprovechamiento, Disposición y Confinamiento tienen cada una su pantalla. En cada residuo de la lista, el menú **⋮** tiene la acción principal (**Transferir**, **Disponer**, …): pide lo necesario (destino, fecha, cantidades) y la registra de una vez, sin pasos previos.

**Retorno** todavía no tiene captura: si tu cuenta lo tiene habilitado, verás la pantalla vacía.

---

## Solicitudes

Una sola lista para todas las solicitudes de servicio, con dos pestañas:

- **Recibidas:** las que te piden tus clientes. Muestra un contador con las que aún no has confirmado.
- **Enviadas:** las que tú pides a tus proveedores.

Cada una tiene sus pestañas **Abiertas / Cerradas**, y el **tipo de servicio** (transporte o recepción) es un filtro de la lista. El formulario cubre tipo, quiénes participan (quién genera, quién transporta y quién recibe), periodo, recurrencia opcional e ítems de residuo (material, tratamiento, cantidades, embalaje, precios, notas). Si el cliente conectado pidió con un tipo suyo, confirmas a cuál de los tuyos corresponde. Ver [Solicitudes](solicitudes.md).

Cuando registras una solicitud a nombre de un cliente **conectado**, queda esperando su aprobación: ver [Trabajar conectados](guia_conexiones.md#registrar-una-solicitud-a-nombre-de-un-cliente-conectado). En **Enviadas** también apruebas o rechazas lo que tu proveedor registra a tu nombre.

![Solicitudes recibidas de transporte abiertas, con origen, proveedor, intermedio y destino](img/webapp-solicitudes.png)

**+ Nueva solicitud** abre el formulario: quién solicita, quién transporta y quién recibe, la fecha y los ítems de residuo. Puedes **Guardar borrador** o **Confirmar**.

![Formulario de nueva solicitud de transporte](img/webapp-solicitud-nueva.png)

---

## Documentos

Los certificados y manifiestos, en un mismo lugar:

- **Los que emites:** una pestaña **Pendientes** y otra **Emitidos**, con el tipo de operación como selector. Desde Emitidos puedes **Publicar** un certificado para que tu cliente conectado lo vea en su cuenta.
- **Los que recibes:** los certificados que tus proveedores te publicaron, con filtro por tipo y enlace al PDF.

Ver [Certificados y documentos](certificados.md).

---

## Indicadores

- **Tableros:** el tablero operativo y ambiental, con solicitudes activas, toneladas gestionadas y tasa de aprovechamiento.
- **Reportes:** en **Reportes → Trazabilidad** ves la historia de cada residuo y, si pasó por cuentas conectadas, su **recorrido entre empresas** ([Trazabilidad](trazabilidad.md)). De lo que generó tu cuenta ves además las **notas y adjuntos** con que se registró.

  En **Reportes → Por punto** ves, por periodo, lo que cada [punto generador](etiquetas.md#_6-totales-por-punto) registró y lo que de ello salió de la cuenta.

  ![Trazabilidad de un residuo: acción, documento, persona, fecha y cantidades de cada evento](img/webapp-trazabilidad.png)

  ![Tablero operativo y ambiental con solicitudes activas, toneladas gestionadas y tasa de aprovechamiento](img/webapp-tableros.png)

---

## Red

**Terceros** es la ficha de cada empresa con la que trabajas, sea cliente, proveedor o ambos. Cada tarjeta de la lista lleva una insignia (**Conectado**, **Invitación enviada**, **Por responder**, **Subcuenta**) que dice cómo estás relacionado con esa empresa; sus acciones están en la ficha, en **Resumen → Relación**. En la ficha de un tercero conectado, el nombre y la identificación vienen de su cuenta. También ahí revisas lo que ese cliente te envía (correspondencias) y lo que tu proveedor tiene registrado de tu empresa, que puedes adoptar como propio. Ver [Empresas e identidad](identidad.md) y [Trabajar conectados](guia_conexiones.md).

La pestaña **Tipos de residuo** de la ficha es el catálogo de ese tercero, no sus residuos. Si atiendes sedes de ese cliente, su **Resumen** muestra lo que tienes con él: sus sedes, los kilos de sus residuos, sus solicitudes abiertas y sus certificados. Cada cifra abre esa sección [trabajando para el cliente](#trabajando-para), y **Trabajar para este cliente** abre sus Residuos.

![Listado de terceros con identificación, tipo, dirección, contacto y relación](img/webapp-configuracion-persona.png)

- **Nueva subcuenta** (solo Administrador) crea la cuenta de un cliente que tú administras; **Convertir en subcuenta** (en la tarjeta **Relación** de su ficha) hace lo mismo con un tercero que ya tienes. En la lista, su tarjeta lleva la insignia **Subcuenta** y su ficha ofrece **Cuenta propia** en lugar de invitarla. Su ficha es de solo lectura; en **Resumen**, la tarjeta **Subcuenta** tiene los botones **Cuenta propia** y **Desactivar**. Ver [Subcuentas](guia_subcuentas.md).
- **Si tu cuenta es una subcuenta:** el menú se reduce a lo que usa una subcuenta, y **Residuos** es el catálogo de tu proveedor, en solo lectura, con el aviso *Tu catálogo lo administra [proveedor]*. Si trabajas con varios proveedores, al entrar eliges uno y lo cambias en el encabezado, en [Trabajando para](#trabajando-para). Ver [Subcuentas](guia_subcuentas.md#si-eres-la-subcuenta).

---

## Configuración

Catálogos con búsqueda, grilla y alta/edición.

![Catálogo de Residuos con su clasificación, características y tratamientos](img/webapp-residuos.png)

- **Residuos:** cada tipo es residuo o material aprovechable, con sus códigos LER, Y, A/B, UN, D/R y características; Gresst calcula si es peligroso, aprovechable o mercancía peligrosa. Cada cuenta arma el suyo con el uso. Ver [Residuos y clasificación](residuos.md) y [Catálogos](catalogos.md#cómo-crece-el-catálogo).
- **Tratamientos:** los tratamientos que ofrece tu cuenta, agrupados por operación (aprovechamiento, disposición, confinamiento, procesamiento).

  ![Catálogo de Tratamientos agrupado por operación](img/webapp-tratamiento.png)
- **Instalaciones:** nombre, instalación padre, dirección, contactos, capacidades (**Genera**, recolectar, almacenar, disponer, entregar, recibir, tratar), **Acopia en** (en una sede que genera, en qué acopios se guarda lo que genera) y activo. En la ficha de una sede con **Genera** el administrador fija hasta 6 tipos de residuo frecuentes para el registro rápido. Ver [Catálogos](catalogos.md#capacidades).

  ![Catálogo de Instalaciones con sus capacidades y pestañas Activos y Eliminados](img/webapp-instalaciones.png)
- **Vehículos:** la placa identifica al vehículo. Los vehículos de tu cuenta tienen un **Responsable**, un empleado de la cuenta (opcional): si el usuario de ese empleado no puede ejecutar rutas, el formulario avisa que no verá las rutas del vehículo en la App, y si el empleado no tiene usuario, avisa que no podrá verlas. Los datos técnicos los administra la cuenta propietaria verificada; cada cuenta administra su uso y su depósito. Ver [Vehículos](catalogos.md#vehículos).

  ![Catálogo de Vehículos por tipo, con placa, modelo y capacidad](img/webapp-configuracion-vehiculo.png)
- **Terceros** está en la sección [Red](#red).

---

## Administración

Solo para el propietario de la cuenta: **Cuenta** (datos y licencias), **Propietario**, **Usuarios** (al crear uno eliges sus roles; a cada uno puedes asignarle las **sedes** en las que trabaja), **Roles** (permisos de cada rol), **Parámetros** (entre ellos el **umbral de antigüedad** de los residuos, en días, y **Compartir la dirección de los puntos generadores**), **Operaciones** (qué operaciones tiene habilitadas la cuenta y cómo se configura cada una: ciclo de vida, solicitudes y cierres) e **Integraciones** (correo, SIESA).

![Usuarios de la cuenta, activos e inactivos](img/webapp-usuarios.png)

En **Roles** eliges un rol a la izquierda y ves su descripción, sus **Permisos** y los **Usuarios** que lo tienen. Puedes crear un rol nuevo o duplicar uno existente.

![Roles de la cuenta con el número de permisos y usuarios de cada uno](img/webapp-roles.png)

### Usuarios inactivos y correos

Al desactivar a un usuario pierde el acceso, pero **su correo sigue reservado**: nadie más puede registrarse con esa dirección. Para reutilizarla:

1. En **Usuarios**, localiza al usuario **inactivo** (si está activo, desactívalo primero).
2. **⋮ → Liberar correo**, escribe el **motivo** (obligatorio, hasta 500 caracteres) y confirma.

Solo cambia su acceso: el nombre, la contraseña, los roles y el historial se conservan. Para que vuelva a entrar, edita al usuario y escribe un correo real. Si repites la acción sobre un correo ya liberado, no pasa nada.

- No puedes liberar el correo del **propietario**: transfiere antes la propiedad de la cuenta.
- Solo aplica a usuarios de tu cuenta.
- Si un correo está en un usuario inactivo o en una cuenta inactiva y su dueño lo **confirma** al registrarse (enlace mágico, Google o Microsoft), Gresst se lo asigna sin que nadie lo libere. Sin esa confirmación, el registro dice que el correo ya está en uso.
