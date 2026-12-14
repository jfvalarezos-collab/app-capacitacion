import { Link } from 'react-router'

export default function CourseCard({ course }) {
  return (
    <Link to={`/cursos/${course.id}`} className="card">
      <span className="tag">{course.category}</span>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <span className="meta">
        {course.modules.length} módulos · {course.durationHours} h
      </span>
    </Link>
  )
}
