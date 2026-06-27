import { BrowserRouter, Route, Routes } from "react-router"
import Layout from "./components/Layout"
import Home from "./components/Home"
import TextEditor from './components/rich-text-editor/TextEditor'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/text-editor' element={<TextEditor />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App