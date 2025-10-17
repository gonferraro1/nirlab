import React from 'react';
import { Smartphone, Cloud, Share2 } from 'lucide-react';

// --- IMÁGENES ---
import appImage from '../assets/muestras-removebg-preview.png'; 

const MobileAppSection = () => {
  const appFeatures = [
    {
      icon: <Smartphone className="h-8 w-8 text-cyan-500" />,
      title: "Interfaz Intuitiva",
      description: "Diseñada para ser simple y rápida, permitiendo que cualquier operario obtenga resultados en segundos."
    },
    {
      icon: <Cloud className="h-8 w-8 text-cyan-500" />,
      title: "Sincronización en la Nube",
      description: "Todos los datos se sincronizan de forma segura en la nube para un análisis posterior y gestión de flota."
    },
    {
      icon: <Share2 className="h-8 w-8 text-cyan-500" />,
      title: "Reportes Fáciles de Compartir",
      description: "Genere y comparta reportes detallados en formato PDF directamente desde la aplicación."
    }
  ];

  return (
    <section className="bg-slate-900 py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Columna de la Imagen */}
          <div className="flex justify-center">
            <img 
              src={appImage} 
              alt="Aplicación móvil de NIRLAB" 
              className="w-full h-auto" // Se ajusta al ancho completo del contenedor
            />
          </div>
          {/* Columna del Texto y Características */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">La App Móvil NIRLAB</h2>
            <p className="text-slate-400 text-lg mb-8">
              El complemento perfecto para su espectrómetro. Conecte su dispositivo, gestione sus escaneos y analice los resultados en tiempo real, todo desde la palma de su mano.
            </p>
            <div className="space-y-6">
              {appFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 bg-slate-800 p-3 rounded-full">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-slate-400 mt-1">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppSection;

