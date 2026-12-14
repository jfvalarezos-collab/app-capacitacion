import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import CourseList from './pages/CourseList.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import ModuleView from './pages/ModuleView.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<CourseList />} />
        <Route path="cursos/:courseId" element={<CourseDetail />} />
        <Route path="cursos/:courseId/modulos/:moduleId" element={<ModuleView />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
