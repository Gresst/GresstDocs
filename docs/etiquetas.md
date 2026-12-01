# Etiquetas y pacas

Una **etiqueta** es un código con QR que pegas en una paca **antes** de pesarla y clasificarla. Con ella sabes, en cualquier momento, qué paca es y dónde está: desde que se arma en una sede, pasando por el camión y el acopio, hasta el pedido de disposición. Si una paca se perdió o se quedó quieta, la conciliación te lo muestra.

---

## Qué es cada cosa

| Palabra | Qué significa |
|---------|---------------|
| **Etiqueta** | Un código único, impreso con su QR, que reservas para un depósito. No es un residuo: no cuenta en tu inventario hasta que alguien la registra |
| **Lote de etiquetas** | Las etiquetas que pides de una vez para un depósito, con quién las pidió y cuándo |
| **Paca** | El residuo que nace al registrar una etiqueta. Es de **un solo material** y se reconoce por el código de su etiqueta |
| **Agrupado** | El residuo que resulta de juntar varias pacas del mismo material |

El código tiene 9 caracteres y se escribe como `XXXX-XXXXX`. No lleva letras que se confundan entre sí, y un código de otra cuenta se ve exactamente igual que uno que no existe: **«no reconocida»**.

### Estados de una etiqueta

| Estado | Cuándo |
|--------|--------|
| **Generada** | La pediste y todavía no se imprimió |
| **Impresa** | Ya se hizo el PDF de su lote |
| **Asignada** | Alguien registró su paca, y la paca todavía tiene saldo |
| **Consumida** | La paca ya no tiene saldo: se agrupó, salió o se vació |
| **Anulada** | Alguien la anuló antes de registrarla (dañada, perdida, sobrante). No se puede volver a usar |

Un código **nunca se reutiliza**, ni después de anularse ni después de consumirse.

---

## El recorrido de una paca

1. **Generar e imprimir** las etiquetas (WebApp).
2. **Pegarlas** en las pacas y **registrar** cada una leyéndola (App).
3. **Cargarla** al camión leyendo su etiqueta (App, conductor).
4. **Recibirla** en el acopio leyendo su etiqueta (App, planta).
5. **Agruparla** con otras del mismo material (App o WebApp).
6. **Pedir su disposición** en una solicitud enviada (WebApp).
7. **Conciliar**: ver dónde está cada etiqueta (WebApp).

---

## 1. Generar e imprimir etiquetas

En el WebApp, **Residuos → Etiquetas**. Elige el **depósito** y la **cantidad** (de 1 a 500) y toca **Generar etiquetas**. Quedan en un **lote** con su autor y fecha.

Para imprimirlas, en el lote elige el formato:

| Formato | Para |
|---------|------|
| **Hoja carta (10 por hoja)** | Hojas de etiquetas adhesivas, 2 × 5 |
| **Térmica (100 × 50 mm)** | Impresora de rollo, una etiqueta por página |

El PDF no se hace al instante: Gresst te avisa en la **campana** cuando está listo, con el enlace para descargarlo, o con el motivo si falló. Cada etiqueta trae el QR, el código legible, el depósito, tu cuenta y la fecha del lote. Al quedar listo, las etiquetas **Generadas** del lote pasan a **Impresas**.

- **Reimprimir:** vuelve a imprimir el lote, o pega solo los códigos que quieras. Siempre salen **los mismos códigos**: no se crean nuevos y el estado no cambia.
- **Anular:** con el botón **Anular etiqueta** pones el código y el motivo. Solo se anula una etiqueta **sin paca**. Si la paca ya está registrada y está mal, se corrige con un **Ajuste**.

## 2. Leer y registrar una paca

En la App, **Leer etiqueta** (en Inicio y en Registrar) abre la cámara. Apunta al QR; si está dañado o no tienes permiso de cámara, escribe el código.

| La etiqueta es… | Qué pasa |
|-----------------|----------|
| **Nueva** (generada o impresa) | Eliges qué es la paca, confirmas el peso sugerido y la agregas a la tanda. Al **Confirmar** se registra **una paca por etiqueta**, de **1 unidad** |
| **Una paca ya registrada** | Se abre la **paca**: material, cifras, **dónde está ahora** y, si se agrupó, en qué residuo; si salió, en qué solicitud |
| **Anulada** | Dice que está anulada y el motivo |
| **De otra cuenta o inexistente** | «No reconocemos esa etiqueta» |

La paca se registra en el depósito de la etiqueta cuando generas ahí. Si no, queda en tu sede: la etiqueta conserva su depósito de origen para la conciliación.

**Cada etiqueta es un registro aparte.** Si una sale rechazada (por ejemplo, porque ya estaba registrada) las demás de la tanda sí quedan. En **Capturas no aceptadas** verás la rechazada con el motivo y, si es porque ya tenía paca, el botón **Ver paca**.

**Sin señal** puedes registrar igual: la etiqueta queda **por enviar** en ese teléfono y se envía sola al volver la conexión. Gresst no deja que leas dos veces una etiqueta que ya está por enviar, y un código mal escrito se detecta en el teléfono. La lectura de una etiqueta que ya tiene paca sí necesita conexión.

## 3. Cargar la paca al camión

