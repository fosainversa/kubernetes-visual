# Ops Academy

[🇧🇷 Português](README.pt-BR.md) · [🇺🇸 English](README.md) · 🇪🇸 Español

Una plataforma gratuita, visual e interactiva para aprender DevOps. El primer curso es **Kubernetes**, en **español, inglés y portugués de Brasil**; Linux, Git, Docker y Terraform llegarán después, con el mismo motor. Cada concepto es un diagrama isométrico animado que recorres paso a paso, con un terminal `kubectl` simulado y rutas de estudio para los exámenes **CKA**, **CKAD** y **CKS**.

**En línea:** https://fosainversa.github.io/kubernetes-visual/?lang=es

![Lección «Cuando un nodo se cae» servida por el container de preview](docs/img/preview-docker.png)

## Qué incluye

- **27 lecciones y 288 pasos** en 6 módulos: fundamentos, ejecutar apps, operación, administración del clúster, seguridad y seguridad avanzada (CKS). El contenido apunta a **Kubernetes v1.37**, la versión de los exámenes CKA/CKAD a 27 nov 2026 (el temario del CKS también es v1.37) ([`data/meta.js`](data/meta.js)).
- **Diagramas animados:** controllers creando pods, paquetes recorriendo Services, nodos que se caen, probes, rollouts…
- **Terminal simulado** en 10 lecciones: `kubectl get/describe/logs/exec/scale/rollout…`, con salidas derivadas del diagrama de cada paso. Es una simulación determinista, no un clúster real.
- **Simulacros de KCNA y KCSA:** 30 preguntas originales cada uno, ponderadas según el temario oficial, con temporizador, revisión y enlaces a la documentación.
- **Simulador de caída de nodos:** apaga nodos, vuelve atrás en el tiempo, cambia los tiempos ([ADR-004](docs/adr/ADR-004-simulation-engine.md)).
- **Páginas de CKA, CKAD y CKS:** dominios y pesos oficiales ([`cncf/curriculum`](https://github.com/cncf/curriculum) v1.37), relación competencia → lección, checklist y consejos para el examen.

## Desarrollo (Docker)

El desarrollo es Docker-first ([ADR-001](docs/adr/ADR-001-docker-first.md)). Solo necesitas Docker (y `make`).

```bash
make up          # sitio en http://localhost:8082 — sirve la carpeta: edita y recarga
make test        # tests unitarios + paridad PT/EN/ES + end-to-end (Playwright/Chromium)
make shell       # shell dentro del container de desarrollo
make preview     # imagen parecida a producción en http://localhost:8081
make lighthouse  # Lighthouse (móvil + escritorio) en docs/lighthouse/
make pages       # regenera las páginas estáticas por lección y el sitemap
make manifests   # valida el YAML de las lecciones con kubeconform (también en CI)
make down        # lo para todo
```

**Windows sin `make`:**

```powershell
docker compose up site                                    # http://localhost:8082
docker compose --profile dev run --rm dev npm test        # tests
docker compose --profile preview up --build preview       # http://localhost:8081
```

El sitio también se abre directamente desde el disco (`index.html`), sin servidor.

## Estructura del proyecto

| Ruta | Contenido |
|---|---|
| `index.html` | Estructura de la página y orden de los scripts |
| `css/app.css` | Estilos |
| `data/` | `scenes.js` (diagramas por paso), `certs.js` (CKA/CKAD/CKS), `meta.js` (versión de referencia) |
| `i18n/` | `pt.js`, `en.js`, `es.js` (textos; solo se carga el idioma activo), `labels.js` (rótulos de los diagramas) |
| `licao/`, `en/lesson/`, `es/leccion/` | Página estática por lección, generada por `scripts/gen-lesson-pages.mjs` ([ADR-005](docs/adr/ADR-005-lesson-pages.md)) |
| `js/` | `geometry.js`, `content.js`, `renderer.js`, `ui.js` (motor e interfaz) |
| `js/quiz/`, `data/quiz/` | Simulacros de KCNA y KCSA, cargados bajo demanda |
| `js/sim/` | Simuladores, cargados bajo demanda: `engine.js` (reloj), `nodefail.js` (modelo), `ui.js` (pantalla) |
| `js/term/` | Terminal simulado: `lessons.js` (datos), `files.js` (YAML de ejemplo), `engine.js` (intérprete) |
| `tests/` | `unit/`, `e2e/`, `tools/` |

## Convenciones del español

- Español neutro, con tuteo.
- «nodo» en el texto; los identificadores (`node-1`, `node-3`) y los nombres de objetos de Kubernetes (Pod, Service, Deployment…) se mantienen en inglés, igual que «container».
- Los comandos de las cajas «En el examen» son idénticos a los de la versión en inglés (lo comprueba `tests/tools/i18n-parity.mjs`).

## Documentación

- [Arquitectura](docs/ARCHITECTURE.md) · [ADRs](docs/adr/) · [Plan de implementación (PT)](docs/IMPLEMENTATION_PLAN.md) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md)
- [Añadir una lección](docs/guides/NEW_LESSON.md) · [Diagramas y animaciones](docs/guides/ANIMATIONS.md)
- [Contribuir](CONTRIBUTING.md) · [Código de conducta](CODE_OF_CONDUCT.md) · [Seguridad](SECURITY.md)

## Créditos

Ops Academy está construida sobre [Kubernetes Visual](https://github.com/andrentfs/kubernetes-visual), de [André Luiz](https://www.linkedin.com/in/andrentfs): el motor isométrico, las lecciones de Kubernetes y los textos en portugués e inglés son obra suya. La traducción al español y los cambios de Ops Academy son adaptaciones bajo las mismas licencias.

## Licencia

Código bajo [MIT](LICENSE). Contenido educativo (textos, escenas, ejemplos e imágenes) bajo [CC BY 4.0](LICENSE-CONTENT.md).
Kubernetes® es una marca registrada de The Linux Foundation. Este proyecto es independiente y no está afiliado a la CNCF ni a The Linux Foundation.
