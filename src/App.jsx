import Header from "./components/Header";
import Profile from "./components/Profile";
import Skill from "./components/Skill";
import Footer from "./components/Footer";

function App() {
    return (

        <div>
            <Header />


            <Profile
                name="Juan Pérez"
                age={25}
                profession="Desarrollador Web"
            />

            <h2>Habilidades</h2>
            <ul>
                <Skill text="JavaScript" />
                <Skill text="React" />
                <Skill text="Angular" />
                <Skill text="HTML y CSS" />
            </ul>

            <Footer />
        </div>
    );
}

export default App;


