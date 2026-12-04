<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/kwy404/monsoon@main/assets/mascot-dark.svg">
    <img src="https://cdn.jsdelivr.net/gh/kwy404/monsoon@main/assets/mascot.svg" width="150" alt="Mo, la mascota de Monsoon: un panda rojo con impermeable y paraguas">
  </picture>
</p>

<h1 align="center">Monsoon</h1>

<p align="center">CSS utility-first en una hoja de estilos, con temas a partir de un color y modo oscuro automático.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/monsooncss"><img src="https://img.shields.io/npm/v/monsooncss?color=3b5bdb&label=npm" alt="versión en npm"></a>
  <a href="https://github.com/kwy404/monsoon/actions/workflows/ci.yml"><img src="https://github.com/kwy404/monsoon/actions/workflows/ci.yml/badge.svg" alt="estado de la CI"></a>
  <a href="https://github.com/kwy404/monsoon/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/monsooncss?color=3b5bdb" alt="licencia MIT"></a>
</p>

<p align="center">
  <a href="https://kwy404.github.io/monsoon/es/">Documentación</a> &middot;
  <a href="https://kwy404.github.io/monsoon/components.html">Componentes</a> &middot;
  <a href="https://kwy404.github.io/monsoon/playground.html">Playground</a> &middot;
  <a href="https://kwy404.github.io/monsoon/builder.html">Constructor de páginas</a>
</p>

<p align="center">
  <a href="https://github.com/kwy404/monsoon/blob/main/README.md">English</a> &middot;
  <a href="https://github.com/kwy404/monsoon/blob/main/i18n/README.pt-BR.md">Português</a> &middot;
  Español &middot;
  <a href="https://github.com/kwy404/monsoon/blob/main/i18n/README.ja.md">日本語</a>
</p>

Monsoon es un archivo CSS con todas las clases de utilidad y los componentes ya escritos. Enlázalo, escribe clases como `px-4`, `md:grid-cols-3` o `btn btn-primary` en tu HTML y recarga. No hay compilador ni archivo de configuración. Un color en `--seed` te da un tema completo, y el modo oscuro sigue al sistema por sí solo.

## Inicio rápido

Guarda esto como `index.html` y ábrelo en el navegador:

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/monsooncss@0.2.1/dist/monsoon.min.css">
</head>
<body class="bg-background text-foreground antialiased">
  <main class="mx-auto max-w-md p-8">
    <div class="card">
      <div class="card-body space-y-4">
        <h1 class="text-2xl font-bold">Hola, Monsoon</h1>
        <p class="text-muted-foreground">Una hoja de estilos. Sin build.</p>
        <button class="btn btn-primary">Empezar</button>
      </div>
    </div>
  </main>
</body>
</html>
```

Fija la versión, como arriba, para que el archivo nunca cambie sin que lo sepas.

## Instalar con npm

```bash
npm install monsooncss
```

```js
import 'monsooncss';
```

Sin bundler, copia `node_modules/monsooncss/dist/monsoon.min.css` a tu carpeta pública y enlázalo desde tu layout. La [página de instalación](https://kwy404.github.io/monsoon/docs/installation-npm.html) indica el archivo de entrada para los frameworks más comunes.

## Tema a partir de un color

```css
:root { --seed: #0d9488; }
```

Monsoon deriva primary, secondary, accent, superficies, bordes, el anillo de foco y colores de texto legibles a partir de la semilla, con colores relativos OKLCH, en el propio navegador. Pon `style="--seed: teal"` en cualquier elemento para cambiar el tema solo de esa parte de la página. Los tests comprueban un contraste de 4.5:1 en los pares de tokens para muchas semillas, en modo claro y oscuro.

## Modo oscuro

El modo oscuro sigue `prefers-color-scheme`. Fuerza un esquema con `data-theme="dark"`, `class="dark"` o `class="light"` en la raíz o en cualquier sección; gana el ancestro con tema más cercano.

## Componentes

Hay 167 componentes, como botones, formularios, tarjetas, tablas, diálogos, menús y navegación, en la misma hoja de estilos y construidos sobre HTML nativo. Algunos comportamientos que el CSS no puede completar, como una zona para soltar archivos o un recortador de imágenes, vienen del script opcional:

```html
<script src="https://cdn.jsdelivr.net/npm/monsooncss@0.2.1/dist/monsoon.js" defer></script>
```

El script también añade valores arbitrarios como `w-[37px]` o `bg-[#0d9488]`. Cada página de componente del sitio tiene una vista previa en vivo y un botón para copiar el HTML.

## Envía menos CSS

El archivo completo pesa unos 88 kB con brotli. Para quedarte solo con las clases que usas:

```bash
npx monsooncss purge "src/**/*.html" -o public/monsoon.css
```

Usa `--safelist a,b,c` para nombres de clase construidos en tiempo de ejecución. Las clases con valores arbitrarios que aparezcan en tus archivos se compilan a la vez.

## Navegadores

Versiones actuales de Chrome, Edge, Firefox y Safari. Los temas por semilla necesitan relative color syntax (Chrome y Edge 119, Firefox 128, Safari 18). Los navegadores antiguos reciben tokens fijos de la semilla por defecto.

## Nombres de clase que pueden chocar

Las clases de componentes usan nombres cortos como `hero`, `btn`, `chip`, `ring`, `radio`, `menu`, `dropdown` y `prose`. Si tu página ya tiene una clase propia con uno de esos nombres, también recibe los estilos de Monsoon. Renombra tu clase (basta un prefijo como `app-`) o haz purge de la hoja de estilos para quedarte con las clases que usas. Desde la 0.2.1, `sheet` solo da estilo a elementos `<dialog>` y popovers, así que un `<div class="sheet">` normal ya no queda oculto. Hay alias con prefijo planificados sin quitar los nombres actuales; mira el [CHANGELOG](../CHANGELOG.md).

## Qué no incluye

- Variantes encadenadas como `dark:hover:` en las clases precompiladas (las clases con valores arbitrarios sí pueden encadenarlas).
- El modificador important.
- Modificadores de opacidad en los tonos de la paleta, como `bg-emerald-500/50`.

## Sitio web

El [sitio de documentación](https://kwy404.github.io/monsoon/es/) está en inglés, con la página de inicio también en portugués, español y japonés. Está hecho con Monsoon, Voodoo.js y glyphfox, y se genera con `node docs/_build/build.mjs`.

## Más de kwy404

[graphemely](https://kwy404.github.io/graphemely/), [edgegoat](https://kwy404.github.io/edgegoat/), [vueleap](https://kwy404.github.io/vueleap/), [numberparrot](https://kwy404.github.io/numberparrot/), [breakhound](https://kwy404.github.io/breakhound/), [Voodoo.js](https://kwy404.github.io/Voodoo.js/) (usado en las partes interactivas del sitio), [cookieowl](https://kwy404.github.io/cookieowl/), [installkite](https://kwy404.github.io/installkite/), [a11ymedic](https://kwy404.github.io/a11ymedic/), [fontsketch](https://kwy404.github.io/fontsketch/) y [kastor](https://kwy404.github.io/kastor/).

## Contribuir

Los issues y pull requests son bienvenidos. [CONTRIBUTING.md](../CONTRIBUTING.md) explica el generador y [src/components/CONVENTIONS.md](../src/components/CONVENTIONS.md) trata los componentes. Los cambios se listan en el [CHANGELOG](../CHANGELOG.md).

## Licencia

[MIT](../LICENSE). Hecho por Alexandre Kohler ([GitHub](https://github.com/kwy404), [LinkedIn](https://www.linkedin.com/in/alexandre-silva-173687256/)).
