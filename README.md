# Pulso Abierto - Módulo 4

## Descripción

Pulso Abierto es una aplicación web desarrollada con React y TypeScript
que permite consultar los precios actuales de Bitcoin, Ethereum y Solana
en dólares estadounidenses (USD).

Este proyecto corresponde a la versión final de la aplicación desarrollada
durante los cuatro módulos de Programación Web del IPP.

En el Módulo 4 se realiza la validación integral de la aplicación,
la revisión de sus funcionalidades, la mejora de la mantenibilidad
del código, la ejecución de pruebas automatizadas, la compilación
para producción y la publicación del código fuente en GitHub.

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
- Git.
- GitHub.

## Funcionalidades

- Consulta de precios mediante una API REST.
- Actualización de precios de criptomonedas.
- Búsqueda por nombre o símbolo.
- Selección y filtrado de criptomonedas favoritas.
- Gestión global de favoritos mediante Zustand.
- Sincronización de favoritos entre el listado y las páginas de detalle.
- Persistencia de favoritos después de recargar la aplicación.
- Persistencia de la eliminación de favoritos.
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
- Formateo centralizado de precios en dólares estadounidenses.
- Pruebas automatizadas de componentes, servicios y estado global.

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

La cantidad de resultados visibles corresponde a un dato derivado
de las criptomonedas disponibles y los filtros aplicados.

## Persistencia local

Se utiliza el middleware persist de Zustand para conservar
los favoritos mediante localStorage.

La clave utilizada en el almacenamiento del navegador es:

`pulso-abierto-favorites`

Al recargar la aplicación, los favoritos seleccionados se recuperan
automáticamente.

Cuando se elimina una criptomoneda de favoritos, el almacenamiento
local también se actualiza, conservando el cambio después de
recargar la página.

Los estados temporales de carga y error no forman parte de
la información persistida.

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

## Arquitectura y estructura del proyecto

- `src/components`: componentes reutilizables de la interfaz.
- `src/pages`: páginas de inicio, detalle y error 404.
- `src/services`: comunicación con la API externa.
- `src/types`: interfaces y tipos de TypeScript.
- `src/schemas`: esquemas de validación mediante Zod.
- `src/store`: gestión del estado global mediante Zustand.
- `src/tests`: configuración y pruebas automatizadas.
- `src/utils`: funciones auxiliares reutilizables.
- `src/utils/formatCurrency.ts`: función centralizada para formatear precios.
- `src/App.tsx`: componente principal de la aplicación.
- `src/main.tsx`: punto de entrada de la aplicación.
- `src/App.css`: estilos de la aplicación.
- `src/index.css`: estilos generales.
- `public`: recursos públicos de la aplicación.
- `evidencias`: capturas de las pruebas y verificaciones realizadas.
- `vite.config.ts`: configuración de Vite y Vitest.
- `package.json`: dependencias y comandos del proyecto.
- `package-lock.json`: registro de versiones de las dependencias.
- `.gitignore`: exclusión de archivos innecesarios del repositorio.

La estructura permite separar las responsabilidades de presentación,
navegación, comunicación con servicios externos, gestión de estado,
validación, funciones auxiliares y pruebas automatizadas.

## Instalación y ejecución

### Requisitos previos

- Node.js.
- npm.
- Git, si se desea clonar el repositorio.

Clonar el repositorio:

```bash
git clone https://github.com/nos-elias-pastene/pulso-abierto-react-m4.git
```

Ingresar a la carpeta del proyecto:

