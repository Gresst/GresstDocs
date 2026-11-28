# Licencias, SOAT y tecnomecánica

Gresst lleva el control de los documentos con vencimiento que sostienen tu operación: las **licencias y permisos** de tus instalaciones y de tu organización, y el **SOAT** y la **revisión tecnomecánica** de tus vehículos. Aquí los administras, y de ellos sale el bloque **Cumplimiento** de Inicio.

---

## Qué se controla y de quién es cada documento

| Documento | Es de… | Dónde se administra |
|-----------|--------|---------------------|
| Licencia o permiso de una **actividad** (almacenamiento, aprovechamiento, tratamiento, disposición final) | Una **instalación**, o toda la **organización** si no eliges instalación | Configuración → **Licencias y permisos** |
| Autorización de **transporte** | La **organización** (no tiene instalación) | Configuración → **Licencias y permisos** |
| **SOAT** y **revisión tecnomecánica** | Un **vehículo** | Configuración → **Vehículos** |

Una licencia se asocia a lo que **autoriza hacer**, no a la operación que registras. Por eso una licencia de tratamiento sirve para la instalación donde se trata, sin importar cuántas operaciones se registren allí.

---

## Registrar una licencia o permiso

En **Licencias y permisos**, **Nueva licencia**:

| Campo | Qué poner |
|-------|-----------|
| Número y descripción | Hasta 50 caracteres cada uno |
| Actividad autorizada | La que ampara la licencia. Puedes dejarla sin definir y completarla después |
| Entidad emisora | La autoridad que la expidió |
| Fecha de inicio y de fin | Si no tiene vencimiento, deja la fecha de fin vacía: se muestra **Sin vencimiento** y nunca figura como vencida |
| Instalación | Una instalación **de tu cuenta**, o **General de la organización** |

- Si eliges **Transporte**, la instalación se desactiva: esa autorización es de la organización.
- Una licencia **general** de una actividad cubre a todas tus instalaciones para esa actividad.
- Quitar una licencia la desactiva; no se pierde su historia.

## Registrar el SOAT y la tecnomecánica

En **Vehículos**, al crear o editar un vehículo encontrarás **Vencimiento del SOAT** y **Vencimiento de la tecnomecánica**. La lista muestra ambas fechas con su estado. Borrar una fecha del formulario la quita; si no la tocas, se conserva.

Si **otra cuenta usa la misma placa**, los datos del vehículo son compartidos y Gresst no te deja cambiarlos desde tu cuenta, para no pisar lo de la otra.

---

## Estados

Gresst calcula el estado de cada documento con el día de hoy en la **zona horaria de tu cuenta**:

| Estado | Cuándo |
|--------|--------|
| **Vigente** | Vence después de la ventana de aviso, o no tiene vencimiento |
| **Por vencer** | Vence dentro de la ventana de aviso. El día de vencimiento todavía cuenta como por vencer |
| **Vencido** | El día de vencimiento ya pasó |
| **Sin registrar** | A un vehículo le falta la fecha, o a una instalación le falta una licencia que debería tener (ver abajo) |

La ventana de aviso es de **30 días** para el SOAT y la tecnomecánica, y de **90 días** para licencias y permisos.

### Cuándo falta una licencia

Una instalación que **trata** o que **dispone** residuos debería tener la licencia de esa actividad. Si no tiene ninguna activa, ni propia ni general de la organización, aparece como **sin registrar** en Cumplimiento. Las demás capacidades no generan este aviso.

---

## Dónde lo ves

**Inicio (WebApp), bloque Cumplimiento.** Cuenta los documentos **vigentes, por vencer, vencidos y sin registrar** por categoría (licencias de instalaciones, autorizaciones de la organización, SOAT y tecnomecánica) y muestra los más urgentes, los vencidos primero. Cada uno tiene **Corregir**, que te lleva a donde se edita. Si hay más de los que caben, dice **Y N más**.

**Inicio (App), bloque del vehículo.** Avisa los vehículos con SOAT o tecnomecánica vencidos, por vencer o sin registrar, hasta tres, con **Y N vehículos más**. Si todo está en orden, o no hay señal, no muestra nada.

**Asistentes de IA.** Un asistente conectado a tu cuenta recibe los mismos conteos y documentos urgentes.

---

## Quién puede verlo y cambiarlo

| Quién | Qué puede |
|-------|-----------|
| Administrador | Ver y administrar licencias y permisos |
| Coordinador y Configurador | Ver licencias y permisos |
| Quien puede **administrar vehículos** | Editar el SOAT y la tecnomecánica |
| Quien ve **Tableros** | Ver el bloque Cumplimiento |

Los permisos se asignan por rol en **Administración → Roles**.
