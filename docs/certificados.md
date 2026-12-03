# Certificados y documentos

Gresst emite en PDF los certificados y manifiestos que respaldan cada operación. Se generan en **Documentos → Certificados**.

## Tipos

| Documento | Respalda | Operaciones |
|-----------|----------|-------------|
| **Certificado de recepción** | Que la planta recibió los residuos | Recepción |
| **Manifiesto de recepción** | El detalle de lo recibido | Recepción |
| **Certificado de transporte** | El transporte completo | Transporte, Retorno |
| **Manifiesto de carga** | Lo cargado en una parada, con vehículo, conductor y ruta | Transporte |
| **Certificado de clasificación** | La separación o el procesamiento físico | Procesamiento, Segregación |
| **Certificado de tratamiento** | La transformación del residuo | Tratamiento, Refinación, Digestión |
| **Certificado de transferencia** | La entrega a un tercero | Transferencia |
| **Certificado de disposición** | La eliminación definitiva | Disposición |
| **Certificado externo** | Un documento de otra empresa que cierra residuos de cualquier operación | Cualquiera |

Además hay documentos de la orden: **manifiesto de transferencia**, **guía de despacho** y **hoja de ruta**.

## Pantalla de certificados

Una pestaña por tipo; dentro, **Pendientes** y **Emitidos**.

### Pendientes → emitir

Los residuos que ya terminaron la operación y aún no tienen certificado. Se seleccionan y se emite con una de estas modalidades:

| Modalidad | Resultado |
|-----------|-----------|
| **Individual** | Un certificado por residuo |
| **Agrupado** | Un certificado por generador, con todos sus residuos seleccionados |
| **Acumulado** | Igual que agrupado; el certificado queda marcado como acumulado |
| **Externo** | Se adjunta el documento de otra empresa, con referencia y notas, y los residuos quedan cerrados |

Al emitir se pueden agregar notas, responsable, **licencias** vigentes y soportes. El manifiesto de carga se agrupa por orden (un vehículo y una ruta), no por generador. Hay **uno por orden y parada**: se genera desde la parada en Transporte y, si lo vuelves a generar, se reescribe con los datos actuales. Cómo pedirlo y dónde ves el aviso: [Guía WebApp](guia_webapp.md#manifiesto-de-carga-de-una-parada).

### Emitidos

- **Publicar:** el certificado queda visible para el cliente conectado en su cuenta (Documentos → Certificados recibidos).
- **Ver residuos:** abre, en un panel a la derecha de alto completo, los residuos que cubre el certificado.
- **Reemitir:** vuelve a generar el PDF. Toma un rato: aparece **En curso** en la campana de notificaciones y, al terminar, la campana te avisa con el enlace al documento o con el motivo si falló. Puedes seguir trabajando mientras tanto. Si lo pides otra vez mientras sigue en curso, no se duplica.
- **Anular:** el certificado queda anulado, a la vista del cliente. Un certificado publicado nunca se modifica ni se borra. El residuo del cliente sigue dispuesto y queda marcado *certificado anulado, pendiente de reemplazo*.

El certificado lleva los tipos del proveedor, los códigos, las cantidades **recibidas** y el tratamiento. Si el ítem salió de un tipo del cliente, agrega la columna **Tu referencia**, con el nombre que tenía ese tipo al pedir el servicio. No aparece en ítems pedidos en los términos del proveedor ni en clientes sin cuenta. En la cuenta del cliente el certificado queda ligado a **su residuo**.

La pestaña muestra, por tipo: emitidos, anulados, publicados, clientes y residuos certificados.

## Anexo por punto generador

Cuando certificas lo que te envió un cliente conectado y esos residuos traen [origen por punto](etiquetas.md#_4-ver-el-origen-por-punto), el certificado de disposición puede llevar un **anexo** con los kilos por punto y material. El total del anexo cuadra con el del certificado.

- Los puntos se muestran como los ve quien certifica: las sedes propias del cliente por nombre y municipio (y la dirección, si el cliente la comparte); lo demás, como **Otro origen**.
- **Estimado** marca lo repartido en proporción, o un peso certificado distinto del enviado.
- Lo que no trae origen aparece como **Sin origen registrado**.
- No hay anexo si el certificado reúne residuos de **más de un cliente**, si el residuo ya se transformó en otro después de recibirlo, o para proveedores **sin cuenta** en Gresst.

## Verificación

Cada PDF lleva un **código QR**. Al escanearlo, cualquiera puede comprobar en Gresst que el certificado es auténtico, sin iniciar sesión.

## Certificados recibidos

Si tus proveedores están conectados contigo, los certificados que te publican aparecen en **Documentos**, en los certificados recibidos, con filtro por tipo y enlace al PDF. Ver [Trabajar conectados](guia_conexiones.md#certificados).
