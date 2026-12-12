# Brumelia Café — Menú Digital

Página web estática (menú digital) para Brumelia Café, con identidad visual navideña elegante.

## Estructura

```text
brumelia-cafe/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   └── favicon.svg
│   └── fonts/
└── README.md
```

## Tecnologías

- HTML5
- CSS3
- JavaScript vanilla (sin frameworks)

## Uso local

Abre `index.html` directamente en tu navegador, o sirve la carpeta con cualquier servidor estático.

## Despliegue en Netlify

1. En Netlify, crea un nuevo sitio desde carpeta.
2. Selecciona la carpeta `brumelia-cafe` como directorio a publicar.
3. No se requiere comando de build ni configuración adicional.

## Personalización rápida

- **Productos y precios:** edita las filas `<li class="menu-item">` en `index.html`.
- **Colores y tipografía:** variables al inicio de `css/styles.css` (`:root`).
- **Animaciones:** se controlan en `css/styles.css` y `js/main.js` y respetan `prefers-reduced-motion`.
