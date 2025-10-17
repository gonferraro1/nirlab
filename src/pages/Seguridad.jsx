import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card"; // ✅ 1. Importamos los componentes de Card
import { ShieldCheck, Zap, Fingerprint, Clock } from 'lucide-react';
import MobileAppSection from '@/components/MobileAppSection';

// --- IMAGEN DE FONDO ---
import lawEnforcementBackground from '../assets/law.png';

// --- Componente para la animación del contador ---
const AnimatedCounter = ({ targetValue }) => {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.5,
    });

    useEffect(() => {
        if (inView) {
            let start = 0;
            const end = targetValue;
            if (start === end) return;

            const duration = 2000;
            const startTime = Date.now();

            const timer = () => {
                const now = Date.now();
                const progress = Math.min(1, (now - startTime) / duration);
                const current = Math.floor(progress * end);
                setCount(current);

                if (progress < 1) {
                    requestAnimationFrame(timer);
                }
            };
            requestAnimationFrame(timer);
        }
    }, [inView, targetValue]);

    return (
        <span ref={ref} className="text-7xl md:text-8xl font-black text-cyan-400">
            {count}+
        </span>
    );
};


// --- Componente principal de la página ---
const Seguridad = () => {
    const features = [
        { icon: <Fingerprint size={48} />, title: "Preciso", description: "Identificación y cuantificación exactas de sustancias, incluso en mezclas complejas." },
        { icon: <Zap size={48} />, title: "Simple", description: "Diseño 'apuntar y disparar' que no requiere conocimientos técnicos previos." },
        { icon: <Clock size={48} />, title: "Rápido", description: "Resultados en menos de 5 segundos, permitiendo acciones inmediatas en campo." },
        { icon: <ShieldCheck size={48} />, title: "Seguro", description: "Análisis no destructivo y sin contacto directo, protegiendo al operario." }
    ];

    const exampleSubstances = ["Cocaína", "Heroína", "Anfetamina", "Metanfetamina", "Fentanilo", "MDMA", "Ketamina", "y más..."];

    return (
        <div className="bg-slate-900 text-white">
            {/* --- SECCIÓN 1: HERO CON IMAGEN DE FONDO --- */}
            <section
                className="h-screen flex items-center justify-center bg-cover bg-center"
                style={{ backgroundImage: `url(${lawEnforcementBackground})` }}
            >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 max-w-4xl text-center p-6 mx-4 bg-black/50 rounded-lg shadow-2xl">
                    <h1 className="text-4xl md:text-5xl font-extrabold">
                        Espectrómetro Portátil para Fuerzas de Seguridad
                    </h1>
                    <p className="mt-4 text-lg md:text-xl">
                        Identifique y cuantifique instantáneamente drogas y explosivos. Una herramienta invaluable para policía, aduanas y control fronterizo.
                    </p>
                </div>
            </section>

            {/* --- SECCIÓN 2: CARACTERÍSTICAS INTERACTIVAS --- */}
            <section className="py-20 bg-slate-800">
                <div className="container mx-auto px-4">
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

            {/* --- SECCIÓN 3: ANIMACIÓN DE CONTADOR --- */}
            <section className="py-24 bg-slate-900 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Amplia Base de Datos
                    </h2>
                    <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
                        Nuestro software es capaz de identificar un número creciente de sustancias ilícitas y precursores químicos.
                    </p>
                    <AnimatedCounter targetValue={300} />
                    <p className="mt-2 text-2xl font-semibold text-slate-300">Sustancias Identificables</p>
                    
                    {/* ✅ 2. SECCIÓN DE EJEMPLOS MODIFICADA A CARDS */}
                    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {exampleSubstances.map((substance, index) => (
                            <Card key={index} className="bg-slate-800 border-slate-700 hover:bg-slate-700 transition-colors">
                                <CardContent className="p-4 flex items-center justify-center">
                                    <span className="text-lg font-semibold text-slate-300">
                                        {substance}
                                    </span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-12">
                        <Button asChild size="lg" className="bg-transparent border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-slate-900 transition-colors">
                            <a href="https://www.nirlab.com/comprehensive-catalogue-for-law-enforcement-narcotic-substances/" target="_blank" rel="noopener noreferrer">
                                Ver Lista Completa de Sustancias
                            </a>
                        </Button>
                    </div>
                </div>
            </section>
            <MobileAppSection />
            
            {/* --- SECCIÓN 4: BOTÓN DE LLAMADA A LA ACCIÓN --- */}
            <section className="py-16 bg-slate-800 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Listo para modernizar sus operaciones?</h2>
                    <Button asChild size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-lg font-bold text-slate-900 mt-4">
                        <Link to="/contacto">Solicitar una Demo</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Seguridad;

