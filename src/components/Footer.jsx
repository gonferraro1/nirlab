import React from 'react';
import { Linkedin, Twitter, Mail } from 'lucide-react'; // Importamos íconos

function Footer() {
  return (
    <footer className="bg-slate-100 border-t mt-auto">
      <div className="container mx-auto py-6 px-4 flex flex-col md:flex-row items-center justify-between">
        {/* Sección de Copyright (Izquierda) */}
        <div className="text-center md:text-left mb-4 md:mb-0">
          <p className="text-sm text-slate-600">
            © 2025 NIRLAB ARGENTINA. Todos los derechos reservados.
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Córdoba, Argentina
          </p>
        </div>

        {/* Enlaces a Redes Sociales (Derecha) */}
        <div className="flex items-center space-x-6">

          <a href="https://ar.linkedin.com/in/alejandro-ferraro-60401b27?trk=people-guest_people_search-card" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de NIRLAB" className="text-slate-500 hover:text-cyan-700 transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="contacto/" aria-label="Enviar correo a NIRLAB" className="text-slate-500 hover:text-cyan-700 transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

