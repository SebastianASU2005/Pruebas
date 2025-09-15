import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.content}>
        <p>&copy; {new Date().getFullYear()} Loteplan. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;