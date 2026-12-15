# Bröte.dev 🌱

**Páginas web para negocios que van empezando.** Diseñamos, programamos y publicamos la página de tu negocio por un pago único, en línea en 1 a 2 días y sin mensualidades de hosting.

📍 Guadalajara, Jalisco · 📲 [@brotedev](https://instagram.com/brotedev) · ✉️ brotedev@yahoo.com

---

## Qué hay en este repositorio

Este es el sitio oficial de Bröte.dev. Es un sitio estático: solo HTML, CSS y JavaScript, sin frameworks ni dependencias, publicado con **GitHub Pages**.

```
/
├── index.html         → Inicio: vista previa en vivo, por qué Bröte, proyecto destacado y precios
├── servicios.html     → Paquetes, tabla comparativa, proceso de 2 días, calculadora de ahorro y preguntas frecuentes
├── portafolio.html    → Casos de Casa Camelia y Velloro con capturas en computadora y celular
├── contacto.html      → WhatsApp de Mateo y Rodrigo, redes y cotizador con el brote animado
├── styles.css         → Estilos compartidos (colores, tipografía, menú, pie de página)
├── app.js             → Funciones de todas las páginas
└── img/               → Capturas del portafolio
```

## Funciones del sitio

- **Vista previa en vivo (Inicio):** el visitante escribe el nombre de su negocio, elige su giro y ve cómo se vería su página, con su link.
- **Calculadora de ahorro (Servicios):** compara lo que pagaría de mensualidad en otra plataforma contra un pago único.
- **Cotizador con brote animado (Contacto):** un brote crece mientras el cliente llena sus datos y al final abre WhatsApp con el mensaje listo para Mateo o Rodrigo.
- **Botón flotante de WhatsApp** en todas las páginas.
- **Hecho para celular:** menú tipo hamburguesa y diseño que se adapta a cualquier pantalla.
- **Accesible:** respeta la opción de "reducir movimiento" del sistema y se puede usar con teclado.

## Paquetes

| Paquete | Precio | Incluye |
| --- | --- | --- |
| Semilla | $800 MXN | Página única con hasta 4 secciones, diseño para celular, botón de WhatsApp, link propio con HTTPS, 1 ronda de cambios |
| Bröte | $1,000 MXN | Todo lo de Semilla + hasta 3 páginas, formulario y mapa, SEO básico, estadísticas de visitas, 2 rondas de cambios |

Pago único. El dominio propio (.com o .mx) es un extra.

## Cómo editar el sitio

No necesitas instalar nada: abre los archivos en cualquier editor de texto (VS Code, por ejemplo).

| Qué quieres cambiar | Dónde |
| --- | --- |
| Números de WhatsApp | `app.js`, línea `const WA = { mateo: '...', rodrigo: '...' }` (con 52 adelante, solo dígitos), y los números que se ven en el texto de cada `.html` |
| Precios y paquetes | `servicios.html` (tarjetas y tabla) e `index.html` (sección de precios) |
| Textos de cada página | El `.html` de esa página |
| Colores | `styles.css`, al inicio: `--raiz`, `--brote`, `--hoja`, `--tierra`, `--papel` |
| Giros de la vista previa | `app.js`, lista `giros` |
| Preguntas frecuentes | `servicios.html`, sección de preguntas |
| Imágenes del portafolio | Carpeta `img/` (usa el mismo nombre de archivo para reemplazarlas) |

Para verla en tu compu antes de subirla, abre `index.html` en el navegador.

## Publicar en GitHub Pages

1. Sube todos los archivos a la raíz de un repositorio en GitHub.
2. Ve a **Settings › Pages**.
3. En **Source** elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`.
4. Guarda. En uno o dos minutos el sitio queda en `https://tu-usuario.github.io/nombre-del-repo/`.

Si el repositorio se llama `tu-usuario.github.io`, el sitio queda directo en `https://tu-usuario.github.io/`.

### Conectar un dominio propio (opcional)

1. En **Settings › Pages › Custom domain** escribe el dominio (por ejemplo `brote.dev`) y guarda.
2. En tu proveedor de dominio, apunta los registros DNS a GitHub Pages siguiendo la [guía oficial de GitHub](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Cuando el dominio se verifique, activa **Enforce HTTPS**.

## Tecnología

- HTML, CSS y JavaScript sin librerías.
- Tipografías: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) y [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) desde Google Fonts.
- Animaciones hechas con SVG y CSS.

## Contacto

| | |
| --- | --- |
| Mateo | [33 2963 0006](https://wa.me/523329630006) |
| Rodrigo | [33 2827 9850](https://wa.me/523328279850) |
| Instagram | [@brotedev](https://instagram.com/brotedev) |
| Correo | brotedev@yahoo.com |

---

© 2026 Bröte.dev. Todos los derechos reservados. Hecha a mano en Guadalajara 🌱
