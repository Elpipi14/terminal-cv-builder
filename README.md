# Terminal CV Builder

Terminal CV Builder es un generador gratuito y privado de CVs profesionales. Combina una interfaz inspirada en terminales modernas con formularios convencionales, una vista previa en vivo y una plantilla Harvard Classic orientada a lectura humana y sistemas ATS.

La aplicacion funciona completamente en el navegador: no requiere cuenta, backend ni base de datos, y genera el PDF de forma local.

## Estado del proyecto

El repositorio contiene un MVP funcional con:

- edicion de datos personales, contacto, experiencia, educacion, habilidades y proyectos;
- vista previa del CV actualizada en tiempo real;
- navegacion con mouse, teclado y comandos opcionales;
- interfaz y documento en espanol o ingles;
- tres plantillas de CV con configuracion visual controlada;
- descarga local de un PDF A4 con texto seleccionable por plantilla;
- layout responsive para desktop, tablet y mobile;
- pruebas automatizadas de estado, navegacion, preview, formato y PDF.

## Principios

### Privacidad primero

Los datos del CV se consideran informacion sensible. Durante el uso normal:

- permanecen solamente en memoria dentro de la pestana actual;
- no se envian a una API ni a un servidor propio;
- no se guardan en `localStorage`, `sessionStorage`, cookies o una base de datos;
- no se incluyen en la URL;
- no se registran con analytics, telemetria o logs de aplicacion;
- desaparecen al recargar o cerrar la pagina.

El PDF tambien se construye dentro del navegador. La fuente Noto Sans Latin Extended se incluye en el bundle y no se descarga desde un servicio externo.

> Importante: como el MVP no tiene persistencia, recargar la pagina elimina el trabajo actual. Descarga el PDF antes de cerrar o actualizar la pestana.

### Contenido profesional y ATS-friendly

La plantilla evita elementos que suelen dificultar la lectura automatica:

- estructura de una sola columna;
- encabezados convencionales;
- texto seleccionable;
- fechas legibles y consistentes;
- habilidades expresadas como texto;
- ausencia de barras, estrellas, graficos y fotografias obligatorias;
- secciones vacias omitidas en el documento final.

El resultado esta orientado a compatibilidad ATS, pero ningun formato puede garantizar el comportamiento de todos los sistemas de reclutamiento.

### Una terminal, no una consola falsa

La identidad visual usa rutas, prompts, tipografia monoespaciada, separadores y comandos de navegacion. No intenta ejecutar comandos del sistema operativo ni simular una shell real.

## Como usar la aplicacion

1. Completa la seccion **Sobre mi** con nombre, titulo y perfil profesional.
2. Agrega experiencia y educacion cuando corresponda.
3. Incorpora habilidades y proyectos relevantes.
4. Completa los datos de contacto que quieras publicar.
5. Revisa los cambios en la vista previa en vivo.
6. Abre **CV** y descarga el archivo PDF.

Los datos se conservan al cambiar entre secciones mientras la pestana permanezca abierta. El indicador de progreso es orientativo y nunca bloquea la descarga de un CV incompleto.

## Plantillas y formato

La aplicacion mantiene un unico `CVData` y separa su presentacion. Cambiar de plantilla modifica la forma del documento, pero nunca modifica el contenido escrito, los idiomas ni el progreso.

| Plantilla | Caracteristicas | Compatibilidad ATS |
| --- | --- | --- |
| Harvard Classic | Una columna, monocromatica, sin foto ni configuracion decorativa | Alta orientacion |
| Minimal Professional | Acento validado, cabecera, densidad y orden de secciones | Alta orientacion |
| Creative Portfolio | Foto local opcional, acento, cabecera visual y proyectos destacados | Puede ser menor con algunos ATS |

La seccion **Diseno** permite elegir una plantilla y muestra solo los controles compatibles con ella. Las opciones disponibles pueden incluir color de acento, variante de cabecera, densidad, separadores y orden del contenido.

El orden solo afecta las secciones del documento: perfil, experiencia, educacion, habilidades y proyectos. La cabecera, el contacto y la navegacion de la aplicacion permanecen fuera de ese orden.

### Colores

Las plantillas personalizables ofrecen una paleta inicial y un selector de color. Los valores se validan contra el fondo blanco del documento para evitar combinaciones ilegibles. No se permite CSS libre ni estilos arbitrarios.

### Foto local

Creative Portfolio acepta opcionalmente imagenes JPG, PNG o WebP de hasta 3 MB. La foto se valida en el navegador, se mantiene en memoria mediante una `ObjectURL` y se utiliza en el preview y el PDF local.

