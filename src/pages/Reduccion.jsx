import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { TestTube2, HeartPulse, Info, Users } from 'lucide-react';

// --- IMAGEN DE FONDO ---
import drugCheckingBackground from '../assets/nirlab-nirlight-bg-1.png';
import MobileAppSection from '@/components/MobileAppSection';

// --- COMPONENTE PRINCIPAL DE LA PÁGINA ---
const Reduccion = () => { // ✅ Nombre del componente corregido
    // Datos para la sección de características
    const features = [
        { icon: <TestTube2 size={48} />, title: "Análisis Integral", description: "Identifique más de 300 sustancias psicoactivas y adulterantes comunes en segundos." },
        { icon: <HeartPulse size={48} />, title: "Reducción de Daños", description: "Proporcione información vital a los usuarios para que puedan tomar decisiones más seguras e informadas." },
        { icon: <Info size={48} />, title: "Educación y Prevención", description: "Utilice datos en tiempo real para educar a la comunidad sobre los riesgos asociados al consumo." },
        { icon: <Users size={48} />, title: "Apoyo a Organizaciones", description: "Una herramienta esencial para ONGs, programas de salud pública y festivales." }
    ];

    return (
        <div className="bg-slate-900 text-white">
            {/* --- SECCIÓN 1: HERO CON IMAGEN DE FONDO --- */}
            <section
                className="h-screen flex items-center justify-center bg-cover bg-center"
                style={{ backgroundImage: `url(${drugCheckingBackground})` }}
            >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 max-w-4xl text-center p-6 mx-4 bg-black/50 rounded-lg shadow-2xl">
                    <h1 className="text-4xl md:text-5xl font-extrabold">
                        Control de Sustancias para Reducción de Daños
                    </h1>
                    <p className="mt-4 text-lg md:text-xl">
                        Revolucionamos el 'drug checking' con análisis rápidos y precisos para promover la seguridad y la salud pública.
                    </p>
                </div>
            </section>

            {/* --- SECCIÓN 2: CARACTERÍSTICAS --- */}
            <section className="py-20 bg-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold">Empoderando a través de la Información</h2>
                        <p className="mt-4 text-lg text-slate-400 max-w-3xl mx-auto">Nuestra tecnología proporciona datos cruciales para minimizar riesgos y salvar vidas.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="text-center p-6 border border-slate-700 rounded-lg hover:bg-slate-700 hover:scale-105 transition-all duration-300">
                                <div className="flex justify-center text-cyan-400 mb-4">{feature.icon}</div>
                                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-slate-400">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <MobileAppSection />
            
            {/* --- SECCIÓN 3: BOTÓN DE LLAMADA A LA ACCIÓN --- */}
            <section className="py-16 bg-slate-900 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Únase a la Vanguardia de la Reducción de Daños</h2>
                    <Button asChild size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-lg font-bold text-slate-900 mt-4">
                        <Link to="/contacto">Obtener Más Información</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Reduccion; // ✅ Exportación corregida
