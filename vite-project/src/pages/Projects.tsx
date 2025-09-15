import React from 'react';
import styles from './Projects.module.css';
import investorImage from '../assets/ac-16.jpg';
import saverImage from '../assets/beneficios-de-comprar-un-lote-o-terreno.jpg';

const Projects = () => {
  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.text}>Inversionista</h2>
        <img src={investorImage} alt="Inversionista" className={styles.image} />
      </div>
      <div className={styles.card}>
        <h2 className={styles.text}>Ahorrista</h2>
        <img src={saverImage} alt="Ahorrista" className={styles.image} />
      </div>
    </main>
  );
};

export default Projects;