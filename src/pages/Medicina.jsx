import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert, Factory, Hospital, Users } from 'lucide-react';
import MobileAppSection from '@/components/MobileAppSection';

// --- COMPONENTE PRINCIPAL DE LA PÁGINA ---
const Medicina = () => {
    // Datos para la sección de beneficiarios
    const beneficiaries = [
        { icon: <Factory size={48} />, title: "Compañías Farmacéuticas", description: "Aseguren la integridad de su cadena de suministro y protejan la reputación de su marca." },
        { icon: <ShieldAlert size={48} />, title: "Autoridades Reguladoras", description: "Empoderen a sus inspectores con herramientas de campo para una vigilancia efectiva del mercado." },
        { icon: <Hospital size={48} />, title: "Proveedores de Salud", description: "Verifiquen rápidamente la autenticidad de los medicamentos antes de administrarlos a los pacientes." },
        { icon: <Users size={48} />, title: "ONGs y Agencias de Ayuda", description: "Garanticen que las donaciones y suministros médicos que distribuyen son seguros y eficaces." }
    ];

    return (
        <div className="bg-slate-900 text-white">
            {/* --- SECCIÓN 1: HERO CON VIDEO DE FONDO --- */}
            <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
                {/* Video de fondo */}
                <video
                    autoPlay
                    muted
                    playsInline
                    className="absolute top-0 left-0 w-full h-full object-cover z-0"
                >
                    {/* El video debe estar en la carpeta `public/videos/` */}
                    <source src="/videos/nirlab-medicine-header-motion.mp4" type="video/mp4" />
                    Tu navegador no soporta el tag de video.
                </video>
                
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                
                <div className="relative z-20 max-w-4xl text-center p-6 mx-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold">
                        Detección de Medicamentos Falsificados
                    </h1>
                    <p className="mt-4 text-lg md:text-xl">
                        Proteja la salud pública identificando productos médicos de calidad inferior y falsificados en menos de 5 segundos.
                    </p>
                </div>
            </section>

            {/* --- SECCIÓN 2: BENEFICIARIOS --- */}
            <section className="py-20 bg-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold">Una Herramienta Esencial para Proteger Vidas</h2>
                        <p className="mt-4 text-lg text-slate-400 max-w-3xl mx-auto">Nuestra tecnología sirve a las necesidades críticas de múltiples actores en la industria de la salud.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {beneficiaries.map((beneficiary, index) => (
                            <div key={index} className="text-center p-6 border border-slate-700 rounded-lg hover:bg-slate-700 hover:scale-105 transition-all duration-300">
                                <div className="flex justify-center text-cyan-400 mb-4">{beneficiary.icon}</div>
                                <h3 className="text-2xl font-bold mb-2">{beneficiary.title}</h3>
                                <p className="text-slate-400">{beneficiary.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <MobileAppSection />
            
            {/* --- SECCIÓN 3: BOTÓN DE LLAMADA A LA ACCIÓN --- */}
            <section className="py-16 bg-slate-900 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Asegure la Calidad y Autenticidad de sus Productos</h2>
                    <Button asChild size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-lg font-bold text-slate-900 mt-4">
                        <Link to="/contacto">Contacte a un Especialista</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Medicina;

