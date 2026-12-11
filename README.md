# The Blvck Stone, sitio web

Sitio bilingüe (ES/EN) de The Blvck Stone con mini-CMS propio en `/admin`. Next.js + Tailwind + Postgres (Neon) + Vercel Blob.

La documentación del proyecto está en [docs/BRIEF_DESARROLLO_WEB.md](docs/BRIEF_DESARROLLO_WEB.md): brief, sistema de diseño, avance y pendientes. El diseño vigente del sitio público (v4, "Sala de control") está en [docs/DISENO_V4.md](docs/DISENO_V4.md). Los reportes de proveedores (`docs/empresas/`, `docs/interno/`, `docs/README.md`) son solo locales y no se versionan, porque el repo es público.

## Desarrollo

```bash
npm install
npm run dev
```

Variables de entorno: ver `.env.example`.

## Contenido

```bash
# Catálogo real de servicios (5 líneas de negocio)
node --env-file=.env.local scripts/seed-services.mjs

# Blog y testimonios de demostración (inventados, reemplazar antes del lanzamiento)
node --env-file=.env.local scripts/seed-demo.mjs
```

## Dominio

`the-blvckstone.com` está registrado en Neubox y su DNS vive en el cPanel del hosting de Neubox (Zone Editor), no en Vercel. Para la web: `@` A `216.198.79.1` y `64.29.17.1`, `www` CNAME `9f35fb67374e0ab3.vercel-dns-017.com` (redirige a la raíz). El correo sigue en Neubox: MX `mail.the-blvckstone.com`, y `mail` A `65.99.225.24`. No apuntar `mail` ni el MX al dominio raíz, porque la raíz ya no es el servidor de correo.

Redirección temporal (2026-12-11): en el hosting viejo de Neubox, la carpeta `/the-blvckstone.com` tiene un `.htaccess` con un 302 hacia `https://the-blvck-stone.vercel.app/` (creado con la herramienta Redirects del cPanel). Solo lo alcanza quien todavía tenga en caché la IP anterior (`65.99.225.24`); cuando todos los DNS se actualicen ya no se usa. Se puede borrar desde cPanel, Redirects, después del 2026-12-12. El sitio viejo (constructor de Neubox) sigue en esa carpeta, sin uso.
