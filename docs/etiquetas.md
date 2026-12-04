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

1. **Crear el código** de cada sede que genera (WebApp).
2. **Pegarlo** en las pacas, en la sede. Allí nadie usa Gresst.
3. **Llevar** las pacas al acopio. Ese traslado se organiza por fuera de Gresst.
4. **Leer el QR y pesar** cada paca por material (App, en el acopio).
5. **Agrupar** por material (App o WebApp).
6. **Pedir la disposición** al proveedor (WebApp).
7. **Consultar** los totales de cada punto (WebApp).

---

## 1. El QR de cada sede

En el WebApp, **Residuos → QR de sedes**, ves las sedes que generan, con su código y desde cuándo lo tienen. Con **Crear código** la sede recibe el suyo. El mismo código aparece en la ficha de la sede.

- Una sede tiene **un solo código activo**. A una sede sin **Genera** no se le crea código: actívalo primero.
- Si el código se perdió, se copió o se dañó, usa **Reemplazar** y escribe el **motivo**. El código queda anulado para siempre y la sede recibe uno nuevo. Hay que cambiar los stickers.

El QR contiene únicamente los 9 caracteres del código. Gresst todavía **no imprime los stickers**: puedes producirlos con tu herramienta de impresión a partir del código, y en la App el código también se puede escribir.

## 2. Leer y registrar las pacas

En la App, **Leer QR de la sede** (en Inicio y en Registrar) abre la cámara. Si el sticker está dañado o no hay permiso de cámara, escribe el código.

1. Gresst muestra **de qué sede** es.
2. Las pacas se reciben en tu **acopio**: la sede que tienes elegida si es de acopio; si no, la App te pide elegir una.
3. Por cada paca eliges sus **materiales** (hasta 20) y anotas el **peso** de cada uno. Las unidades son 1 si no escribes otra cosa; el volumen, las fotos y las notas son opcionales.
4. La **fecha de generación** es el día de la lectura. Puedes ponerla hasta 30 días antes, nunca en el futuro.
5. **Guardar paca** y sigue con la siguiente de la misma sede.
6. Al **Terminar** ves el resumen: cuántas pacas, los kilos por material y el total del punto.

Cada material queda registrado como [generación](casos_entrada_salida_residuos.md#_4-generación) de la sede y pasa en el mismo paso al acopio. Si algo falla, no queda registrado ninguno de los materiales de esa paca.

No necesitas tener asignada la sede del QR: el código demuestra la procedencia. El acopio sí tiene que ser una de tus sedes.

### Si el código no sirve

| El código… | Qué pasa |
|------------|----------|
| **No existe o es de otra cuenta** | «No reconocemos ese código». Revisa que sea el QR de una sede |
| **Está anulado** | La App lo dice y no registra nada. Pide el QR vigente de la sede |
| **Es del mismo acopio** donde estás recibiendo | Elige otro acopio o lee otro QR |

### Sin señal

Puedes registrar igual. La App guarda la lista de sedes con QR de tu cuenta para mostrar el nombre; si el código está bien escrito pero no está en la lista, lo ves como **Sede por confirmar**. Las pacas quedan **por enviar** y salen solas al volver la conexión, conservando el día en que leíste el código. Envíalas antes de 30 días. Un reintento nunca duplica una paca.

Si al enviar Gresst no acepta una, la encuentras en [Capturas no aceptadas](guia_app.md#capturas-no-aceptadas) con el motivo.

## 3. Agrupar por material

| Dónde | Cómo |
|-------|------|
| **App** | **Más → Planta → Agrupar residuos**. Eliges el acopio, el material y al menos dos residuos. O en **Lo que tengo**, mantén presionado un residuo, marca los demás y toca **Agrupar** |
| **WebApp** | **Operaciones → Transformar → Consolidación**. Filtras por depósito y material y marcas los residuos. O en **Residuos**, márcalos y elige **Acciones → Agrupar** |

- Cuando entre lo elegido hay algo que vino de un punto con QR, todos tienen que ser del **mismo material**, del **mismo dueño** y estar en el **mismo acopio**, y el resultado es de ese material.
- Se pueden juntar con residuos del acopio que no vinieron con QR, si cumplen lo mismo. Aportan con la sede donde se generaron.
- Un residuo comprometido en una solicitud abierta no se agrupa: se agrupa entero y la solicitud lo reserva. Cancela o ajusta la solicitud primero; el motivo dice cuál es.
- Las cifras empiezan siendo la **suma**. Puedes bajarlas; la diferencia queda como **merma** en el historial.
- Los residuos de origen quedan en cero. El agrupado conserva cuánto aportó cada punto, también si más adelante lo juntas con otro agrupado.

## 4. Ver el origen por punto

Un residuo, una paca registrada o un agrupado muestra su **Origen por punto**: en el WebApp, en **Residuos** y en la consolidación; en la App, en los residuos de **Lo que tengo** y al agrupar.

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

## Quién puede qué

| Para… | Necesitas poder… |
|-------|------------------|
| Ver los códigos de las sedes | **Ver el inventario de residuos** |
| Crear y reemplazar códigos | **Administrar los residuos del inventario** |
| Leer un QR y registrar pacas | **Registrar generación**, y tener asignado el acopio |
| Agrupar | **Consolidar** |
| Pedir la disposición | **Administrar solicitudes enviadas** |
| Ver los totales por punto | **Ver la trazabilidad** |

## Cosas que conviene saber

- El código es de **tu cuenta**: otra cuenta no puede leerlo ni registrar con él.
- El agrupado no tiene un código propio: se reconoce por su material, su acopio y su origen.
- Las cifras usan siempre las mismas unidades: **unidades, kilogramos y metros cúbicos**.
