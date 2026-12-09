# Pulso Abierto - Módulo 3

## Descripción

Pulso Abierto es una aplicación web desarrollada con React y TypeScript
que permite consultar los precios actuales de Bitcoin, Ethereum y Solana
en dólares estadounidenses (USD).

Este proyecto corresponde a la evolución de la aplicación desarrollada
en los módulos anteriores de Programación Web del IPP.

En el Módulo 3 se incorpora la gestión de estado global mediante Zustand,
persistencia de favoritos en localStorage, organización de la capa de
servicios y pruebas automatizadas para comprobar el funcionamiento
de la aplicación.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- React.
- TypeScript.
- Node.js y npm.
- Vite.
- React Router DOM.
- Zod.
- Fetch API.
- Zustand.
- localStorage.
- Vitest.
- React Testing Library.
- Testing Library User Event.
- jsdom.
- ESLint.

## Funcionalidades

- Consulta de precios mediante una API REST.
- Actualización de precios de criptomonedas.
- Búsqueda por nombre o símbolo.
- Selección y filtrado de criptomonedas favoritas.
- Gestión global de favoritos mediante Zustand.
- Sincronización de favoritos entre el listado y las páginas de detalle.
- Persistencia de la selección y eliminación de favoritos después de recargar la aplicación.
- Contador de favoritos obtenido a partir del estado global.
- Validación de formularios mediante Zod.
- Navegación hacia páginas de detalle.
- Manejo de rutas inexistentes mediante una página 404.
- Manejo de estados de carga, éxito, error y resultados vacíos.
- Reintento de consultas desde la página principal y la página de detalle.
- Recuperación de la información después de restablecer la conexión.
- Bloqueo del botón de consulta durante el estado de carga.
- Diseño adaptable a dispositivos móviles.
- Indicadores visuales de foco para navegación mediante teclado.
- Pruebas automatizadas de componentes, servicios, página principal y estado global.

## Gestión del estado

Se utiliza Zustand para administrar los identificadores de las
criptomonedas favoritas desde un store global tipado.

El store permite agregar, eliminar y limpiar favoritos mediante
actualizaciones inmutables.

Los componentes utilizan selectores para acceder a la información
y acciones necesarias.

Los estados de carga, error y formularios se mantienen fuera del
store global, evitando almacenar información innecesaria.

La cantidad de favoritos se calcula a partir de la colección
existente y no se almacena como un estado independiente.

La cantidad de resultados visibles también corresponde a un dato
derivado de las criptomonedas disponibles y los filtros aplicados.

## Persistencia local

Se utiliza el middleware persist de Zustand para conservar
los favoritos mediante localStorage.

La clave utilizada en el almacenamiento del navegador es:

pulso-abierto-favorites

Al recargar la aplicación, los favoritos seleccionados se recuperan
automáticamente.

Cuando se elimina una criptomoneda de favoritos, el almacenamiento
local también se actualiza, conservando el cambio después de
recargar la página.

Los estados temporales de carga y error no forman parte de
la información persistida.

La persistencia fue comprobada mediante la recarga de la aplicación
y la inspección del almacenamiento local utilizando las herramientas
de desarrollo del navegador.

## API utilizada

CoinGecko API.

Método HTTP: GET.

Endpoint:

https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd

La comunicación con la API se realiza mediante una función de servicio
independiente de los componentes de presentación.

El servicio utiliza fetch, comprueba response.ok, procesa la respuesta
JSON y transforma los datos en objetos tipados mediante TypeScript.

Los componentes de presentación no necesitan conocer directamente
la dirección de la API.

Durante una consulta, el botón permanece deshabilitado para evitar
solicitudes repetidas desde la página principal.

En caso de error, la aplicación presenta un mensaje comprensible
y permite reintentar la consulta desde la página principal
o desde la página de detalle.

La recuperación de la consulta desde la página de detalle fue
comprobada mediante la simulación de pérdida de conexión
y su posterior restablecimiento.

## Estructura del proyecto

- src/components: componentes reutilizables de la interfaz.
- src/pages: páginas de inicio, detalle y error 404.
- src/services: comunicación con la API externa.
- src/types: interfaces y tipos de TypeScript.
- src/schemas: esquemas de validación mediante Zod.
- src/store: gestión del estado global mediante Zustand.
- src/tests: configuración y pruebas automatizadas.
- src/App.tsx: componente principal de la aplicación.
- src/main.tsx: punto de entrada de la aplicación.
- src/App.css: estilos de la aplicación.
- src/index.css: estilos generales.
- evidencias: capturas de las pruebas realizadas.
- vite.config.ts: configuración de Vite y Vitest.
- package.json: dependencias y comandos del proyecto.
- package-lock.json: registro de versiones de las dependencias.

## Instalación y ejecución

Requisitos previos:

- Node.js.
- npm.

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la dirección indicada por Vite en la terminal.

## Pruebas automatizadas

El proyecto utiliza Vitest y React Testing Library para comprobar
el comportamiento de los componentes, el servicio, la página
principal y el estado global.

Ejecutar las pruebas:

```bash
npm run test
```

Archivos de pruebas:

| Archivo | Pruebas |
| --- | ---: |
| useCryptoStore.test.ts | 5 |
| CryptoCard.test.tsx | 7 |
| FilterForm.test.tsx | 7 |
| cryptoService.test.ts | 7 |
| HomePage.test.tsx | 7 |
| Total | 33 |

