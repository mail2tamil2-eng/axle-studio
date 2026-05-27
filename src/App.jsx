import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { SurveyManagement } from './pages/SurveyManagement'
import { SurveyDetail } from './pages/SurveyDetail'
import { CreateSurvey } from './pages/CreateSurvey'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/surveys" replace />} />
        <Route path="/admin" element={<AppLayout />}>
          <Route index element={<Navigate to="surveys" replace />} />
          <Route path="surveys" element={<SurveyManagement />} />
          <Route path="surveys/create" element={<CreateSurvey />} />
          <Route path="surveys/:id" element={<SurveyDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
