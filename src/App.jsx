import Home from './components/Home';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import CareerExperience from "./components/CareerExperience";
import Education from './components/Education';
import Skills from './components/Skills';


function App() {

  return (
      <div>

        <Navbar />
        <Home/>
        <CareerExperience/>
        <Education/>
        <Skills/>
        <Projects/>
        <Contact />
      </div>
  )
}

export default App
