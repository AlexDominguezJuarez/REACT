import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Profile from "./components/Profile";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles/global.css"

function App() {
    return (
        <>
            <Navbar />
            <Hero />
            <Profile />
            <Skills />
            <Projects />
            <Contact />
            <Footer />
        </>
    );
}

export default App;