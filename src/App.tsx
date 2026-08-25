import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { InterviewPage } from './components/Interview/InterviewPage'
import { QuizPage } from './components/Quiz/QuizPage'
import { TaskListPage } from './components/TaskList/TaskListPage'
import { WorkspacePage } from './components/Workspace/WorkspacePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskListPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/interview" element={<InterviewPage />} />
        <Route path="/task/:id" element={<WorkspacePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
