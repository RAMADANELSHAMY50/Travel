function Footer() {
    return (
        <footer style={{ backgroundColor: 'var(--text-main)', color: 'white', padding: '2rem 0', marginTop: 'auto' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <p>&copy; {new Date().getFullYear()} Travel Tour. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;
