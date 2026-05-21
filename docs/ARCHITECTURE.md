# Arquitectura — Music AI UdeC

## Visión general

Landing page estática construida con **Vite**, **HTML5**, **CSS3 (BEM + custom properties)** y **JavaScript ES6+ modular** sin frameworks UI.

```mermaid
flowchart TB
  index[index.html]
  main[main.js]
  components[components/]
  data[data/]
  services[services/]
  gemini[Gemini REST API]
  index --> main
  main --> components
  components --> data
  components --> services
  services --> gemini
  data --> knowledge[knowledge-base.js]
```

## Capas

| Capa | Responsabilidad |
|------|-----------------|
| `js/data/` | Fuente única de verdad: géneros, academia, autor |
| `js/components/` | UI como funciones `createX()` → `HTMLElement` |
| `js/services/` | Tema (localStorage) y cliente Gemini |
| `js/utils/` | DOM helpers, scroll, sanitización XSS |
| `js/config/` | Variables `import.meta.env` (Vite) |

## Theming

- Variables CSS en `css/base/_variables.css`
- Modo oscuro: `[data-theme="dark"]` en `<html>`
- Persistencia: `localStorage` clave `music-ai-theme`
- Primera visita: respeta `prefers-color-scheme`

## Chatbot contextual

1. `knowledge-base.js` concatena `about`, `genres` y `author`
2. `SYSTEM_PROMPT` restringe el alcance de respuestas
3. `geminiService.js` envía historial multi-turno a `generateContent`
4. `Chatbot.js` sanitiza mensajes del usuario con `escapeHtml`

## Seguridad

- `.env` no versionado; prefijo `VITE_` expone key en bundle (mitigar con restricción por dominio en Google Cloud)
- Sanitización de input del usuario en el chat
- Enlaces externos con `rel="noopener noreferrer"`

## Build y deploy

```bash
npm run build   # salida en dist/
```

Publicar `dist/` en Netlify, Vercel o GitHub Pages (configurar `base` en `vite.config.js` si aplica subpath).

## Actualizar contenido del autor

Colocar el PDF en `docs/HV_Fabio_Sastoque.pdf` y editar únicamente `js/data/author.js`.
