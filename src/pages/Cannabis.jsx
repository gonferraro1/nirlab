import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Users, Zap, Microscope } from 'lucide-react';
import MobileAppSection from '@/components/MobileAppSection';

// --- COMPONENTE PARA LA ANIMACIÓN DEL CONTADOR ---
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

            const duration = 2500;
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

    const formattedCount = new Intl.NumberFormat('de-DE').format(count);

    return (
        <span ref={ref} className="text-7xl md:text-8xl font-black text-cyan-400">
            {formattedCount}+
        </span>
    );
};

// --- COMPONENTE PRINCIPAL DE LA PÁGINA ---
const Cannabis = () => {
    const features = [
        { icon: <Leaf size={48} />, title: "Cuantificación Precisa", description: "Mida con exactitud los principales cannabinoides como THC, CBD, CBG y la humedad en segundos." },
        { icon: <Zap size={48} />, title: "Sin Preparación", description: "Analice las muestras directamente, sin necesidad de preparación, ahorrando tiempo y recursos." },
        { icon: <Microscope size={48} />, title: "Resultados Instantáneos", description: "Obtenga datos de calidad de laboratorio en campo para tomar decisiones de cosecha y procesamiento al momento." },
        { icon: <Users size={48} />, title: "Para Toda la Industria", description: "Una herramienta esencial para cultivadores, criadores, mayoristas y clubes de cannabis." }
    ];

    const exampleSubstances = ["THC Total", "CBD Total", "CBG", "Humedad", "CBN", "Terpenos", "y más..."];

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
                    {/* Tenés que poner tu video en la carpeta `public` */}
                    <source src="/videos/cannabis-background.mp4" type="video/mp4" />
                    Tu navegador no soporta el tag de video.
                </video>
                
                <div className="absolute inset-0 bg-black/60 z-10"></div>
                
                <div className="relative z-20 max-w-4xl text-center p-6 mx-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold">
                        Análisis de Cannabinoides
                    </h1>
                    <p className="mt-4 text-lg md:text-xl">
                        Nuestra solución de laboratorio NIR móvil permite a la industria del cannabis cuantificar cannabinoides de forma rápida y precisa.
                    </p>
                </div>
            </section>

            {/* --- SECCIÓN 2: CARACTERÍSTICAS --- */}
            <section className="py-20 bg-slate-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold">Optimice su Producción y Calidad</h2>
                        <p className="mt-4 text-lg text-slate-400 max-w-3xl mx-auto">Tome el control total sobre la calidad de su producto, desde el cultivo hasta la venta.</p>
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
            
            {/* --- SECCIÓN 3: CONTADOR --- */}
            <section className="py-24 bg-slate-900 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Base de Datos Espectral Inigualable
                    </h2>
                    <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">
                        Nuestro modelo de IA se entrena con una de las bibliotecas de espectros más grandes del mundo para garantizar la máxima precisión.
                    </p>
                    <AnimatedCounter targetValue={40000} />
                    <p className="mt-2 text-2xl font-semibold text-slate-300">Espectros en nuestra Base de Datos</p>
                    
                    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {exampleSubstances.map((substance, index) => (
                            <Card key={index} className="bg-slate-800 border-slate-700 hover:bg-slate-700 transition-colors">
                                <CardContent className="p-4 flex items-center justify-center h-full">
                                    <span className="text-lg font-semibold text-slate-300">
                                        {substance}
                                    </span>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="mt-12">
                        <Button asChild size="lg" className="bg-transparent border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-slate-900 transition-colors">
                            <a href="https://www.nirlab.com/comprehensive-catalogue-for-drug-checking-narcotic-substances/" target="_blank" rel="noopener noreferrer">
                                Ver Catálogo Completo
                            </a>
                        </Button>
                    </div>
                </div>
            </section>

            <MobileAppSection />

            {/* --- SECCIÓN 4: BOTÓN DE LLAMADA A LA ACCIÓN FINAL --- */}
            <section className="py-16 bg-slate-800 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Potencie su Negocio con Datos Precisos</h2>
                    <Button asChild size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-lg font-bold text-slate-900 mt-4">
                        <Link to="/contacto">Solicitar Información</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
};

export default Cannabis;

