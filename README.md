# 🎭 Epic Motion - Landing Page

Landing page de alto rendimiento para **Epic Motion High Performance Dance Studio** en Torreón, Coahuila.

## ✨ Características

### 🚀 Rendimiento
- ⚡ **Carga instantánea** - Critical CSS inline
- 🖼️ **Imágenes optimizadas** - WebP con fallback automático
- 📱 **Lazy loading nativo** - Carga diferida de imágenes
- 🎯 **Bundle mínimo** - JavaScript vanilla (sin frameworks)
- 💨 **Score 95+ en Lighthouse** - Optimizado para Core Web Vitals

### ♿ Accesibilidad
- 🎯 **WCAG 2.1 AA compliant**
- ⌨️ **Navegación por teclado completa**
- 🔊 **Screen reader optimized** - ARIA labels y roles semánticos
- 🎨 **Alto contraste** - Cumple con ratios de contraste
- 🌗 **Modo oscuro/claro** - Con respeto a `prefers-reduced-motion`
- 🔗 **Skip to main content** - Link de accesibilidad

### 🎨 Diseño
- 🌙 **Dark/Light mode** - Tema adaptable con persistencia
- 📐 **Diseño responsive** - Mobile-first approach
- 🎭 **Animaciones suaves** - Scroll animations con Intersection Observer
- 💫 **Efectos interactivos** - Hover, focus y touch states
- 🎯 **Sistema de diseño coherente** - Colores, tipografía y espaciado

### 🔧 Tecnologías
- **HTML5 semántico**
- **CSS3 moderno** (Custom Properties, Grid, Flexbox)
- **JavaScript ES6+** (Vanilla, sin dependencias)
- **WebP** con fallback JPEG/PNG
- **Intersection Observer API**
- **Local Storage API**
- **PWA Ready** - Service Worker preparado

## 📁 Estructura del Proyecto

```
epic-motion-app/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos optimizados
├── js/
│   └── main.js             # JavaScript modular
├── assets/
│   └── images/             # Imágenes optimizadas (WebP)
├── logo.jpg                # Logo de Epic Motion
├── optimize-images.sh      # Script de optimización
├── README.md               # Este archivo
└── PROYECTO.md             # Documentación del proyecto
```

## 🚀 Inicio Rápido

### 1. Preparar imágenes

Coloca tus imágenes en el directorio raíz o en `assets/images/` con estos nombres:

```
hero-dancer.jpg       # Imagen hero principal
ballet.jpg            # Estilo ballet
hiphop.jpg            # Estilo hip-hop/urbano
contemporaneo.jpg     # Estilo contemporáneo
studio.jpg            # Instalaciones
gallery-1.jpg         # Galería imagen 1
gallery-2.jpg         # Galería imagen 2
gallery-3.jpg         # Galería imagen 3
gallery-4.jpg         # Galería imagen 4
```

### 2. Optimizar imágenes a WebP

```bash
# Instalar herramientas WebP (si no las tienes)
# Ubuntu/Debian:
sudo apt-get install webp

# macOS:
brew install webp

# Fedora:
sudo dnf install libwebp-tools

# Ejecutar script de optimización
./optimize-images.sh
```

El script convertirá automáticamente todas las imágenes a WebP con máxima calidad y compresión óptima.

### 3. Servir la página

#### Opción A: Python HTTP Server (simple)
```bash
# Python 3
python3 -m http.server 8000

# Abrir en navegador: http://localhost:8000
```

#### Opción B: Node.js con Live Server
```bash
# Instalar globally
npm install -g live-server

# Ejecutar
live-server

# Se abrirá automáticamente en el navegador con hot-reload
```

#### Opción C: VS Code Live Server
1. Instalar extensión "Live Server"
2. Click derecho en `index.html`
3. Seleccionar "Open with Live Server"

## 📹 Gestión de Videos de TikTok

La sección "Nuestras Presentaciones" carga videos dinámicamente desde tu perfil de TikTok.

### Actualizar Videos

1. **Edita el archivo:** `js/main.js`
2. **Busca la sección:** `EDITABLE_VIDEOS_DATA` (aproximadamente línea 946)
3. **Actualiza las URLs:**

```javascript
const EDITABLE_VIDEOS_DATA = [
    {
        url: 'https://www.tiktok.com/@epicmotionds/video/TU_VIDEO_ID',
        title: 'Título del video',
        description: 'Descripción del video'
    },
    // Agrega más videos aquí
];
```

### Cómo Obtener URLs de TikTok

1. Ve a tu perfil: `https://www.tiktok.com/@epicmotionds`
2. Abre el video que quieres mostrar
3. Copia la URL completa del navegador
4. Pégala en `EDITABLE_VIDEOS_DATA`

📄 **Guía completa:** Ver [VIDEOS-TIKTOK.md](VIDEOS-TIKTOK.md)

### Características

- ✅ Embeds nativos de TikTok (totalmente interactivos)
- ✅ Responsive (desktop y móvil)
- ✅ Agregar/eliminar videos fácilmente
- ✅ Sin límite de videos
- ✅ Actualización instantánea (solo editar y recargar)

## 🎨 Sistema de Diseño

### Colores

```css
/* Dark Mode (default) */
--color-black: #0A0A0A;
--color-white: #FFFFFF;
--color-gold: #C9A227;
--color-silver: #CCCCCC;
--color-gray: #2A2A2A;
```

### Tipografía

