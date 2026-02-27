import skills from "../data/skills";

function Skills() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="section-title">Stack Tecnológico</h2>

                <p className="section-subtitle">
                    Tecnologías y herramientas con las que trabajo.
                </p>

                <div className="skills-container">
                    {skills.map((skill, index) => (
                        <span key={index} className="skill-badge">
              {skill}
            </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;