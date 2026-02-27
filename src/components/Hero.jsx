function Hero() {
    return (
        <section className="hero">
            <div className="container hero-content">
                <h1 className="hero-title">
                    Alex Domínguez Juárez
                </h1>

                <h2 className="hero-role">
                    Full Stack Developer
                </h2>

                <p className="hero-description">
                    Desarrollo aplicaciones web escalables utilizando
                    React, Spring Boot, AWS y PostgreSQL.
                </p>

                <div className="hero-stack">
                    <span>React</span>
                    <span>Spring Boot</span>
                    <span>AWS</span>
                    <span>PostgreSQL</span>
                </div>

                <a
                    href="https://github.com/AlexDominguezJuarez/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-button"
                >
                    Ver GitHub
                </a>
            </div>
        </section>
    );
}

export default Hero;