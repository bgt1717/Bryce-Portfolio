import Home from './components/Home';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navbar from './components/Navbar';
import CareerExperience from "./components/CareerExperience";


function App() {

  return (
      <div>

        <Navbar />
        <Home/>
        <CareerExperience/>
        <Projects/>
        <Contact />
      </div>
  )
}

export default App