En una parada de **carga de un depósito propio**, además de **Agregar residuo** hay **Leer paca**. Lee la etiqueta: si la paca está en ese depósito, se agrega a la parada como carga **de ese mismo residuo** (no nace otro), con sus cifras actuales, que puedes bajar. Eliges a dónde va y confirmas.

Si la paca **no está en ese depósito**, la App no la agrega y te dice dónde está: en otro depósito, a bordo de un vehículo, ya agrupada o ya entregada.

La paca queda **a bordo** del vehículo hasta que se entrega. Cargarla **no** la recibe, aunque tu cuenta reciba de inmediato lo que se carga.

## 4. Recibirla en el acopio

Cuando la ruta llega a un depósito propio, la entrega la cierra la **Recepción** de planta. En la recepción de la App, **Leer paca** busca la línea con ese código y abre el formulario para recibirla. Funciona **sin conexión**, con los datos que ya cargó la pantalla.

Si la paca **no viene en esa entrega**, la App lo dice y no recibe nada. Y si la operación o el cliente todavía no están iniciados, o ya están cerrados, también lo dice: **Leer paca** no abre nada por su cuenta.

## 5. Agrupar pacas

Agrupar junta varias pacas del **mismo material**, del **mismo depósito** y con saldo, en un solo residuo. Una consolidación con pacas **no se mezcla** con residuos sin etiqueta.

| Dónde | Cómo |
|-------|------|
| **App** | **Más → Planta → Agrupar pacas**. Lees las etiquetas una a una; la App rechaza la que no cumple y dice por qué (otro depósito, otro material, ya en el grupo, ya en un grupo por enviar…). Hacen falta al menos dos |
| **WebApp** | **Operaciones → Transformar → Consolidación**. Eliges el depósito, filtras por material y marcas las pacas, o escribes o escaneas su código en el campo de etiqueta |

- **La suma:** las cifras del agrupado empiezan siendo la **suma** de las pacas. Puedes bajarlas, pero no subirlas. La diferencia queda registrada como **merma** del agrupado, y la ves debajo de cada cifra.
- Las pacas quedan en **cero** y sus etiquetas pasan a **Consumidas**.
- El agrupado conserva el enlace a cada paca: su código, su depósito de origen y sus cifras. Desde una paca consumida llegas al agrupado.
- En el inventario, el agrupado se ve con su material y **cuántas pacas lo forman**.

Para agrupar necesitas el permiso de **consolidar**.

## 6. Pedir la disposición

Un agrupado con saldo se pide como cualquier otro residuo: al crear una **solicitud enviada**, lo eliges como origen del ítem y la cantidad queda **reservada**. En la lista de residuos para la solicitud, una paca se muestra con su **código** y un agrupado con su **material, las pacas que lo forman y su depósito**, no con un número interno. Más sobre pedir: [Solicitudes](solicitudes.md).

## 7. Conciliación

En el WebApp, **Residuos → Etiquetas → Conciliación** cruza las etiquetas de un depósito con lo que pasó con su paca. Cada etiqueta muestra su estado y **dónde está**:

| Dónde está | Qué ves |
|------------|---------|
| En el depósito | El nombre del depósito |
| A bordo | Que va en un vehículo |
| Agrupada | El residuo en que se agrupó |
| Entregada | La solicitud en que salió |

Puedes filtrar por **lote, estado, alerta y fechas del lote**, y **exportar** la lista a CSV. Arriba ves los totales del depósito, que siempre cuadran: *generadas = sin registrar + asignadas + consumidas + anuladas*.

### Alertas

| Alerta | Cuándo |
|--------|--------|
| **Impresa sin registrar** | Más de **7 días** impresa y todavía sin paca |
| **A bordo con la ruta cerrada** | La paca va en un vehículo y la ruta que la cargó ya terminó, se canceló o se rechazó |
| **Recibida sin agrupar** | Más de **30 días** recibida en un depósito y sin agruparse. Una paca que sigue donde se registró no genera esta alerta |

Cada alerta tiene su contador: tócalo para filtrar la lista por ella. Una etiqueta tiene a lo sumo una alerta.

---

## Quién puede qué

| Para… | Necesitas poder… |
|-------|------------------|
| Generar, imprimir, reimprimir y anular etiquetas | **Administrar los residuos del inventario** |
| Registrar una paca | **Registrar generación** |
| Cargar pacas al camión | **Ejecutar recolección** |
| Recibir pacas en el acopio | **Ejecutar recepción** |
| Agrupar pacas | **Consolidar** |
| Pedir la disposición | **Administrar solicitudes enviadas** |
| Ver las etiquetas y la conciliación | **Ver el inventario de residuos** |

Leer una etiqueta (para ver la paca) lo puede hacer quien tenga cualquiera de estos permisos.

## Cosas que conviene saber

- Una etiqueta tiene **una sola paca**, y una paca es de **un solo material**. Para mezclar materiales, se separa primero.
- Una paca nace **al registrar la etiqueta**; no se arma a partir de material ya recibido.
- Las etiquetas son de **tu cuenta**: otra cuenta no puede leerlas ni registrarlas.
- La **etiqueta de un agrupado** no existe: el agrupado se reconoce por su material, sus pacas y su depósito.
- Las cifras usan siempre las mismas unidades: **unidades, kilogramos y metros cúbicos**.
