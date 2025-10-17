import React from 'react';

// --- IMÁGENES PARA LA SECCIÓN ---
// Asegúrate de tener estas imágenes en tu carpeta de assets
import appBackgroundImage from '../assets/Nirlab-DEMO.png';
import appStoreBadge from '../assets/app-store-badge.svg';
import playStoreBadge from '../assets/google-play-badge.svg';

function AppDownload() {
    return (
        <section
            className="relative bg-cover bg-center py-20 text-white"
            style={{ backgroundImage: `url(${appBackgroundImage})` }}
        >
            {/* Capa oscura para legibilidad */}
            <div className="absolute inset-0 bg-black/60"></div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-md">
                    Análisis en Tiempo Real en tu Móvil
                </h2>
                <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
                    Conecta tu Nirlight y gestiona tus datos desde cualquier lugar con nuestra aplicación móvil. Disponible para iOS y Android.
                </p>
                <div className="flex justify-center items-center gap-4">
                    <a href="https://apps.apple.com/es/app/nirlab/id1593193933" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                        <img src={appStoreBadge} alt="Descargar en la App Store" className="h-12 md:h-14" />
                    </a>
                    <a href="https://play.google.com/store/apps/details?id=ch.apptitude.NIRLab&hl=es_AR&pli=1" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                        <img src={playStoreBadge} alt="Disponible en Google Play" className="h-12 md:h-14" />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default AppDownload;
