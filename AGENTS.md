# AGENTS.md - Hispanolang

## Comandos clave

```bash
npm run dev      # Desarrollo con Turbopack (Next.js 15)
npm run build   # Build producción
npm run start   # Servidor producción
npm run lint    # ESLint (next/core-web-vitals + next/typescript)
```

## Estructura importante

- `lib/content/` - Lecciones: cada carpeta tiene `lesson.ts` (metadata) + `docs.mdx` (contenido)
- `components/lessons/` - Componentes de lección (LessonPage, LessonsSidebar, CodeEditor)
- `components/playground/` - Editor de código vivo
- Path alias: `@/*` → `./`

## Convenciones

- Tailwind CSS 4 (sin postcss.config tradicional)
- MDX con `next-mdx-remote` para lecciones
- Componentes UI en `components/ui/`
- SEO headers en `next.config.ts` (no en middleware)

## Notas técnicas

- No hay tests configurados
- No hay script de typecheck separado (TypeScript solo en ESLint)
- El ejecutable `hispano-lang` viene de npm, no es código local
- Las lecciones usan gray-matter para parseo de frontmatter

## Antes de commit

Ejecutar `npm run lint` y `npm run build` para verificar.