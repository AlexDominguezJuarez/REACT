import projects from "../data/projects";

function Projects() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="section-title">Proyectos</h2>

                <p className="section-subtitle">
                    Algunos de los proyectos en los que he trabajado recientemente.
                </p>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="card">
                            <h3>{project.name}</h3>
                            <p>{project.description}</p>
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-small"
                            >
                                Ver en GitHub
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;