import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup  from './pages/Signup'
import Signin  from './pages/Signin'
import Dashborad  from './pages/Dashborad'
import Send  from './pages/Send'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Signup></Signup>} ></Route>
          <Route path="/signin" element={<Signin></Signin>} ></Route>
          <Route path="/dashboard" element={<Dashborad></Dashborad>} ></Route>
          <Route path="/send" element={<Send></Send>} ></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
