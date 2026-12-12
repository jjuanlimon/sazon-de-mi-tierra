# Sazón de Mi Tierra

Sitio de ejemplo para portafolio: restaurante ficticio de comida dominicana en Santo Domingo Este. HTML, CSS y JavaScript puros, sin frameworks ni pasos de compilación.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `menu.js` | **El único que tocas en el día a día**: platos, precios, plato del día, zonas de delivery, testimonios, teléfono y enlaces. |
| `index.html` | Textos fijos, horario, mapa, SEO y etiquetas para compartir en WhatsApp. |
| `css/styles.css` | Diseño. Los colores están arriba del todo, en `:root`. |
| `js/logica.js` | Plato del día, descuento y mensaje de WhatsApp. |
| `js/app.js` | Arma el menú, las pestañas y conecta los botones. |
| `test/logica.test.js` | Prueba de la lógica: `node test/logica.test.js` |

## Manejar el menú (`menu.js`)

- **Plato nuevo:** copia un bloque `{ ... }` dentro de `PLATOS`, ponle un `id` único (sin espacios ni acentos) y cambia los datos.
- **Cambiar un precio:** cambia el número de `precio`, sin comas ni RD$.
- **Se acabó por hoy:** pon `agotado: true`. El plato sale tachado y sin botón. Cuando vuelva, bórralo o ponlo en `false`.
- **Quitarlo del todo:** borra su bloque completo, con la coma.
- **Categorías:** `desayunos`, `almuerzos`, `frituras`, `bebidas`, `postres`.

### Plato del día

En `PLATO_DEL_DIA` pones el `id` del plato para cada día de la semana, y la página lo cambia sola. `DESCUENTO_PLATO_DEL_DIA` es el porciento de descuento; pon `0` si no quieres descuento. Si el plato de ese día está agotado, la sección no sale.

### Delivery y testimonios

`ZONAS` lleva cada zona con su costo de envío y tiempo de entrega; pon `costo: 0` para que diga "Gratis". `TESTIMONIOS` lleva las opiniones de los clientes.

## Fotos

Las fotos son de Unsplash y sirven solo de ejemplo: algunas no son exactamente el plato dominicano que nombran. Lo mejor es usar fotos reales de tus platos. Crea una carpeta `img/`, súbelas y pon la ruta en el plato: `foto: "img/mangu.jpg"`. Lo ideal es que sean cuadradas, de unos 600 px y en formato .jpg o .webp. Si una foto falla, sale un recuadro de "Foto próximamente".

## Datos de contacto

En `CONFIG`, arriba de `menu.js`, están el WhatsApp, el teléfono, la dirección y los enlaces de Uber Eats y PedidosYa. **Todos son ficticios: cámbialos.** El WhatsApp va solo con dígitos, con 1 + código de área (`18095550123`).

En `index.html` hay otros datos que debes cambiar a mano: el horario, el mapa (`iframe` de Google Maps), el enlace "Cómo llegar" y los datos dentro de `application/ld+json`.

## Publicar

**Netlify:** entra en app.netlify.com/drop y arrastra la carpeta `sazon-de-mi-tierra`.

**GitHub Pages:** sube el contenido de la carpeta a un repositorio y, en *Settings → Pages*, escoge la rama `main` y la carpeta `/ (root)`.

Ya está publicada en **https://jjuanlimon.github.io/sazon-de-mi-tierra/** (repositorio `jjuanlimon/sazon-de-mi-tierra`). Para actualizarla, edita los archivos y corre `git add -A`, `git commit -m "Actualizar"` y `git push` dentro de esta carpeta: GitHub la vuelve a publicar en uno o dos minutos. Si cambias de dirección, cámbiala también en las etiquetas `canonical` y `og:url` de `index.html`. Para refrescar la vista previa al compartir, usa el depurador de Facebook (developers.facebook.com/tools/debug).

## Verlo en tu computadora

```
python -m http.server 5176 -d sazon-de-mi-tierra
```

Luego abre http://localhost:5176
