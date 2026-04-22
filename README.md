# Aplicaciones Web (Grado en Ingeniería Informática. Universidad de León)

## Laboratorio 04 (semana 09/03/2026 -- 15/03/2026)

## Integración continua

[![HTML Validation](../../actions/workflows/html-validation.yml/badge.svg)](../../actions/workflows/html-validation.yml)

[![Semantic HTML](../../actions/workflows/semantic-html.yml/badge.svg)](../../actions/workflows/semantic-html.yml)

[![JavaScript Tests](../../actions/workflows/javascript-tests.yml/badge.svg)](../../actions/workflows/javascript-tests.yml)

## Testing

En el directorio `test` se facilitan una serie de tests unitarios que tienen por objetivo probar el correcto funcionamiento del fichero `inventory.js` que debéis completar (instrucciones más adelante).

Los tests se han escrito utilizando la herramienta de testing [Jest](https://jestjs.io/) y, para poder ejecutarlos en local, es necesario tener instalado en el sistema [Node.js y NPM (*Node Package Manager*)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs/development_environment#installing_node). Se facilita un fichero `package.json` en el que se declara como dependencia de desarrrollo del proyecto Jest. Se pueden instalar todas las dependencias del proyecto ejecutando el siguiente comando desde la raíz del mismo:

```
npm install
```

> [!TIP]
> Solo es necesario ejecutar el comando anterior una vez o si han cambiado la lista de dependencias del proyecto.

Una vez instaladas las dependencias se pueden ejecutar los tests con el siguiente comando:

```
npm run test
```

## Objetivos

1. Familiarizarse con código JavaScript.
2. Trabajar con funciones, objetos y arrays.
3. Conocer el concepto de serialización y el formato JSON.
4. Introducirse a la gestión de eventos en JavaScript.

## Requisitos

* [Visual Studio Code](https://code.visualstudio.com/)

## Referencias

* [JavaScript Reference@DevDocs](https://devdocs.io/javascript/)
* [JavaScript reference@MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference)


## Enunciado

Crear una página web que gestione el inventario de una tienda online ficticia. La página web deberá utilizar HTML para estructurar el contenido, el framework [pico.css](https://picocss.com/) para el diseño y maquetación básicos y JavaScript para la gestión del inventario.


## Ejercicio 1: Contenido y estilos

### 1. Contenido

Crear una página web denominada `index.html` cuyo contenido permita gestionar un inventario de productos. Su contenido debe seguir el siguiente esquema:

1. Un **contenido principal** que agrupe todo el contenido y que está dividida en dos partes:
    1. **Sección de formulario**. Compuesta por:
      * **Título** con el valor `Gestión de productos`.
      * **Formulario** que permita añadir y actualizar los diferentes
      productos que haya en el inventario. El formulario debe tener
      lo siguiente:
          * El formulario debe tener asociado el **nombre** `product`.
          * A su vez, tendrá **dos divisiones genéricas**:
              * Un área con los siguientes *widgets*:
                  * Un **campo de texto** para introducir el nombre del producto. Este campo debe ser **obligatorio**. Añadir la **label** correspondiente.
                  * Un **campo de texto** de tipo `url` para introducir la url de una imagen asociada al producto. Añadir la **label** correspondiente.
                  * Un **campo de texto** de tipo `número` para introducir el precio del producto. Por defecto tendrá valor `0`. Añadir la **label** correspondiente.
                  * Un **campo de texto** de tipo `número` para introducir la cantidad de unidades disponibles del producto. Este campo debe ser **obligatorio**. Por defecto tendrá valor `0`. Añadir la **label** correspondiente.
              * Otro área con los siguientes *widgets*:
                  * Un **botón** de tipo `button` con el texto `Añadir/Actualizar`.
                  * Un **botón** de tipo `reset` con el texto `Limpiar`.
    2. **Sección del inventario de productos**. Compuesta por:
      * **Título** con el valor `Inventario de productos`.
      * Un **botón** de tipo `button` con el texto `Refrescar`.
      * Un **botón** de tipo `button` con el texto `Exportar`.
      * Un **botón** de tipo `button` con el texto `Importar`.
      * Una **tabla** con las siguientes características:
          * **Cinco columnas**: `Nombre`, `Imagen`, `Precio`, `Cantidad` y `Acción`.
          * Los **encabezados de columnas** deben de estar agrupados en un elemento [thead](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/thead).
          * Debe haber un elemento [tbody](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tbody) etiquetado con el identificador `inventory` inicialmente **sin contenido**.

2. Un **pie de página** que contiene un párrafo con el siguiente formato:

> © 2026. Nombre y Apellidos. *Aplicaciones Web. Grado en Ingeniería Informática (Universidad de León)*.

Para este ejercicio, la página web no debe incluir ningún tipo de estilo CSS **únicamente elementos HTML**. Adicionalmente, se deberán cumplir los siguientes requisitos:

* Para estructurar el contenido debes utilizar **contenedores semánticos** siempre que puedas.
* La página web debe contener los siguientes metadatos:

| Metadato     | Valor |
|--------------|-------|
| Codificación | `UTF-8` |
| Título       | Título de la propia página |
| Autor        | Nombre y apellidos del estudiante |
| Descripción  | Propósito de la propia página |

* El código HTML debe estar validado utilizando la herramienta oficial del [World Wide Web Consortium (W3C)](https://validator.w3.org/#validate_by_upload) y **no contener ningún tipo de aviso o error**.


### 2. Estilos

La página web debe incluir los siguientes estilos CSS mediante el uso del framework [Pico.css](https://picocss.com/).

Se puede añadir el framework mediante la siguiente línea en los metadatos:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">
```

1. **Contenido principal**

    * Todo el contenido debe seguir un **layout** de tipo [container](https://picocss.com/docs/container).

    1. Sección de **formulario**

        * El formulario debe seguir un **layout** de tipo [grid](https://picocss.com/docs/grid), para que se vea por un lado los widgets y por el otro el botón.

    2. Sección del **inventario de productos**

        * Todos los **botones** tienen un aspecto [contrast](https://picocss.com/docs/button). Los botones de `Exportar` e `Importar` también tienen el aspecto [outline](https://picocss.com/docs/button).
        * La **tabla** de productos deberá:
            * Seguir un **layout** de tipo [overflow-auto](https://picocss.com/docs/overflow-auto).
            * Tener las filas de colores alternos mediante la **clase** [striped](https://picocss.com/docs/table#striped).

2. **Pie de página**

    * Todo el contenido del pie de página debe seguir un **layout** de tipo [container-fluid](https://picocss.com/docs/container).


## Ejercicio 2. Cargar scripts externos

El directorio `assets/js` contiene dos scripts escritos en JavaScript:

* Por un lado, el fichero `script.js` contiene dos funciones ya definidas que permiten agregar cierta funcionalidad relacionada con la inclusión de datos en una tabla y con la obtención de los diferentes campos de un formulario.
* Por otro lado, el fichero `inventory.js` contiene la declaración de una variable y un conjunto de funciones cuyo código está vacío.

Cargar, de forma asíncrona, ambos scripts dentro del apartado de los metadatos. Para ello, deberás revisar la documentación asociada al elemento HTML [script](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script).

## Ejercicio 3. Escribir código JavaScript

Completar el código de las funciones declaradas en el fichero `assets/js/inventory.js` según se indica en los comentarios.

Cabe destacar que en este fichero hay dos funciones cuya finalidad es trabajar con la [serialización de datos](https://en.wikipedia.org/wiki/Serialization). JavaScript ofrece un objeto global que permite la serialización utilizando el [formato JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON). Además, para que los datos puedan persistir de forma local en el disco, JavaScript ofrece otro objeto global llamado [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).

## Ejercicio 4. Eventos JavaScript

La interacción del usuario con una página web produce [eventos](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events); los cuales pueden ser controlados mediante código JavaScript. Por ejemplo, cada vez que un usuario hace click en un botón es posible controlar qué acciones realizar gracias al atributo [onclick](https://developer.mozilla.org/en-US/docs/Web/API/Element/click_event). En el valor de este atributo se pueden especificar funciones de JavaScript definidas en los ficheros externos que han sido cargados en el documento, que se ejecutarán cuando se dispare el evento.

Analizar el código del fichero `assets/js/script.js` y a continuación modificar el código de `index.html` para que:

* En la **sección de formulario**:
  * Al hacer click sobre el botón `Añadir/actualizar` se debe llamar a la función que permite actualizar el inventario pasándole como argumento los datos introducidos en el formulario.
    * **Importante**: para obtener los datos del formulario ya tienes una función definida dentro del fichero `assets/js/script.js`.

Después, con el código que hayas escrito en el fichero `assets/js/inventory.js`, modificar el código de `index.html` para que:

* En la **sección del inventario de productos**:
  * Al hacer click sobre el botón `Refrescar` se llame a la función que permite actualizar la tabla de productos, pasando como argumento el inventario definido en el fichero `assets/js/inventory.js`.
  * Al hacer click sobre el botón `Exportar` se llame a la función de exportar el inventario al almacén local, utilizando como argumento el valor `labo04`.
  * Al hacer click sobre el botón `Importar` se llame a la función de importar el inventario etiquetado con el valor `labo04` desde el almacén local.


## Ejemplo de resultado

Tras finalizar la práctica, la página web que se ha construido debe ser similar a la que se muestra en la siguiente captura:

![Captura resultado Laboratorio 04 AW](aw-lab-04-screenshot.png)


## Entregable

La solución deberá estar subida en el repositorio correspondiente del GitHub Classroom **antes del lunes 16 de marzo de 2026 a las 11:00 CEST**.

Además, se ha habilitado en Ágora una entrega, con la misma fecha límite, para que, una vez finalizada la práctica en GitHub Classroom, se descargue el zip y se entregue en dicha plataforma.