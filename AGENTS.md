# AGENTS.md — Invitacion Digital XV Anos Maria Jose Meza Solis

Estas reglas son obligatorias para cualquier agente o colaborador que modifique este repositorio.

## Verificacion obligatoria antes de terminar cualquier cambio

Antes de dar por concluida cualquier tarea, ejecuta y confirma que pasan sin errores:

```bash
npx tsc --noEmit
npm run build
```

## Arquitectura y Stack

- **Framework:** Next.js App Router exclusivamente bajo `src/app/`, TypeScript en modo estricto (`strict: true`) y Tailwind CSS. Prohibido usar Pages Router (`pages/`).
- **Dependencias:** Mantener el proyecto ligero utilizando unicamente las dependencias instaladas (`gsap`, `@gsap/react`, `lenis`, `lucide-react`) salvo autorizacion explicita.
- **Reutilizacion:** Revisa siempre el contenido existente de `src/` antes de crear archivos nuevos para reutilizar componentes, hooks y utilidades sin duplicar logica.

## Tipografia y Paleta 60-30-10

- **Tipografia:** Cargar exclusivamente `Cormorant Garamond` (pesos `400`, `500`, `600`, estilos normal e `italic`) y `Jost` (pesos `400`, `500`) mediante `next/font/google` en `src/app/layout.tsx`.
- **Paleta cromatica 60-30-10:**
  - Base (60%): Marfil Pergamino `#F8F4EC`
  - Superficies y tipografia (30%): Champan Suave `#ECE3D3`, Ebano Calido `#231D18`, Piedra Calida `#5C5044`
  - Acento (10%): Oro Antiguo Brunido `#7F5D22` y Oro Champan `#C6A464`

## Rendimiento 0 ms LCP

- Prohibido cualquier preloader bloqueante o pantalla de carga inicial.
- Renderiza HTML util y `hero-poster.webp` (`priority`, `fetchPriority="high"`) de inmediato en la carga inicial.

## Niveles Adaptativos (Estilo Locomotive)

Toda animacion y reproduccion multimedia debe respetar el nivel detectado por `src/hooks/useQualityTier.ts`:

- **High:** loops `.mp4` silenciosos hacia adelante + Parallax 2.5D + Lenis y GSAP ScrollTrigger sincronizados (`scrub: 0.8`).
- **Medium:** loops `.mp4` silenciosos hacia adelante + Parallax 2.5D + Lenis y GSAP ScrollTrigger sincronizados (`scrub: 0.8`) en celulares y equipos estandar (`hardwareConcurrency <= 4`, `deviceMemory <= 4` o red `3g`).
- **Fallback elegante:** reservado exclusivamente para `prefers-reduced-motion: reduce` o `navigator.connection?.saveData === true`. En este nivel se omiten los `.mp4` y animaciones pesadas para mostrar `hero-poster.webp`, `closing-poster.webp`, las 3 Polaroids visibles sin bloqueo de scroll y todos los CTAs 100% operativos.

## Reglas de Scroll y Animaciones

- Integrar `ScrollTrigger` y `Lenis` en un unico `gsap.ticker` dentro de `src/components/SmoothScrollProvider.tsx` (desactivado completamente en nivel `fallback`).
- Cada escena debe ocupar `100dvh`.
- Usar siempre `useGSAP` o `gsap.context()` con limpieza correcta en el desmontaje.
- Prohibido usar `GSAP Observer`.
- Prohibido reproducir videos en reversa o hacer scrub de video.

## Prohibiciones Estrictas

- Prohibido usar emojis en UI, codigo fuente, comentarios o metadatos.
- Prohibido usar `dangerouslySetInnerHTML`.
- Prohibido inventar textos, secciones o enlaces fuera de `handoff-xv-maria-jose.md`.
- Prohibido agregar secciones de RSVP (confirmacion de asistencia), codigo de vestimenta o botones de WhatsApp para invitados del evento.
- Prohibido modificar, recomprimir o renombrar los archivos multimedia en `public/mobile/` y `public/brand/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
