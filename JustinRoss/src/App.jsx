import Sidebar from "./components/Sidebar"
import Home from "./components/Home"
import About from "./components/About"
import Click from "./components/Click"
import Skills from "./components/Skills"
import Contact from "./components/Contacts"
export default function App(){
  return(
    <>
        <Click></Click>
        <Sidebar></Sidebar>
       <Home></Home>
       <About></About>
       <Skills></Skills>
       <Contact></Contact>

    </>
  )
}