import Hero from "./section/Hero";
import Navbar from "./section/Navbar";
import About from "./section/About";
import Projects from "./section/Projects";
import Experiences from "./section/Experiences";
import Credentials from "./section/Credentials";
import Contact from "./section/Contact";
import Footer from "./section/Footer";
import MusicPlayer from "./components/MusicPlayer";

const App = () => {
  return (
    <div className="w-full overflow-x-clip">
      <Navbar />
      <Hero />
      <div className="container mx-auto max-w-7xl">
        <About />
        <Projects />
        <Experiences />
        <Credentials />
        <Contact />
        <Footer />
      </div>
      <MusicPlayer />
    </div>
  );
};

export default App;
