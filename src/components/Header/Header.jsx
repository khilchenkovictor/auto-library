import { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { BiUser } from "react-icons/bi";
import { FiSun, FiMenu, FiX } from "react-icons/fi";
import { FaRegMoon, FaBusAlt } from "react-icons/fa";
import { Link, NavLink } from 'react-router';
import './header.scss';

function getSavedTheme() {
    return localStorage.getItem('theme') || 'light';
}

function Header() {

    const [theme, setTheme] = useState(getSavedTheme);
    const [menuOpen, setMenuOpen] = useState(false);
    const controlsRef = useRef(null);

    const user = useSelector((state) => state.auth.user);

    function toggleTheme() {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
    }

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        if (!menuOpen) return;

        function closeOnOutsideClick(event) {
            if (!controlsRef.current?.contains(event.target)) setMenuOpen(false);
        }

        function closeOnEscape(event) {
            if (event.key === 'Escape') setMenuOpen(false);
        }

        document.addEventListener('pointerdown', closeOnOutsideClick);
        document.addEventListener('keydown', closeOnEscape);

        return () => {
            document.removeEventListener('pointerdown', closeOnOutsideClick);
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [menuOpen]);

    return (
        <header className='container header'>
            <div className='content header__content'>
                <div className='header__logo'>
                    <div className='header__bg'>
                        <FaBusAlt 
                            className='header__bg-icon'
                        />
                    </div>
                    <h1 className='header__title'>АвтоТехДовідник</h1>
                </div>

                <div className='header__controls' ref={controlsRef}>
                    <button
                        type='button'
                        className='header__menu-toggle'
                        aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
                        aria-expanded={menuOpen}
                        aria-controls='header-menu'
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? <FiX aria-hidden='true' /> : <FiMenu aria-hidden='true' />}
                    </button>
                    <nav
                        id='header-menu'
                        className={`header__menu${menuOpen ? ' header__menu--open' : ''}`}
                        aria-label='Основна навігація'
                    >
                        <ul className='header__menu-list'>
                            <li className='header__menu-item'>
                                <NavLink
                                    to='/'
                                    end
                                    className={({ isActive }) => `header__menu-link${isActive ? ' active' : ''}`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Головна
                                </NavLink>
                            </li>
                            <li className='header__menu-item'>
                                <NavLink
                                    to='/forum'
                                    className={({ isActive }) => `header__menu-link${isActive ? ' active' : ''}`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    Форум
                                </NavLink>
                            </li>
                        </ul>
                        <div className='header__buttons'>
                            <button
                                type='button'
                                className='header__themes'
                                onClick={toggleTheme}
                                aria-label={theme === 'light' ? 'Увімкнути темну тему' : 'Увімкнути світлу тему'}
                            >
                                {theme === 'light' ? <FaRegMoon aria-hidden='true' /> : <FiSun aria-hidden='true' />}
                            </button>

                            {user ? (
                                <Link to='/profile' className='header__auth' onClick={() => setMenuOpen(false)}>
                                    <BiUser className="header__auth-icon" />
                                    <span className='header__auth-text'>{user.name}</span>
                                </Link>
                            ) : (
                                <Link to='/auth' className='header__auth' onClick={() => setMenuOpen(false)}>
                                    <BiUser className="header__auth-icon" />
                                    <span className='header__auth-text'>Вхід / Реєстрація</span>
                                </Link>
                            )}
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;