import { Link, useParams } from 'react-router'
import { getCourse } from '../data/courses.js'
import NotFound from './NotFound.jsx'

function ContentBlock({ block }) {
  switch (block.type) {
    case 'text':
      return <p>{block.body}</p>
    case 'video':
      return (
        <div className="video">
          <iframe src={block.url} title={block.title ?? 'Video'} allowFullScreen />
        </div>
      )
    case 'pdf':
      return (
        <a href={block.url} target="_blank" rel="noreferrer">
          📄 {block.title ?? 'Ver documento PDF'}
        </a>
      )
    default:
      return null
  }
}

export default function ModuleView() {
  const { courseId, moduleId } = useParams()
  const course = getCourse(courseId)
  const index = course?.modules.findIndex((m) => m.id === moduleId) ?? -1
  if (index === -1) return <NotFound />

  const module = course.modules[index]
  const prev = course.modules[index - 1]
  const next = course.modules[index + 1]

  return (
    <article>
      <Link to={`/cursos/${course.id}`} className="back">← {course.title}</Link>
      <h1>{module.title}</h1>
      {module.content.map((block, i) => (
        <ContentBlock key={i} block={block} />
      ))}
      <nav className="pager">
        {prev ? <Link to={`/cursos/${course.id}/modulos/${prev.id}`}>← {prev.title}</Link> : <span />}
        {next && <Link to={`/cursos/${course.id}/modulos/${next.id}`}>{next.title} →</Link>}
      </nav>
    </article>
  )
}
