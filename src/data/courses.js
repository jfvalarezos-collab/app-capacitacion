// Datos de ejemplo. Más adelante pueden venir de una API o base de datos.
// Tipos de contenido de un módulo: "text", "video" (URL embebible) y "pdf" (URL).

export const courses = [
  {
    id: 'induccion-sst',
    title: 'Inducción en Seguridad y Salud en el Trabajo',
    category: 'SST',
    description: 'Conceptos básicos de prevención de riesgos para nuevos trabajadores.',
    durationHours: 2,
    modules: [
      {
        id: 'conceptos-basicos',
        title: 'Conceptos básicos',
        content: [
          {
            type: 'text',
            body: 'Peligro es toda fuente o situación con potencial de causar daño. Riesgo es la combinación de la probabilidad de que ocurra un evento peligroso y la severidad del daño que puede causar.',
          },
        ],
      },
      {
        id: 'derechos-obligaciones',
        title: 'Derechos y obligaciones',
        content: [
          {
            type: 'text',
            body: 'Los trabajadores tienen derecho a desarrollar sus labores en un ambiente adecuado y la obligación de cumplir las normas de seguridad y usar el equipo de protección personal.',
          },
        ],
      },
    ],
  },
  {
    id: 'uso-extintores',
    title: 'Uso y manejo de extintores',
    category: 'Emergencias',
    description: 'Clases de fuego, tipos de extintores y técnica de uso.',
    durationHours: 1,
    modules: [
      {
        id: 'clases-de-fuego',
        title: 'Clases de fuego',
        content: [
          {
            type: 'text',
            body: 'Clase A: sólidos combustibles. Clase B: líquidos inflamables. Clase C: equipos eléctricos energizados. Clase D: metales combustibles. Clase K: aceites y grasas de cocina.',
          },
        ],
      },
    ],
  },
]

export function getCourse(courseId) {
  return courses.find((c) => c.id === courseId)
}

export function getModule(courseId, moduleId) {
  return getCourse(courseId)?.modules.find((m) => m.id === moduleId)
}
