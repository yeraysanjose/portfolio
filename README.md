# Portfolio de Yeray San José Aguado

Portfolio personal de desarrollador frontend, construido con Next.js, donde muestro mis proyectos y mi experiencia.

**Web:** Próximamente

<!-- ![Captura del portfolio]() -->

## Estado del proyecto

En desarrollo.

- [x] Rutas por idioma (`/es`)
- [ ] Hero
- [ ] Proyectos y detalle de proyecto
- [ ] Experiencia, formación y contacto
- [ ] Versión en inglés (`/en`)
- [ ] Proyectos cargados desde la API de GitHub

## Tecnologías

- Next.js (App Router) y React
- TypeScript
- CSS Modules
- pnpm
- ESLint

## Cómo ejecutarlo en local

Requisitos:

- Node.js 26 LTS
- pnpm 12

```bash
git clone https://github.com/yeraysanjose/portfolio.git
cd portfolio
pnpm install
pnpm run dev
```

La aplicación estará en `http://localhost:3000`.

Otros comandos:

```bash
pnpm lint    # revisa el código
pnpm build   # genera la versión de producción
```

## Estructura del proyecto

```
src/
├── app/
│   ├── [lang]/      # páginas, agrupadas por idioma
│   ├── favicon.ico
│   └── globals.css
└── i18n/            # configuración de idiomas
```

## Flujo de trabajo

El proyecto sigue GitFlow de forma ligera:

- `main`: versión publicada.
- `develop`: integración del trabajo.
- `feature/*`: una rama por funcionalidad, que se fusiona en `develop` con `--no-ff`.
- `release/*` y `hotfix/*`: para publicar y corregir errores en producción.

Los commits siguen [Conventional Commits](https://www.conventionalcommits.org/), por ejemplo `feat(i18n): add language-based routing with Spanish locale`.

## Decisiones técnicas

- **Por qué CSS Modules y no Tailwind:** Prefiero mantener los estilos en archivos CSS separados del marcado: el JSX se lee mejor y practico CSS estándar. Además, cada archivo `.module.css` se limita a su componente, así que no hay colisiones de nombres.
- **Por qué rutas por idioma (/es y /en) y no cookie o parámetro:** Cada idioma tiene su propia URL (`/es`, `/en`). Así se puede compartir un enlace a una versión concreta, los buscadores indexan cada idioma por separado y las páginas se pueden generar de forma estática. Con un parámetro (`?lang=en`) la página pasaría a ser dinámica, y con una cookie la misma URL mostraría contenido distinto según el usuario, lo que perjudica al SEO y al compartir enlaces.
- **Por qué Cache Components:** Es el modelo de caché actual de Next.js: se prerenderiza lo posible y lo que depende de datos externos se cachea de forma explícita con `use cache`. Lo elegí porque, en un futuro, los proyectos se cargarán desde la API de GitHub, y así controlo cuánto tiempo se guardan esos datos y evito el límite de peticiones.
- **Cómo se diseñó la interfaz:** Está diseñada con ayuda del agente de Inteligencia Artificial de Figma, creando modos claro y oscuro, diseños responsive, componentes y variables CSS.
- **Por qué Mobile First:** Los estilos están pensados para móvil y las pantallas grandes se añaden con `min-width`, así que lo más ligero y esencial se carga primero y el diseño crece de forma progresiva.

## Uso de IA en este proyecto

El código lo escribo yo y me apoyo en inteligencia artificial a la hora de decisiones técnicas o dudas en el desarrollo. Las normas para agentes de IA están en [`AGENTS.md`](./AGENTS.md).

## Licencia

El código está bajo licencia [MIT](./LICENSE).

Los textos, imágenes, diseño y CV son © 2026 Yeray San José Aguado, todos los derechos reservados.