La imagen nunca se sube, persiste, registra, incluye en una URL ni envia a un servicio externo. La `ObjectURL` se revoca al reemplazar o quitar la foto. Como el MVP no tiene persistencia, tambien desaparece al recargar la pestana.

## Secciones y campos

| Seccion | Contenido |
| --- | --- |
| Sobre mi | Nombre, apellido, titulo profesional y perfil profesional |
| Experiencia | Empresa, cargo, ubicacion, fechas, puesto actual, descripcion y logros |
| Educacion | Institucion, carrera o titulo, ubicacion, fechas y detalles |
| Habilidades | Lista textual de skills, sin porcentajes ni niveles arbitrarios |
| Proyectos | Nombre, descripcion, tecnologias, enlace y repositorio |
| Contacto | Email, telefono, ubicacion, LinkedIn, GitHub y portfolio |
| CV | Vista dedicada y descarga local del PDF |
| Ayuda | Lista de comandos disponibles |

Los elementos repetibles usan identificadores estables, por lo que pueden agregarse, editarse y eliminarse sin depender de su posicion en la lista.

## Navegacion

Todas las opciones visuales y los comandos actualizan la misma seccion activa.

| Comando | Destino |
| --- | --- |
| `/about` | Sobre mi |
| `/experience` | Experiencia |
| `/education` | Educacion |
| `/skills` | Habilidades |
| `/projects` | Proyectos |
| `/contact` | Contacto |
| `/design` | Diseno de CV |
| `/cv` | Vista dedicada del CV |
| `/help` | Ayuda |

Los comandos son opcionales y solo sirven para navegar. Tambien se puede usar la interfaz con mouse, controles tactiles o la tecla `Tab`.

## Vista previa responsive

La vista previa utiliza el mismo estado que los formularios y refleja los cambios inmediatamente.

- Desktop, mas de `900px`: editor y documento en dos columnas amplias.
- Tablet, entre `681px` y `900px`: dos columnas compactas para seguir viendo el CV mientras se escribe.
- Mobile, hasta `680px`: editor y preview apilados; la hoja conserva su proporcion A4.
- En mobile, `/cv` abre una vista dedicada y permite regresar al ultimo editor activo.

El preview blanco representa el documento profesional. La interfaz oscura, los prompts y la navegacion terminal no se imprimen ni forman parte del PDF.

## Idiomas

La aplicacion separa dos configuraciones:

- **Interfaz**: cambia labels, mensajes y controles de la aplicacion.
- **Documento**: cambia encabezados estructurales, nombres de meses y etiquetas del CV.

Ambas admiten espanol e ingles. Cambiar el idioma del documento no traduce ni modifica el texto escrito por el usuario.

## PDF y renderizado por plantilla

La descarga se genera localmente con `@react-pdf/renderer`. El preview HTML y el PDF usan el mismo `CVData`, `CVPresentation`, idioma del documento y reglas de visibilidad, aunque DOM y PDF utilizan renderers separados.

Todos los templates priorizan:

- pagina A4;
- texto seleccionable;
- fuente local Noto Sans con Latin Extended;
- enlaces para email, telefono y sitios web cuando el valor es valido;
- nombre de archivo derivado y sanitizado a partir del nombre del candidato;
- saltos de pagina controlados para reducir encabezados o entradas aisladas;
- soporte de caracteres largos mediante puntos de corte suaves;
- contenido y fechas adaptados al idioma elegido para el documento.

Harvard Classic conserva las reglas especificas de [`harvard-cv`](./.opencode/skills/harvard-cv/SKILL.md). Las reglas comunes del sistema viven en [`cv-templates`](./.opencode/skills/cv-templates/SKILL.md).

El modulo de PDF se carga de forma diferida al abrir la seccion **CV**, evitando incluir el motor completo en la carga inicial de la aplicacion.

## Accesibilidad

La implementacion incluye:

- labels asociados a todos los campos visibles;
- controles HTML semanticos;
- `fieldset` y `legend` para entradas repetibles;
- foco visible para navegacion por teclado;
- skip link hacia el espacio de trabajo;
- `aria-current` en la seccion activa;
- mensajes de comandos y estados PDF anunciados con regiones en vivo;
- gestion de foco al cambiar de seccion;
- soporte para `prefers-reduced-motion`;
- controles utilizables con zoom y desde `320px` CSS.

## Stack tecnico

| Area | Tecnologia |
| --- | --- |
| UI | React 19 |
| Lenguaje | TypeScript 6 en modo estricto |
| Desarrollo y build | Vite 8 |
| Estado | Context y `useReducer` de React |
| PDF | `@react-pdf/renderer` |
| Fuente PDF | `@fontsource/noto-sans` |
| Pruebas | Vitest, Testing Library y jsdom |
| Lint | Oxlint |
| Gestor de paquetes | pnpm |

