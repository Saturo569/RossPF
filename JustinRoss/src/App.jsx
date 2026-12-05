import Sidebar from "./components/Sidebar"
import Home from "./components/Home"
import About from "./components/About"
import Click from "./components/Click"
import Mask from "./components/Mask"
import Skills from "./components/Skills"
import Contact from "./components/Contacts"
export default function App(){
  return(
    <>
        <Click></Click>
        <Sidebar></Sidebar>
       <Home></Home>
       <About></About>
       <Mask></Mask>
       <Skills></Skills>
       <Contact></Contact>

    </>
  )
}