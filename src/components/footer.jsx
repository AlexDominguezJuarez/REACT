function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer>
            <p>{year}</p>
            <p>Aplicación creada con React</p>
        </footer>
    );
}

export default Footer;