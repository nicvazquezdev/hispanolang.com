# Hispanolang

Plataforma educativa para aprender a programar en español.

## Descripción

Hispanolang es una plataforma web interactiva diseñada para enseñar programación utilizando el lenguaje de programación HispanoLang. El proyecto ofrece lecciones estructuradas, un entorno de código en vivo y una experiencia de aprendizaje inmersiva completamente en español.

## Características

- **Lecciones interactivas**: Contenido educativo organizado por temas con ejercicios prácticos
- **Playground en vivo**: Entorno de ejecución de código integrado en el navegador
- **Editor de código**: Editor SyntaxHighlighting con autocompletado y validación
- **Progreso del estudiante**: Seguimiento del avance en las lecciones
- **Contenido MDX**: Lecciones escritas en Markdown con componentes interactivos

## Tecnologías

- **Framework**: Next.js 15 (App Router, Turbopack)
- **UI**: React 19, Tailwind CSS 4
- **Contenido**: MDX, gray-matter, next-mdx-remote
- **Lenguaje**: TypeScript
- **Ejecución**: hispano-lang (npm)

## Requisitos

- Node.js 18+
- npm 9+

## Instalación

```bash
npm install
```

## Desarrollo

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Producción

Build de producción:

```bash
npm run build
```

Iniciar en producción:

```bash
npm start
```

## Validación

Ejecutar linter:

```bash
npm run lint
```

## Estructura del proyecto

```
├── app/                    # Páginas Next.js (App Router)
├── components/            # Componentes React
│   ├── ui/                # Componentes de interfaz
│   ├── lessons/           # Componentes de lecciones
│   ├── playground/        # Componentes del playground
│   ├── mdx/               # Componentes MDX
│   └── code/              # Resaltado de sintaxis
├── lib/
│   ├── content/           # Contenido de lecciones (MDX)
│   ├── lessons/           # Utilidades de lecciones
│   ├── syntax/            # Resaltado de sintaxis
│   └── validation/        # Validación de código
└── public/                # Recursos estáticos
```
