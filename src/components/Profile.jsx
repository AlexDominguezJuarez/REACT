function Profile() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="section-title">Sobre mí</h2>

                <p className="section-subtitle">
                    Soy un desarrollador Full Stack apasionado por crear aplicaciones web modernas y escalables.
                </p>

                <div className="about-content">
                    <p><strong>Nombre:</strong> Alex Domínguez Juárez</p>
                    <p><strong>Edad:</strong> 21 años</p>
                    <p><strong>Ubicación:</strong> Almazora, España</p>
                    <p><strong>Estudios:</strong> Estudiante de 2º DAW en el IES Álvaro Falomir</p>
                    <p>
                        Me especializo en desarrollo web utilizando tecnologías modernas como React en el frontend,
                        Spring Boot en el backend, desplegando proyectos en AWS y gestionando bases de datos con SQL.
                    </p>
                    <p>
                        Me encanta aprender nuevas tecnologías, mejorar mis habilidades y trabajar en proyectos desafiantes
                        que tengan un impacto real.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Profile;