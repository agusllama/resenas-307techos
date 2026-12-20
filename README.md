# Reseñas de Google · 307Techos

Landing mobile-first (HTML + CSS + JavaScript puro, sin build ni dependencias) que replica la estética del cuadro oficial de reseñas de Google para pedir la opinión de los clientes de **307Techos**.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Estructura, meta tags (Open Graph, `referrer`) y textos base. |
| `styles.css` | Diseño Material / Google (colores, tipografía Roboto, animaciones, responsive). |
| `app.js` | `CONFIG` central, estrellas, redirección a Google y envío del formulario. |
| `favicon.svg` / `assets/logo.png` | Íconos de la pestaña y del acceso directo. |

## Cómo funciona

- **4 o 5 estrellas:** se iluminan al instante y, sin pedir nada más, la página redirige a `CONFIG.googleReviewUrl` con `location.replace()` después de `redirectDelayMs` (180 ms). Mientras tanto muestra un spinner y un enlace de respaldo por si el navegador interno de WhatsApp/Instagram bloquea la redirección.
- **1, 2 o 3 estrellas:** no se redirige a Google. Las estrellas quedan seleccionadas, se despliega un formulario con comentario obligatorio y un dato de contacto opcional, y se envía por AJAX a FormSubmit. Al terminar se muestra la pantalla de agradecimiento.
- Si el usuario elige 1–3 y después cambia a 4–5, se ejecuta la redirección automática.

## Configuración

Todo se edita en el objeto `CONFIG` al principio de `app.js`:

```js
const CONFIG = Object.freeze({
  businessName: '307Techos',
  businessSubtitle: 'Tapizados de techos Peugeot 307',
  businessLogoUrl: 'data:image/png;base64,...',
  googleReviewUrl: 'https://g.page/r/Cc1Pn6wsmkT9EBM/review',
  formSubmitToken: '197c9f7177432d92a616b7c90af2da8b',
  redirectDelayMs: 180
});
```

> Si cambiás el nombre del negocio, actualizá también `<title>`, `meta description` y las etiquetas Open Graph (`og:title`, `og:description`, `og:site_name`) en `index.html`. Los crawlers de WhatsApp leen esos tags directamente del HTML y no ejecutan JavaScript.

## Activación de FormSubmit (una sola vez)

El envío de 1–3 estrellas usa el endpoint gratuito `https://formsubmit.co/ajax/<formSubmitToken>` (con token privado en lugar del correo real para no exponerlo en el código público).

1. Publicá la página y hacé un envío de prueba con 1, 2 o 3 estrellas.
2. FormSubmit te va a mandar un correo de **activación** a la casilla configurada.
3. Abrilo y tocá el botón/enlace de confirmación. Revisá Spam o Promociones si no aparece.
4. Hacé un segundo envío de prueba para verificar que el correo llegue con el asunto `Nueva calificación baja (X estrellas) - 307Techos` y la tabla con los datos.

El correo incluye: negocio, calificación, comentario, nombre/teléfono (o "No informado") y fecha y hora local con zona horaria. El remitente técnico es FormSubmit; usando el token privado de FormSubmit tu dirección de correo real no queda expuesta en el repositorio ni en el cliente.

## Publicación

Es un sitio estático: subí la carpeta completa (sin build) a Cloudflare Pages, Netlify, Vercel o GitHub Pages, o arrastrala en Netlify Drop / Cloudflare Pages Direct Upload.

### Vista previa al compartir por WhatsApp

`index.html` ya incluye `og:title` y `og:description`. Para mostrar además una imagen, agregá una imagen de 1200 × 630 px y descomentá la etiqueta `og:image` con su URL absoluta.

## Detalles de accesibilidad y calidad

- Estrellas con `aria-label`, `aria-pressed`, foco visible y soporte de teclado (Tab + Enter/Espacio).
- Área táctil de cada estrella de 50 × 50 px (46 × 46 px en pantallas menores a 360 px).
- Campos con etiquetas flotantes, foco azul, mensajes de error con `role="alert"` y anuncios para lectores de pantalla.
- Respeta `prefers-reduced-motion`.
- `referrer="no-referrer"` y `rel="noreferrer"` para no filtrar el dominio intermedio a Google.
