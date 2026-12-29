# Astro Blog - Sitio Web Profesional

Un sitio web moderno construido con Astro que integra contenido desde Blogger API, optimizado para rendimiento y SEO.

## 🚀 Inicio Rápido

```sh
npm install
npm run dev
```

El sitio estará disponible en `http://localhost:4321`

## ✨ Características Principales

### 📰 **Sistema de Contenido Dual**
- ✅ **Blogger API Integration**: Importación automática de artículos desde Blogger
- ✅ **Content Collections**: Sistema de blog local con Markdown/MDX
- ✅ **Generación Estática**: Pre-renderizado de contenido para máximo rendimiento
- ✅ **RSS Feed**: Suscripción automática en `/rss.xml`

### 🎨 **Experiencia de Usuario**
- ✅ **PWA Completa**: Instalable con capacidades offline
- ✅ **Tema Oscuro/Claro**: Conmutación automática según preferencias del sistema
- ✅ **Tabla de Contenidos Interactiva**: Navegación automática con scroll spy
- ✅ **Responsive Design**: Optimizado para móvil, tablet y desktop
- ✅ **Comentarios Giscus**: Sistema de comentarios con GitHub Discussions

### 🔍 **SEO y Performance**
- ✅ **Schema.org JSON-LD**: Structured data completo
- ✅ **Sitemap Dinámico**: Incluye rutas estáticas y posts de Blogger
- ✅ **Optimización de Imágenes**: Procesamiento automático con Sharp
- ✅ **Open Graph**: Meta tags dinámicos para redes sociales
- ✅ **Vercel Analytics**: Métricas de rendimiento integradas

### 📡 **APIs y Formularios**
- ✅ **Formulario de Contacto**: Envío de emails con Cloudflare Email Sending
- ✅ **Newsletter**: Sistema de suscripción integrado
- ✅ **Botones de Compartir**: Twitter, LinkedIn, Facebook, WhatsApp

### 🏗️ **Arquitectura Técnica**
- ✅ **Arquitectura de Islas**: JavaScript interactivo solo cuando es necesario
- ✅ **SSR con Vercel**: Server-side rendering para contenido dinámico
- ✅ **Preact Components**: Componentes interactivos ligeros
- ✅ **CSS Personalizado**: Sistema de temas con variables CSS

## 📁 Estructura del Proyecto

```
├── public/
│   ├── favicon.svg
│   └── manifest.json
├── src/
│   ├── assets/              # Imágenes y recursos estáticos
│   ├── components/          # Componentes reutilizables
│   │   ├── ArticleCard.astro
│   │   ├── ContactForm.jsx
│   │   ├── FaqAccordion.jsx
│   │   ├── Footer.astro
│   │   ├── Giscus.astro
│   │   ├── Header.astro
│   │   ├── InteractiveHeader.jsx
│   │   ├── LatestPosts.jsx
│   │   ├── ShareButtons.astro
│   │   ├── TableOfContents.jsx
│   │   └── ...
│   ├── content/             # Content Collections
│   │   └── blog/            # Posts locales en Markdown/MDX
│   ├── layouts/
│   │   └── Layout.astro     # Layout principal
│   ├── pages/
│   │   ├── index.astro      # Página de inicio
│   │   ├── about.astro      # Sobre mí
│   │   ├── contact.astro    # Contacto
│   │   ├── faq.astro        # Preguntas frecuentes
│   │   ├── precios.astro    # Precios
│   │   ├── servicios.astro  # Servicios
│   │   ├── blog/
│   │   │   ├── [...page].astro    # Paginación de blog
│   │   │   └── [slug].astro       # Posts individuales
│   │   ├── legal/
│   │   │   ├── politica-de-privacidad.astro
│   │   │   └── terminos-de-servicio.astro
│   │   └── api/
│   │       ├── send-email.ts      # Endpoint de contacto
│   │       ├── newsletter.ts      # Endpoint de newsletter
│   │       └── posts.js           # API de posts de Blogger
│   ├── styles/
│   │   └── global.css       # Estilos globales y sistema de temas
│   ├── consts.ts            # Constantes del sitio
│   ├── content.config.ts    # Configuración de Content Collections
│   └── utils.js/ts          # Utilidades
├── astro.config.mjs         # Configuración de Astro
└── package.json
```

## 🧞 Comandos Disponibles

| Comando                    | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Instala las dependencias                         |
| `npm run dev`             | Inicia servidor de desarrollo en localhost:4321  |
| `npm run build`           | Construye el sitio para producción               |
| `npm run preview`         | Vista previa del build local                     |
| `npm run astro ...`       | Ejecuta comandos de Astro CLI                    |

## 🔄 Restaurar Cambios que Fallaron en Producción

