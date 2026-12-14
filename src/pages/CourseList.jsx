import CourseCard from '../components/CourseCard.jsx'
import { courses } from '../data/courses.js'

export default function CourseList() {
  return (
    <section>
      <h1>Cursos disponibles</h1>
      <div className="grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  )
}
