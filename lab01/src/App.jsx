import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Routes, Route } from 'react-router'
import RootLayout from './layouts/RootLayout'
import Home from './pages/Home'
import Lab01 from './pages/lab01'
import Lab02 from './pages/Lab02'
import Lab03 from './pages/Lab03'
import Lab04Add from './pages/Lab04Add'
import Lab04Edit from './pages/Lab04Edit'
import Lab5Page from './pages/Lab5Page'
import Lab5UserDetails from './pages/Lab5UserDetails'
import Lab5PostComments from './pages/Lab5PostComments'
import NotFound from './pages/NotFound'
import AppProvider from './data/AppProvider'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="lab01" element={<Lab01 />} />
          <Route path="lab02" element={<Lab02 />} />
          <Route path="lab02/:id" element={<Lab02 />} />
          <Route path="lab03" element={<Lab03 />} />
          <Route path="lab5" element={<Lab5Page />} />
          <Route path="lab5/users/:id" element={<Lab5UserDetails />} />
          <Route path="lab5/posts/:id/comments" element={<Lab5PostComments />} />
          <Route path="lab4/add" element={<Lab04Add />} />
          <Route path="lab4/edit/:id" element={<Lab04Edit />} />
          <Route path="/*" element={<NotFound />} />
        </Route>
      </Routes>
    </AppProvider>
  )
}

export default App