```bash
cd pulso-abierto-react-m4
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la dirección indicada por Vite en la terminal.

Dirección local utilizada durante el desarrollo:

http://localhost:5173/

## Mejora de mantenibilidad

Durante la revisión del código del Módulo 4 se identificó
una duplicación en la lógica utilizada para formatear los
precios de las criptomonedas.

Esta lógica se encontraba implementada tanto en el componente
CryptoCard como en la página CryptoDetailPage.

Para solucionar esta situación se creó el archivo:

`src/utils/formatCurrency.ts`

Este archivo centraliza el formateo de precios en una función
reutilizable, utilizada desde ambos componentes.

Los principales beneficios de esta mejora son:

- Reducción de código duplicado.
- Mayor facilidad de mantenimiento.
- Reutilización de funciones.
- Consistencia en la presentación de precios.
- Separación de responsabilidades.
- Facilidad para realizar modificaciones futuras.

Después de implementar la mejora se verificó visualmente
el funcionamiento del listado y de la página de detalle.

También se ejecutaron nuevamente las pruebas automatizadas,
la compilación y el análisis estático del código, comprobando
que la modificación no afectó las funcionalidades existentes.

## Accesibilidad y diseño adaptable

La aplicación incorpora medidas orientadas a facilitar
la interacción de diferentes personas usuarias.

Entre las medidas implementadas se encuentran:

- Uso de elementos semánticos de HTML.
- Etiquetas asociadas a los campos de formularios.
- Indicadores visuales de foco.
- Navegación mediante teclado.
- Uso de aria-label en los botones de favoritos.
- Uso de aria-pressed para representar el estado de selección.
- Mensajes comprensibles de validación y error.
- Diseño adaptable a diferentes tamaños de pantalla.

La visualización en dispositivos móviles fue comprobada
mediante las herramientas de desarrollo de Google Chrome,
utilizando una resolución de 400 x 824 píxeles.

## Pruebas automatizadas

El proyecto utiliza Vitest y React Testing Library para comprobar
el comportamiento de los componentes, el servicio, la página
principal y el estado global.

Ejecutar las pruebas:

```bash
npm run test
```

### Archivos de pruebas

| Archivo | Pruebas |
| --- | ---: |
| useCryptoStore.test.ts | 5 |
| CryptoCard.test.tsx | 7 |
| FilterForm.test.tsx | 7 |
| cryptoService.test.ts | 7 |
| HomePage.test.tsx | 7 |
| **Total** | **33** |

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
- Mensajes de error y acción de reintento.
- Recuperación después de un error de consulta.
- Selección y eliminación de favoritos desde la interfaz.
- Actualización del contador de favoritos.

Las solicitudes del servicio se simulan durante las pruebas,
evitando realizar consultas reales a CoinGecko.

Las pruebas de componentes utilizan roles, nombres accesibles
y etiquetas para identificar los elementos de la interfaz.

También se utiliza user-event para simular las interacciones
realizadas por una persona usuaria.

### Resultados finales

Fecha de ejecución: 08 de diciembre de 2026.

| Indicador | Resultado |
| --- | --- |
| Archivos de pruebas | 5 de 5 aprobados |
| Pruebas ejecutadas | 33 |
| Pruebas aprobadas | 33 |
| Pruebas fallidas | 0 |
| Porcentaje de aprobación | 100% |
| Tiempo de ejecución | 2,18 segundos |

La ejecución final se realizó después de implementar
la mejora de mantenibilidad del código.

## Validación funcional

Durante el Módulo 4 se realizaron comprobaciones manuales
para verificar el funcionamiento de la aplicación.

| Funcionalidad evaluada | Resultado |
| --- | --- |
| Consulta de precios | Correcto |
| Navegación hacia el detalle | Correcto |
| Sincronización de favoritos | Correcto |
| Persistencia de favoritos | Correcto |
| Búsqueda de criptomonedas | Correcto |
| Filtrado de favoritos | Correcto |
| Validación de caracteres del formulario | Correcto |
| Manejo de resultados vacíos | Correcto |
| Diseño adaptable a dispositivos móviles | Correcto |
| Indicadores visuales de foco | Correcto |
| Pruebas automatizadas | Correcto |
| Mejora de mantenibilidad | Correcto |
| Compilación para producción | Correcto |
| Análisis estático mediante ESLint | Correcto |
| Visualización local de la versión de producción | Correcto |

Las evidencias de las comprobaciones realizadas se encuentran
en la carpeta `evidencias` del repositorio.

## Diagnóstico técnico

### Gestión y persistencia de favoritos

Durante los módulos anteriores se identificó la necesidad
de conservar los favoritos después de recargar la página
y compartir su estado entre distintas vistas.

Para solucionar esta limitación se implementó un store global
mediante Zustand y su middleware persist.

### Recuperación de errores

Se incorporaron mecanismos de reintento para permitir
la recuperación de consultas fallidas sin necesidad de
recargar manualmente la aplicación.

La recuperación de la consulta en la página de detalle
fue comprobada durante el desarrollo del Módulo 3 mediante
la simulación de pérdida y restablecimiento de conexión.

### Duplicación de código

Durante el Módulo 4 se identificó una duplicación en el
formateo de precios utilizado por distintos componentes.

Se implementó una función auxiliar reutilizable para
centralizar esta responsabilidad y mejorar la mantenibilidad.

Las pruebas posteriores permitieron comprobar que las
funcionalidades existentes continuaron operando correctamente.

## Compilación para producción

Para generar la versión de producción se debe ejecutar:

```bash
npm run build
```

Los archivos compilados se generan en la carpeta `dist`.

La compilación final fue ejecutada correctamente el
08 de diciembre de 2026.

### Resultados de compilación

| Indicador | Resultado |
| --- | --- |
| Módulos transformados | 135 |
| Tiempo de compilación | 130 ms |
| Errores de compilación | 0 |
| Resultado | Exitoso |

### Archivos generados

| Archivo | Tamaño | Tamaño gzip |
| --- | ---: | ---: |
| HTML | 0,46 kB | 0,30 kB |
| CSS | 5,29 kB | 1,73 kB |
| JavaScript | 348,94 kB | 108,59 kB |

## Verificación de la versión de producción

Después de generar la compilación se ejecutó:

```bash
npm run preview
```

Este comando permite visualizar localmente la versión
compilada de la aplicación.

Dirección utilizada durante la verificación:

http://localhost:4173/

Se comprobó la visualización de la página principal,
la consulta de precios y la adaptación de la interfaz
a dispositivos móviles.

Durante la comprobación realizada no se observaron errores
en la consola del navegador.

## Calidad del código

Para ejecutar el análisis estático mediante ESLint:

```bash
npm run lint
```

Esta herramienta permite identificar problemas relacionados
con la calidad y las reglas de escritura del código.

La ejecución final se completó sin errores ni advertencias
reportadas en la terminal.

## Control de versiones

Se utiliza Git como sistema de control de versiones
y GitHub como plataforma de alojamiento del código fuente.

El proyecto se encuentra publicado en un repositorio público,
utilizando la rama principal `main`.

Repositorio:

https://github.com/nos-elias-pastene/pulso-abierto-react-m4

Las carpetas `node_modules` y `dist` se excluyen del repositorio
mediante el archivo `.gitignore`, debido a que pueden regenerarse
utilizando los comandos de instalación y compilación.

## Evidencias

La carpeta `evidencias` contiene capturas de pantalla
correspondientes a las comprobaciones funcionales y técnicas
realizadas durante el desarrollo del Módulo 4.

Estas incluyen:

- Consulta de precios.
- Navegación hacia páginas de detalle.
- Sincronización y persistencia de favoritos.
- Búsqueda y filtrado.
- Validación de formularios.
- Diseño adaptable.
- Resultados de pruebas automatizadas.
- Compilación y análisis estático.
- Validación de las mejoras de mantenibilidad.
- Verificación local de la versión de producción.
- Control de versiones y publicación en GitHub.

## Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo para el desarrollo,
la generación y revisión de código, la interpretación de errores,
la configuración del entorno de pruebas y la propuesta de
soluciones técnicas.

Durante el Módulo 4 también se utilizó esta herramienta
para identificar oportunidades de mejora en la mantenibilidad,
centralizar la lógica de formateo de precios, organizar
las evidencias y actualizar la documentación del proyecto.

Las propuestas fueron comprobadas mediante la ejecución
de la aplicación, las pruebas manuales, las pruebas
automatizadas, la compilación y el análisis estático.

## Conclusión

El desarrollo de Pulso Abierto permitió aplicar de manera
progresiva los conocimientos adquiridos durante los cuatro
módulos de Programación Web.

La aplicación integra componentes reutilizables, navegación
entre páginas, consumo de servicios externos, validación
de formularios, gestión global del estado, persistencia
local y pruebas automatizadas.

En el Módulo 4 se realizó una revisión integral del proyecto,
incorporando mejoras de mantenibilidad y verificando que
las funcionalidades existentes continuaran operando correctamente.

Los resultados finales de las pruebas automatizadas,
la compilación y el análisis estático permiten respaldar
el funcionamiento de la versión evaluada.

Finalmente, la publicación del código fuente en GitHub
permite disponer de un repositorio organizado y documentado,
facilitando su revisión, mantenimiento y evolución futura.

## Despliegue en producción

La aplicación fue desplegada en Vercel mediante la integración
con el repositorio de GitHub y la rama main.

- Repositorio: https://github.com/nos-elias-pastene/pulso-abierto-react-m4
- Aplicación publicada: https://pulso-abierto-react-m4.vercel.app/

Se comprobó el funcionamiento de la consulta de precios,
la navegación y la selección de favoritos en producción.

### Corrección de rutas en producción

Durante la validación del despliegue se detectó un error
404 al acceder directamente a una página de detalle.

El problema se solucionó mediante la incorporación del
archivo vercel.json, configurando la redirección interna
de las rutas hacia index.html para permitir que React
Router DOM gestione la navegación de la aplicación.

Después de actualizar el repositorio y realizar un nuevo
despliegue, se comprobó correctamente el acceso directo
a la página de detalle de Bitcoin.

Las evidencias del despliegue, la detección del problema
y su posterior solución se encuentran en la carpeta evidencias.


## Autor

José Pastene.

Carrera: Técnico en Programación.

Asignatura: Programación Web.

Institución: IPP.

Actividad Práctica Integradora - Módulo 4.

Proyecto final: Pulso Abierto.

## Verificación final

- Pruebas automatizadas: 33 de 33 aprobadas.
- Análisis estático con ESLint: sin errores ni advertencias.
- Build de producción: generado correctamente.
- Preview local: comprobado correctamente.
- Repositorio GitHub: publicado y actualizado.
- Despliegue en Vercel: realizado correctamente.
- Acceso directo a rutas de detalle: comprobado correctamente.
- Fecha de verificación: 08 de diciembre de 2026.