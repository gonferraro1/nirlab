import React from 'react';
import { Link } from 'react-router-dom'; // 1. Importamos el componente Link
import logoImage from '../assets/nirlab-logo.png';

function LogoNIR() {
  return (
    <Link to="/" className="logo-home-button">
      <img src={logoImage} alt="Logo Nirlab - Volver al Inicio" className="logo-home-img" />
    </Link>
  );
}

export default LogoNIR;
