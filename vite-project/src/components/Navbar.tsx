import React from 'react';
import styles from './Navbar.module.css';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header>
      <nav className={styles.navContainer}>
        <div className={styles.logoContainer}>
          <h1 className={styles.logoText}>Loteplan</h1>
        </div>
        <ul className={styles.navLinks}>
          <li><a href="#">Nosotros</a></li>
          <li><a href="#">Como funciona</a></li>
          <li><Link to="/proyectos">Proyectos</Link></li>
          <li><a href="#">Preguntas</a></li>
        </ul>
        <div className={styles.ctaContainer}>
          <button className={styles.ctaButton}>Iniciar Sesión/Registrarse</button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;