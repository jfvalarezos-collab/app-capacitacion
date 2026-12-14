import { Link, useParams } from 'react-router'
import { getCourse } from '../data/courses.js'
import NotFound from './NotFound.jsx'

export default function CourseDetail() {
  const { courseId } = useParams()
  const course = getCourse(courseId)
  if (!course) return <NotFound />

  return (
    <section>
      <Link to="/" className="back">← Todos los cursos</Link>
      <h1>{course.title}</h1>
      <p className="lead">{course.description}</p>
      <h2>Módulos</h2>
      <ol className="module-list">
        {course.modules.map((m) => (
          <li key={m.id}>
            <Link to={`/cursos/${course.id}/modulos/${m.id}`}>{m.title}</Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
