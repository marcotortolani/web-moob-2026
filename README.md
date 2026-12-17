This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Pantalla de carga

Globo de puntos que rota mientras se encienden los países donde operamos y se trazan arcos entre ellos (~3 s). Código en `src/components/loading-screen/`.

- **Cuándo se ve:** solo en la primera carga de cada pestaña, en cualquier ruta de `[locale]` (no en `/co-tyc` ni `/wrapped2026`). No se repite en navegaciones internas ni al recargar la misma pestaña. Con `prefers-reduced-motion` no se muestra.
- **Cómo verla de nuevo:** abrir una pestaña nueva, o borrar la clave `moob-loader-played` de `sessionStorage` y recargar.
- **Cómo saltarla:** clic, tap o `Esc` (funciona antes de que hidrate React). Pase lo que pase, a los 5 s se quita sola; sin JavaScript, a los ~4 s por CSS.
- **Frames fijos (solo en desarrollo):** `?loader-at=<ms>` fuerza la pantalla y congela la animación en ese instante, por ejemplo `/es?loader-at=1300`.
- **Animaciones de entrada:** las del hero de la home y el globo 3D esperan a que la pantalla de carga se vaya (`useLoaderDone()` de `use-loader-state.ts`).
- **Países:** salen de `OPERATION_LOCATIONS` (`src/lib/countries.ts`), la misma lista que usa el globo 3D. El orden y los tiempos están en `loader-scripts.ts`.

## Rutas fuera de `[locale]`

- `/wrapped2026` — Marketing Wrapped 2026, página interna del equipo (sin i18n, no indexada) en `src/app/wrapped2026/`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
