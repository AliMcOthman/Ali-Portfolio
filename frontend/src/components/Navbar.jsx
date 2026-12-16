import { useState } from 'react';
import './Navbar.css';
import {Link} from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'Skills', href: '#skills' },
        { label: 'Experience', href: '#experience' },
        { label: 'Education', href: '#education' },
        { label: 'Projects', href: '#projects' },
    ];

    return (
        <header className="navbar">
            <nav className="navbar-container">
                <a href="#home" className="navbar-logo">
                    Ali<span>.</span>
                </a>


                <div className="navbar-links">
                    {navLinks.map((link) => (
                        <a key={link.label} href={link.href}>
                            {link.label}
                        </a>
                    ))}
                </div>

                <div  className="navbar-actions">
                    <a href="#contact" className="navbar-cta">
                        Let's Talk
                    </a>
                    <Link
                        to="/admin/login"
                        className="nav-admin-link"
                        title="Admin"
                        aria-label="Admin"
                    >
                        ⚙
                    </Link>

                </div>

                <button
                    type="button"
                    className="navbar-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 7h16M4 12h16M4 17h16" />
                        </svg>
                    )}
                </button>


            </nav>

            {menuOpen && (
                <div className="navbar-mobile">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        className="navbar-mobile-cta"
                        onClick={() => setMenuOpen(false)}
                    >
                        Let's Talk
                    </a>
                </div>
            )}
        </header>
    );
}

export default Navbar;