Si has realizado cambios locales que han causado errores en producción y necesitas volver a un estado limpio del repositorio, utiliza los siguientes comandos de Git para restaurar todos los archivos al último commit confirmado:

```sh
git status
git restore .
git clean -fd
```

### Explicación de los comandos:

1. **`git status`**:
   - Muestra el estado actual del repositorio
   - Indica qué archivos han sido modificados, añadidos o eliminados
   - Te permite ver exactamente qué cambios están pendientes antes de restaurar

2. **`git restore .`**:
   - Restaura todos los archivos modificados en el directorio de trabajo
   - Vuelve los archivos al estado del último commit confirmado
   - **Nota**: Solo afecta archivos rastreados por Git (ya commiteados anteriormente)

3. **`git clean -fd`**:
   - Elimina archivos y directorios no rastreados por Git
   - `-f` fuerza la eliminación (necesario para archivos)
   - `-d` incluye directorios en la limpieza
   - **Cuidado**: Esto eliminará permanentemente archivos que no estén en el repositorio

### Cuándo usar estos comandos:

- Después de probar cambios que han fallado en producción
- Para limpiar el directorio de trabajo antes de hacer un nuevo deploy
- Cuando quieres descartar todos los cambios locales y empezar desde cero

### ⚠️ Importante:

- **Estos comandos son irreversibles** para los cambios no commiteados
- Si tienes cambios importantes que quieres guardar, haz commit primero o crea una rama
- Siempre verifica con `git status` antes de ejecutar `git clean -fd` para evitar perder archivos importantes

## 🤖 Flujo de Desarrollo con Asistente de IA

Para facilitar la detección de errores durante el desarrollo, el comando `npm run dev` ha sido modificado para registrar toda la actividad en un archivo `dev.log`.

1.  **Inicia el servidor de desarrollo**:
    ```sh
    npm run dev
    ```
    Este comando se ejecutará en segundo plano si lo inicias a través del asistente.

2.  **Revisa si hay errores**:
    Si notas algún comportamiento inesperado en la aplicación, puedes pedirle al asistente de IA que revise los registros. Simplemente di:
    > "Revisa el log de errores"

    El asistente leerá el archivo `dev.log` y te informará sobre cualquier problema que encuentre.

## 🔧 Tecnologías Utilizadas