Las pruebas comprueban:

- Incorporación y eliminación de favoritos.
- Almacenamiento de múltiples favoritos.
- Limpieza de favoritos.
- Persistencia mediante localStorage.
- Representación de información en las tarjetas.
- Interacción con el botón de favoritos.
- Generación de enlaces hacia páginas de detalle.
- Interacción mediante teclado.
- Validación y limpieza de formularios.
- Funcionamiento del servicio de consulta.
- Manejo de respuestas HTTP exitosas y fallidas.
- Transformación de los datos recibidos.
- Representación del estado inicial de la aplicación.
- Representación del estado de carga.
- Deshabilitación del botón durante una consulta.
- Representación de resultados exitosos.
- Manejo de respuestas sin datos.
- Mensajes de error y acción de reintento en la página principal.
- Recuperación después de un error de consulta.
- Selección y eliminación de favoritos desde la interfaz.
- Actualización del contador de favoritos.

Las solicitudes del servicio se simulan durante las pruebas,
evitando realizar consultas reales a CoinGecko.

Las pruebas de componentes utilizan roles, nombres accesibles
y etiquetas para identificar los elementos de la interfaz.

También se utiliza user-event para simular las interacciones
realizadas por una persona usuaria.

### Resultado de las pruebas

Fecha de ejecución: 08 de diciembre de 2026.

- 5 archivos de pruebas aprobados.
- 33 pruebas aprobadas.
- 0 pruebas fallidas.
- Porcentaje de aprobación: 100%.
- Tiempo total de ejecución: 2,57 segundos.

## Pruebas manuales

Durante el desarrollo de la aplicación se realizaron comprobaciones
manuales de las siguientes funcionalidades:

- Consulta exitosa de precios.
- Selección de criptomonedas favoritas.
- Eliminación de criptomonedas favoritas.
- Filtrado de favoritos.
- Sincronización entre el listado y la página de detalle.
- Persistencia de favoritos después de recargar la página.
- Persistencia de la eliminación de favoritos después de recargar la página.
- Inspección de los favoritos almacenados en localStorage.
- Actualización del almacenamiento local al eliminar favoritos.
- Búsqueda por nombre o símbolo.
- Navegación hacia el detalle de una criptomoneda.
- Visualización de la página de detalle en dispositivos móviles.
- Navegación mediante teclado e indicadores visuales de foco.
- Simulación de pérdida de conexión mediante el modo Offline.
- Visualización del mensaje de error en la página de detalle.
- Recuperación de la consulta después de restablecer la conexión.

Las evidencias obtenidas durante el desarrollo se encuentran
en la carpeta evidencias.

## Diagnóstico técnico

### Problema 1: gestión y persistencia de favoritos

Durante la evolución de la aplicación se abordó la necesidad
de conservar los favoritos después de recargar la página y
compartir su estado entre distintas vistas.

En la versión anterior, los favoritos se administraban mediante
un estado local dentro de la página principal.

Para solucionar esta limitación se implementó un store global
mediante Zustand y su middleware persist.

La solución fue comprobada mediante la selección y eliminación
de favoritos, la recarga de la aplicación, la navegación entre
vistas y la inspección del almacenamiento local del navegador.

También se incorporaron pruebas automatizadas para comprobar
el funcionamiento del store y la interacción con la interfaz.

### Problema 2: recuperación de errores en la página de detalle

Durante la revisión de la aplicación se identificó que la página
de detalle mostraba un mensaje cuando fallaba la consulta,
pero no ofrecía una acción directa para reintentar la solicitud.

Para solucionar este problema se incorporó un botón de reintento
que permite realizar nuevamente la consulta sin necesidad
de recargar manualmente la página.

La solución fue comprobada utilizando las herramientas de
desarrollo del navegador, simulando una pérdida de conexión
mediante el modo Offline y restableciendo posteriormente
la conexión.

Después de restablecer la conexión, la aplicación recuperó
correctamente la información de la criptomoneda.

## Compilación para producción

Ejecutar:

```bash
npm run build
```

Los archivos compilados se generan en la carpeta dist.

La compilación final fue ejecutada correctamente el 08 de
diciembre de 2026, sin errores de TypeScript ni de Vite.

Resultados:

- 134 módulos transformados.
- Compilación exitosa.
- Tiempo de compilación: 131 ms.

## Calidad del código

Para ejecutar el análisis estático mediante ESLint:

```bash
npm run lint
```

Esta herramienta permite identificar problemas relacionados
con la calidad y las reglas de escritura del código.

La ejecución final de ESLint se completó sin errores
ni advertencias reportadas en la terminal.

## Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo para el desarrollo,
la configuración del entorno de pruebas, la interpretación de
errores y la propuesta de correcciones.

Las propuestas fueron revisadas y comprobadas mediante la
ejecución de la aplicación, las pruebas automatizadas,
la compilación y el análisis estático del código.

También se utilizó esta herramienta para apoyar la implementación
de la gestión global de favoritos, la persistencia local y
la recuperación de errores en la página de detalle.

El detalle del diagnóstico técnico y del uso de inteligencia
artificial se presenta en el informe técnico correspondiente
al Módulo 3.

## Autor

José Pastene.

Carrera: Técnico en Programación.

Asignatura: Programación Web.

Institución: IPP.

Actividad Práctica Integradora - Módulo 3.