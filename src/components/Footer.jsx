function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <p>© {year} Alex Domínguez Juárez</p>
        </footer>
    );
}

export default Footer;