# QR de sedes y pacas

Una cuenta con muchas sedes pequeñas puede saber **cuánto generó cada una** sin que nadie en la sede tenga que registrarlo. Cada sede que genera tiene un **código con QR**; su personal lo pega en las pacas que embala. En el centro de acopio se lee el código, se pesa la paca por material y cada kilo queda a nombre de la sede de donde vino, hasta su disposición.

---

## Qué es cada cosa

| Palabra | Qué significa |
|---------|---------------|
| **Punto generador** | Una sede tuya con la capacidad **Genera** ([Catálogos](catalogos.md#capacidades)) donde se arman pacas |
| **QR de la sede** | El código que identifica a la sede. Todas sus pacas llevan **el mismo** |
| **Acopio** | Una sede tuya con la capacidad **Acopio**, donde se leen, pesan y agrupan las pacas |
| **Paca** | El bulto que llega con el QR de su sede. Lo que queda en el inventario son sus **materiales** |
| **Agrupado** | El residuo que resulta de juntar residuos de un mismo material |
| **Origen por punto** | Los kilos que aportó cada punto a un residuo, a un agrupado, a lo que pides o a lo que certifican |

El código tiene 9 caracteres y se escribe como `XXXX-XXXXX`. No usa letras que se confundan entre sí.

El QR no identifica una paca en particular: sabes de qué punto viene cada kilo, no cuál paca es. Gresst tampoco puede saber si una misma paca se leyó dos veces.

---

## El recorrido

Este es el recorrido en tus sedes. Si las sedes son de un cliente que atiendes, mira [Las sedes de tus clientes](#las-sedes-de-tus-clientes).

1. **Crear e imprimir el código** de cada sede que genera (WebApp).
2. **Pegarlo** en las pacas, en la sede. Allí nadie usa Gresst.
3. **Llevar** las pacas al acopio. Ese traslado se organiza por fuera de Gresst.
4. **Leer el QR y pesar** cada paca por material (App, en el acopio).
5. **Agrupar** por material (App o WebApp).
6. **Pedir la disposición** al proveedor (WebApp).
7. **Consultar** los totales de cada punto (WebApp).

---

## 1. El QR de cada sede

En el WebApp, **Configuración → Instalaciones**, el filtro **Genera → Solo las que generan** reúne tus puntos. La columna **QR** dice cuáles tienen código.

- **Una sede:** en su ficha, en **Código QR**, usa **Crear QR**.
- **Varias a la vez:** márcalas en la lista y usa **Crear QR** o **Imprimir QR**.
- **Stickers:** **Imprimir** arma un PDF en hoja carta (10 por hoja) o para impresora térmica de 100 × 50 mm, con las copias que pidas. Cada copia lleva el QR, el código y el nombre de la sede.
- Una sede tiene **un solo código activo**. Si el código se perdió, se copió o se dañó, usa **Reemplazar** y escribe el **motivo**. El código queda anulado para siempre y la sede recibe uno nuevo. Hay que cambiar los stickers.
- Cualquier instalación puede tener código, pero las pacas solo se registran contra una sede con **Genera**.

El QR contiene únicamente los 9 caracteres del código, así que en la App también se puede escribir. Los demás catálogos tienen códigos iguales: [Código QR de un registro](catalogos.md#código-qr-de-un-registro).

## 2. Leer y registrar las pacas

En la App, el ícono de QR del encabezado, **Nuevo → Leer QR** o **Leer QR de la sede** en la pantalla de registro abren la cámara. Si el sticker está dañado o no hay permiso de cámara, escribe el código.

1. Gresst muestra **de qué sede** es. Si solo registras pacas, entras directo al registro; si además puedes registrar residuos o ver el inventario de la sede, toca **Registrar pacas** ([qué ofrece cada QR](guia_app.md#leer-un-qr)).
2. Las pacas se reciben en un **acopio**. Si la sede del QR tiene elegido [dónde acopia](catalogos.md#sedes-que-generan), solo se ofrecen esos acopios (el habitual primero) y, con uno solo, no se pregunta. Si no tiene ninguno elegido: la sede que tienes elegida si es de acopio; si no, la App te pide elegir una.
3. Por cada paca eliges sus **materiales** (hasta 20) y anotas el **peso** de cada uno. Las unidades son 1 si no escribes otra cosa; el volumen, las fotos y las notas son opcionales.
4. La **fecha de generación** es el día de la lectura. Puedes ponerla hasta 30 días antes, nunca en el futuro.
5. **Guardar paca** y sigue con la siguiente de la misma sede.
6. Al **Terminar** ves el resumen: cuántas pacas, los kilos por material y el total del punto.

Cada material queda registrado como [generación](casos_entrada_salida_residuos.md#_4-generación) de la sede y pasa en el mismo paso al acopio. Si algo falla, no queda registrado ninguno de los materiales de esa paca.

No necesitas tener asignada la sede del QR: el código demuestra la procedencia. El acopio sí tiene que ser una de tus sedes.

### Si el código no sirve

| El código… | Qué pasa |
|------------|----------|
| **No existe o es de otra cuenta** | «No reconocemos ese código». Revisa que sea un QR de Gresst |
| **Está anulado** | La App lo dice y no registra nada. Pide el QR vigente de la sede |
| **Es de otro registro** (un vehículo, un empleado…) | La App dice qué es y no registra nada |
| **Es de una sede sin Genera** | La paca no se acepta al enviarla; la encuentras en [Capturas no aceptadas](guia_app.md#capturas-no-aceptadas) |
| **Es del mismo acopio** donde estás recibiendo | Elige otro acopio o lee otro QR |
| **Acopia solo en acopios que no son tuyos** | La App dice en cuáles acopia («Este punto se acopia en…») y no ofrece registrar. Pide que te asignen uno de ellos |
| **Ya no tiene ningún acopio válido** | La App dice que el punto no puede acopiar ahora y no registra. Pide que revisen **Acopia en** de la sede |
| **Se registró en un acopio que la sede no permite** (por ejemplo, desde una App sin actualizar) | No se acepta al enviarla; la encuentras en [Capturas no aceptadas](guia_app.md#capturas-no-aceptadas) |

### Sin señal

La App guarda la lista de sedes con QR de tu cuenta: si el código está en ella, ves el nombre de la sede y puedes registrar. Las pacas quedan **por enviar** y salen solas al volver la conexión, conservando el día en que leíste el código. Envíalas antes de 30 días. Un reintento nunca duplica una paca.

Un código que no está en la lista no se puede registrar sin señal: la App dice que hace falta conexión para saber qué es.

Si al enviar Gresst no acepta una, la encuentras en [Capturas no aceptadas](guia_app.md#capturas-no-aceptadas) con el motivo.

## 3. Agrupar por material

| Dónde | Cómo |
|-------|------|
| **App** | **Operaciones → Agrupar residuos**. Eliges la sede, el material y al menos dos residuos. O en **Residuos**, mantén presionado un residuo, marca los demás y toca **Agrupar** |
| **WebApp** | **Operaciones → Transformar → Consolidación**. Filtras por depósito y material y marcas los residuos. O en **Residuos**, márcalos y toca **Agrupar** en la barra |

- Todos tienen que estar en la **misma sede** y ser del **mismo material** y del **mismo dueño**, hayan venido o no de un punto con QR. El agrupado es de ese material.
- Los que vinieron con QR se juntan con los que no. Estos aportan con la sede donde se generaron.
- Un residuo comprometido en una solicitud abierta no se agrupa: se agrupa entero y la solicitud lo reserva. Cancela o ajusta la solicitud primero; el motivo dice cuál es.
- Las cifras empiezan siendo la **suma**. Puedes bajarlas; la diferencia queda como **merma** en el historial.
- Los residuos de origen quedan en cero. El agrupado conserva cuánto aportó cada punto, también si más adelante lo juntas con otro agrupado.

## 4. Ver el origen por punto

Un residuo, una paca registrada o un agrupado muestra su **Origen por punto**: en el WebApp, en **Residuos** y en la consolidación; en la App, en **Residuos** y al agrupar.

- Cada punto aparece con sus kilos, y la suma es el peso del residuo. La merma se reparte en proporción.
- La marca **Estimado** indica un reparto en proporción: por una merma o porque solo salió o queda una parte.
- **Sin origen registrado** es la parte de la que Gresst no sabe la procedencia.

## 5. Pedir la disposición

El agrupado se pide como cualquier otro residuo, en una [solicitud](solicitudes.md#el-origen-por-punto) a tu proveedor, con origen en el acopio. Cada ítem muestra su origen por punto. Si pides solo una parte, se reparte en proporción y queda **Estimado**.

El origen queda **fijo al enviar** la solicitud.

### Qué ve tu proveedor

Un proveedor conectado ve en cada ítem el **nombre y el municipio** de tus sedes, con sus kilos. La **dirección** la ve solo si activas **Compartir la dirección de los puntos generadores**, en **Administración → Parámetros** (apagada al inicio; se aplica a lo que envíes de ahí en adelante). Lo que venga de sedes de otras empresas aparece sumado como **otro origen**, sin nombre.

El [certificado](certificados.md#anexo-por-punto-generador) puede traer esos mismos kilos en un anexo por punto.

## 6. Totales por punto

En el WebApp, **Indicadores → Reportes → Por punto**: eliges el periodo y, si quieres, un punto. Por cada punto y material ves lo **registrado** y lo **despachado** (lo que salió de tu cuenta). Lo estimado se indica aparte. Desde cada registro llegas a su [historia](trazabilidad.md): en qué se agrupó, en qué salió y con qué certificado.

---

## Las sedes de tus clientes

Si atiendes las sedes de un cliente, puedes hacer todo el recorrido **a su nombre**, sin que nadie de su empresa tenga que registrar nada. Las sedes son suyas y los residuos quedan a su nombre; tú capturas.

### Preparar las sedes

En **Red → Terceros**, abre la ficha del cliente y entra a **Instalaciones**:

- Activa **Genera** en las sedes donde se arman pacas y **Acopio** en la sede del cliente donde se guardan.
- Crea e imprime el **QR** de cada punto, igual que el de [tus propias sedes](#_1-el-qr-de-cada-sede).

### Leer, pesar y agrupar

- Al leer el QR de un punto de un cliente, la App pasa a **trabajar para ese cliente** (lo dice en un aviso), muestra **de qué cliente es** y ofrece solo los **acopios de ese cliente**. Si no tienes ninguno de sus acopios asignado, lo dice y no registra. Leer después el QR de una sede tuya te devuelve a **Mi empresa**.
- Las pacas quedan registradas a nombre del cliente, en su acopio. El punto y el acopio tienen que ser del mismo cliente.
- Se agrupan como los demás: misma sede, mismo material y mismo dueño. Nunca se juntan residuos de dos clientes, ni los tuyos con los de un cliente.
- Para ver sus residuos, elige el cliente en **Trabajando para**, en el encabezado del [WebApp](guia_webapp.md#trabajando-para) o de la [App](guia_app.md#trabajando-para-un-cliente): Residuos muestra entonces solo sus sedes. En **Mi empresa** aparecen solo cuando ya van en tus vehículos o están en tus plantas, con la columna **Cliente**.

### Pedir el transporte

La solicitud de transporte la creas tú para el cliente, con origen en su acopio:

| Acción | Dónde | Qué hace |
|--------|-------|----------|
| **Agrupar y pedir transporte** | App y WebApp, en **Residuos**, trabajando para el cliente | Agrupa cada material y lo deja en la solicitud, en un solo paso |
| **Pedir transporte** | WebApp, desde el formulario de la solicitud | Pide los residuos tal como están |

Cómo funciona está en [Pedir transporte para un cliente](solicitudes.md#pedir-transporte-para-un-cliente). Al cargar en el acopio se carga ese mismo residuo, con su origen por punto, y sigue a nombre del cliente en el vehículo y en la planta.

### Certificado y totales

El [certificado](certificados.md#anexo-por-punto-generador) que le emites puede traer los kilos por punto y material. Trabajando para el cliente, **Indicadores → Reportes → Por punto** muestra solo lo suyo.

---

## Quién puede qué

| Para… | Necesitas poder… |
|-------|------------------|
| Ver los códigos de las sedes | **Ver instalaciones** |
| Crear, imprimir y reemplazar códigos | **Administrar instalaciones** |
| Leer un QR y registrar pacas | **Registrar generación**, y tener asignado el acopio |
| Agrupar | **Consolidar** |
| Pedir la disposición | **Administrar solicitudes enviadas** |
| Pedir transporte para un cliente | **Administrar solicitudes recibidas** (y **Consolidar** si además agrupas), con Transporte habilitado |
| Ver los totales por punto | **Ver la trazabilidad** |

## Cosas que conviene saber

- El código es de **tu cuenta**: otra cuenta no puede leerlo ni registrar con él.
- El agrupado no tiene un código propio: se reconoce por su material, su acopio y su origen.
- Las cifras usan siempre las mismas unidades: **unidades, kilogramos y metros cúbicos**.
