# App Capacitación

Aplicación web para la gestión de capacitaciones: cursos organizados en módulos con contenido de texto, video y PDF.

## Estado

Proyecto en etapa inicial. Primera versión: listado de cursos y navegación por módulos, con datos de ejemplo.

## Tecnología

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [React Router](https://reactrouter.com/) 8

## Estructura

```
app-capacitacion/
├── index.html              Página base donde se monta la app
├── vite.config.js          Configuración de Vite
├── package.json
└── src/
    ├── main.jsx            Punto de entrada (monta React y el router)
    ├── App.jsx             Definición de rutas
    ├── index.css           Estilos globales
    ├── components/
    │   ├── Layout.jsx      Encabezado y contenedor común
    │   └── CourseCard.jsx  Tarjeta de curso en el listado
    ├── pages/
    │   ├── CourseList.jsx    /                              Listado de cursos
    │   ├── CourseDetail.jsx  /cursos/:courseId              Detalle y módulos
    │   ├── ModuleView.jsx    /cursos/:courseId/modulos/:id  Contenido del módulo
    │   └── NotFound.jsx      Página 404
    └── data/
        └── courses.js      Cursos de ejemplo y funciones de consulta
```

## Instalación

Requiere [Node.js](https://nodejs.org/) 20 o superior.

```bash
npm install
```

## Uso

```bash
npm run dev       # Servidor de desarrollo en http://localhost:5173
npm run build     # Compila la versión de producción en dist/
npm run preview   # Sirve localmente la versión compilada
```

## Agregar un curso

Edita `src/data/courses.js` y agrega un objeto al arreglo `courses`. Cada módulo tiene un arreglo `content` con bloques de estos tipos:

| Tipo    | Campos            | Ejemplo                                           |
|---------|-------------------|---------------------------------------------------|
| `text`  | `body`            | `{ type: 'text', body: 'Contenido...' }`          |
| `video` | `url`, `title`    | `{ type: 'video', url: 'https://www.youtube.com/embed/ID' }` |
| `pdf`   | `url`, `title`    | `{ type: 'pdf', url: '/docs/manual.pdf', title: 'Manual' }` |

Los archivos PDF locales se colocan en la carpeta `public/`.