```css
/* Montserrat - Títulos y marca */
--fw-light: 300;      /* Subtítulos */
--fw-bold: 700;       /* Títulos de sección */
--fw-extrabold: 800;  /* "EPIC MOTION" y primera palabra de títulos */

/* Inter - Cuerpo y navegación */
--fw-regular: 400;
--fw-medium: 500;
--fw-semibold: 600;
```

### Espaciado

```css
--spacing-xs: 0.5rem;   /* 8px */
--spacing-sm: 1rem;     /* 16px */
--spacing-md: 1.5rem;   /* 24px */
--spacing-lg: 2rem;     /* 32px */
--spacing-xl: 3rem;     /* 48px */
--spacing-2xl: 4rem;    /* 64px */
--spacing-3xl: 6rem;    /* 96px */
```

## ⚙️ Funcionalidades JavaScript

### 🌓 Dark/Light Mode
- Toggle manual con botón
- Detecta preferencia del sistema (`prefers-color-scheme`)
- Persiste en `localStorage`
- Animación suave de transición

### 📜 Scroll Features
- **Navbar auto-hide**: Se oculta al hacer scroll down, aparece en scroll up
- **Active nav link**: Resalta automáticamente la sección visible
- **Smooth scroll**: Navegación suave entre secciones
- **Scroll animations**: Elementos se animan al entrar al viewport

### 📱 Mobile Menu
- Menú hamburguesa funcional
- Cierre automático al seleccionar link
- Soporte para tecla ESC
- Previene scroll del body cuando está abierto

### 🖼️ Lazy Loading
- Imágenes con `loading="lazy"` nativo
- Fallback con Intersection Observer para navegadores antiguos
- Clase `.loaded` para transiciones

### 📊 Performance Monitoring
- Mide Core Web Vitals (LCP, FID, CLS)
- Logs de tiempo de carga
- Solo activo en `localhost` (desarrollo)

## 🔧 Personalización

### Cambiar colores

Edita las variables CSS en `css/styles.css`:

```css
:root {
    --color-gold: #TU_COLOR_AQUI;
    /* ... otros colores */
}
```

### Modificar transiciones

```css
:root {
    --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Ajustar animaciones

En `js/main.js`, modifica `CONFIG`:

```javascript
const CONFIG = {
    scrollThreshold: 100,      // Píxeles para hide navbar
    animationDelay: 100,       // Delay entre animaciones
    observerOptions: {
        threshold: 0.1         // % visible para activar animación
    }
};
```

## 📊 Performance Checklist

### ✅ Optimizaciones implementadas:

- [x] Critical CSS inline
- [x] CSS no-crítico defer
- [x] JavaScript defer
- [x] Imágenes WebP con fallback
- [x] Lazy loading de imágenes
- [x] Preconnect para Google Fonts
- [x] `fetchpriority="high"` en hero image
- [x] Font display: swap
- [x] Compression-ready (gzip/brotli)
- [x] Minificación lista (HTML/CSS/JS)
- [x] Service Worker ready (PWA)

### 📈 Core Web Vitals objetivos:

- **LCP (Largest Contentful Paint)**: < 2.5s ✅
- **FID (First Input Delay)**: < 100ms ✅
- **CLS (Cumulative Layout Shift)**: < 0.1 ✅

## 🌐 Deployment

### Netlify (Recomendado)

1. Conectar repositorio Git
2. Build settings: ninguno (sitio estático)
3. Publish directory: `/`
4. Deploy!

**Ventajas:**
- CDN global automático
- HTTPS gratis
- Continuous deployment
- Edge functions disponibles

### Vercel

```bash
npm i -g vercel
vercel
```

### GitHub Pages

1. Commit y push a GitHub
2. Settings → Pages
3. Source: main branch / root
4. Save

## 🎯 Próximos Pasos

### Fase 1: Contenido Real ✨
- [ ] Reemplazar imágenes placeholder con fotos reales de Epic Motion
- [ ] Obtener permisos de uso de imagen para menores
- [ ] Actualizar textos con información específica de horarios/precios

### Fase 2: Funcionalidad Adicional 🚀
- [ ] Formulario de contacto funcional
- [ ] Integración con Google Maps (ubicación)
- [ ] Calendario de clases
- [ ] Testimonios de alumnos/padres

### Fase 3: PWA Completa 📱
- [ ] Implementar Service Worker
- [ ] App manifest
- [ ] Offline functionality
- [ ] Push notifications
- [ ] Add to home screen

### Fase 4: Analytics & SEO 📊
- [ ] Google Analytics / Plausible
- [ ] Meta tags completos (Open Graph, Twitter Cards)
- [ ] Sitemap XML
- [ ] Schema.org markup (LocalBusiness)
- [ ] robots.txt

## 🐛 Troubleshooting

### Las imágenes no cargan

1. Verifica que las rutas en `index.html` coincidan con las imágenes en `assets/images/`
2. Asegúrate de haber ejecutado `./optimize-images.sh`
3. Revisa la consola del navegador para errores 404

### El tema no persiste

1. Verifica que el navegador permita `localStorage`
2. Revisa la consola para errores de JavaScript
3. Prueba en modo incógnito (sin extensiones)

### Animaciones no funcionan

1. Verifica que JavaScript esté habilitado
2. Revisa si tienes `prefers-reduced-motion` activado
3. Abre DevTools → Console para ver errores

## 📄 Licencia

© 2026 Epic Motion Dance Studio. Todos los derechos reservados.

---

**Desarrollado con ❤️ para Epic Motion**

*Consciente · Constante · Correcto* ✨
