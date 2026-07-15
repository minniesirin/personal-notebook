import { BrowserRouter, Route, Routes } from "react-router"
import Layout from "./components/Layout"
import Home from "./components/Home"
import TextEditor from "./components/rich-text-editor/TextEditor"
import NotebookList from "./components/NotebookList"
import Login from "./components/Login"
import Register from "./components/Register"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/notebook-list' element={<NotebookList />} />
          <Route path='/notebook/:notebookId' element={<TextEditor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App