- **Framework**: [Astro](https://astro.build/) v5.15.1 - Arquitectura de Islas
- **UI**: [Preact](https://preactjs.com/) v10.27.2 para componentes interactivos
- **Styling**: CSS personalizado con variables CSS para temas oscuro/claro
- **Content**: Astro Content Collections + Blogger API v3
- **Emails**: [Cloudflare Email Sending](https://developers.cloudflare.com/email-service/) mediante binding `EMAIL` para formularios
- **PWA**: [Vite PWA](https://vite-pwa-org.github.io/) v1.1.1
- **Deployment**: [Vercel](https://vercel.com/) con SSR
- **Optimización**: Sharp v0.34.3 para procesamiento de imágenes

## ⚙️ Configuración

### Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Blogger API (opcional - para integración con Blogger)
BLOGGER_API_KEY=tu_api_key_aqui
BLOGGER_BLOG_ID=tu_blog_id_aqui

# Cloudflare Email Sending (binding EMAIL configurado en wrangler.jsonc)
CONTACT_EMAIL=ximosa@gmail.com

# Google OAuth (para autenticación en create-post)
GOOGLE_CLIENT_ID=tu_google_client_id
GOOGLE_CLIENT_SECRET=tu_google_client_secret

# TinyMCE (para editor de texto enriquecido en create-post)
PUBLIC_TINYMCE_API_KEY=tu_tinymce_api_key

# Gemini AI (para generación de contenido con IA en create-post)
GEMINI_API_KEY=tu_gemini_api_key

# URL del sitio (para producción)
SITE_URL=https://tudominio.com
```

### Configuración de Blogger API

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la Blogger API v3
4. Crea credenciales (API Key)
5. Obtén tu Blog ID desde la URL de tu blog de Blogger
6. Añade las variables al archivo `.env`

### Configuración de Cloudflare Email Sending

1. Ten el dominio remitente onboardeado en Cloudflare Email Sending
2. Configura el binding `EMAIL` en `wrangler.jsonc` (`send_email`) con el remitente y destinatario permitidos
3. El envío se realiza con `env.EMAIL.send(...)` desde el Worker; no requiere API key

### Configuración de Google OAuth (para create-post)

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la Google+ API y Google OAuth2 API
4. Crea credenciales OAuth 2.0 (ID de cliente)
5. Configura los orígenes autorizados y URIs de redireccionamiento:
   - Origen autorizado: `http://localhost:4321` (desarrollo) y tu dominio en producción
   - URI de redireccionamiento: `/api/auth/callback`
6. Añade `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` al archivo `.env`

### Configuración de TinyMCE (para create-post)

1. Ve a [TinyMCE](https://www.tiny.cloud/)
2. Crea una cuenta gratuita o inicia sesión
3. Obtén tu API Key desde el dashboard
4. Añade `PUBLIC_TINYMCE_API_KEY` al archivo `.env`

### Configuración de Gemini AI (para create-post)

1. Ve a [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Crea una nueva API Key para Gemini
3. Añade `GEMINI_API_KEY` al archivo `.env`

### Configuración de Comentarios (Giscus)

1. Habilita GitHub Discussions en tu repositorio
2. Instala la [app de Giscus](https://github.com/apps/giscus)
3. Configura Giscus en el componente `Giscus.astro`

## 📱 PWA - Progressive Web App

El sitio está configurado como PWA completa probando:
- **Service Worker**: Cache automático de recursos críticos
- **Instalable**: Añadir a pantalla de inicio
- **Offline**: Funcionalidad básica sin conexión
- **Manifest**: Configurado para "Webgae - Desarrollo Web Moderno"

## 🎨 Sistema de Diseño

### Temas Claro/Oscuro

El sitio utiliza un sistema de temas basado en variables CSS:

- **Modo Claro**: Fondo blanco con texto oscuro
- **Modo Oscuro**: Fondo oscuro (#111827) con texto claro
- **Conmutación**: Automática según preferencias del sistema
- **Variables**: Definidas en `src/styles/global.css`

### Componentes Principales

- **Header**: Navegación sticky con menú responsive
- **Footer**: Información de contacto y enlaces
- **ArticleCard**: Tarjetas de artículos con imagen
- **FaqAccordion**: Acordeón de preguntas frecuentes
- **ContactForm**: Formulario de contacto funcional
- **TableOfContents**: Navegación automática en posts

## 📊 Content Collections

El proyecto utiliza Astro Content Collections para gestionar posts locales:

```typescript
// src/content/blog/mi-post.md
---
title: "Mi Primer Post"
description: "Descripción del post"
pubDate: 2024-01-01
heroImage: "./imagen.jpg"
---

Contenido del post en Markdown...
```

## 🌐 Integración con Blogger

El sitio puede importar posts desde Blogger API:

- **Paginación**: Carga automática de más posts
- **Artículos Relacionados**: Basados en etiquetas compartidas
- **Sitemap**: Generación automática de URLs de Blogger
- **Caché**: Los posts se pre-renderizan en build time

## 📧 Formularios

### Formulario de Contacto

Ubicado en `/contact`, envía emails usando Cloudflare Email Sending (binding `EMAIL`):

- Validación de campos
- Mensajes de error/éxito
- Reply-to automático al email del usuario

### Newsletter

Sistema de suscripción integrado:

- Formulario en footer
- Notificación por email al administrador
- Confirmación al usuario

## 🚀 Deployment en Vercel

El proyecto está optimizado para Vercel:

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno
3. Deploy automático en cada push

**Configuración automática:**
- SSR habilitado
- Vercel Analytics activado
- Optimización de imágenes
- Edge Functions para APIs

## 📈 SEO

### Structured Data

Cada página incluye Schema.org JSON-LD:

- **Organization**: Información de la empresa
- **WebSite**: Datos del sitio
- **BlogPosting**: Metadatos de artículos
- **Service**: Descripción de servicios

### Sitemap

Generación automática en `/sitemap-index.xml`:

- Rutas estáticas
- Posts de Content Collections
- Posts de Blogger API (si está configurado)

### Meta Tags

- Open Graph para redes sociales
- Twitter Cards
- Canonical URLs
- Robots meta tags

## 🎯 Páginas Principales

- **/** - Página de inicio con hero y últimos posts
- **/blog** - Lista de artículos con paginación
- **/blog/[slug]** - Artículo individual con TOC y comentarios
- **/about** - Sobre mí
- **/contact** - Formulario de contacto
- **/servicios** - Servicios ofrecidos
- **/precios** - Planes y precios
- **/faq** - Preguntas frecuentes
- **/legal/politica-de-privacidad** - Política de privacidad
- **/legal/terminos-de-servicio** - Términos de servicio

## 🔒 Seguridad

- Variables de entorno para datos sensibles
- Validación de formularios
- Protección CSRF en APIs
- Headers de seguridad configurados

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Contacto

Para preguntas o sugerencias, visita [webgae.com/contact](https://webgae.com/contact)

---

Hecho con ❤️ usando [Astro](https://astro.build/)
