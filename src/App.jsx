import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProjectsProvider } from './context/ProjectsContext'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import AdminProjects from './pages/AdminProjects'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ProjectsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProjectsProvider>
  )
}