No se utiliza una libreria externa de estado, un framework CSS ni un servicio remoto.

## Arquitectura

```text
terminal-cv-builder/
|-- public/                  # Favicon y recursos publicos
|-- src/
|   |-- cv/                 # Preview HTML, PDF y formateadores compartidos
|   |-- i18n/               # Textos de interfaz y documento ES/EN
|   |-- sections/           # Formularios de cada seccion
|   |-- state/              # Estado tipado, reducer, contexto y acciones
|   |-- test/               # Configuracion comun de pruebas
|   |-- templates/          # Registry, capacidades, colores y fotos locales
|   |-- types/              # Modelo de dominio del CV y presentacion
|   |-- App.tsx             # Navegacion, layout y orquestacion principal
|   |-- index.css           # Sistema visual y breakpoints responsive
|   `-- main.tsx            # Entrada de React
|-- AGENTS.md               # Reglas de desarrollo del repositorio
|-- package.json
|-- vite.config.ts
`-- README.md
```

### Flujo de datos

1. `CVProvider` crea el estado con `useReducer`.
2. Los formularios despachan acciones tipadas para actualizar una parte del modelo.
3. `CVPreview` selecciona el renderer HTML del template activo.
4. `CVPdfDocument` selecciona el renderer PDF del template activo.
5. Los formateadores compartidos normalizan fechas, enlaces, entradas visibles y nombres de archivo.

La navegacion nunca reemplaza el modelo del CV; solo cambia la seccion activa.

## Requisitos

- Node.js 22 o superior.
- pnpm.

Si pnpm no esta disponible, puede activarse mediante Corepack:

```bash
corepack enable
```

## Instalacion

```bash
git clone https://github.com/Elpipi14/terminal-cv-builder.git
cd terminal-cv-builder
pnpm install
pnpm dev
```

Vite mostrara la URL local disponible, normalmente `http://localhost:5173`.

## Scripts

| Comando | Descripcion |
| --- | --- |
| `pnpm dev` | Inicia el servidor de desarrollo con Vite |
| `pnpm typecheck` | Ejecuta TypeScript sin emitir archivos |
| `pnpm lint` | Analiza el codigo con Oxlint |
| `pnpm test` | Ejecuta la suite de Vitest una vez |
| `pnpm build` | Valida TypeScript y genera el bundle de produccion |
| `pnpm preview` | Sirve localmente el contenido generado en `dist/` |

## Verificacion

Antes de entregar cambios se recomienda ejecutar:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

La suite cubre, entre otros casos:

- preservacion de datos entre secciones;
- navegacion visual y mediante slash commands;
- actualizacion en vivo del preview;
- altas y bajas de entradas repetibles;
- borradores de habilidades;
- idiomas de interfaz y documento;
- fechas, URLs, nombres de archivo y secciones vacias;
- estructura y contenido del PDF;
- calculo orientativo del progreso.
- cambio de template y preservacion de `CVData`;
- capacidades, colores y orden de secciones;
- preview y PDF de plantillas personalizadas;
- validacion y aislamiento de fotos locales.

## Build y despliegue

Para generar una version estatica:

```bash
pnpm build
```

El resultado se guarda en `dist/` y puede publicarse en un hosting estatico. No se necesita ejecutar un servidor de aplicacion, pero el hosting debe servir `index.html` y los assets generados por Vite.

Para revisar el build localmente:

```bash
pnpm preview
```

## Limites actuales

El MVP no incluye:

- guardado automatico o recuperacion de borradores;
- cuentas, login o sincronizacion entre dispositivos;
- almacenamiento local o remoto;
- traduccion automatica del contenido;
- reescritura con inteligencia artificial;
- plantillas adicionales fuera de Harvard Classic, Minimal Professional y Creative Portfolio;
- importacion desde LinkedIn u otros servicios;
- fotografia, edad, documento, estado civil o domicilio completo obligatorios;
- cartas de presentacion;
- analytics del CV.

Estas ausencias son deliberadas para mantener el alcance, la privacidad y la simplicidad del MVP.

## Desarrollo y contribuciones

Las reglas de arquitectura, privacidad, accesibilidad y verificacion se encuentran en [`AGENTS.md`](./AGENTS.md). Los cambios deben preservar el modelo tipado, evitar dependencias innecesarias y no enviar contenido del CV a servicios externos.

## Licencia

Distribuido bajo la licencia MIT. Consulta [`LICENSE`](./LICENSE).
