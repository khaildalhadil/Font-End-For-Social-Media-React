import { BrowserRouter,Navigate, Route, Routes } from "react-router-dom";
import Loayout from "./Loayout";
import About from "./pages/About";
import Contect from "./pages/Contect";
import Home from "./Home/Home";
import Groups from "./pages/Groups";


export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Loayout />} path="/" >
            <Route element={<Navigate to="/" replace />} path="/home" />
            <Route element={<Home />} path="/"/>
            <Route element={<About />} path="about" />
            <Route element={<Groups />} path="group" />
            <Route element={<Contect />} path="contect" />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}
