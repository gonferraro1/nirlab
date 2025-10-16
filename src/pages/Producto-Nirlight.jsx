import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

// --- IMÁGENES DEL PRODUCTO ---
import heroBackgroundImage from '../assets/producto-header.png';

// --- IMÁGENES PARA LA SECCIÓN DE APP ---
// Asegúrate de tener estas imágenes en tu carpeta de assets
import appBackgroundImage from '../assets/Nirlab-DEMO.png';
import appStoreBadge from '../assets/app-store-badge.svg';
import playStoreBadge from '../assets/google-play-badge.svg';

// --- DATOS PARA LAS SECCIONES ---
const usageSteps = [
    {
        step: "01",
        title: "Apuntar",
        description: "Dirija el dispositivo hacia la sustancia de interés. No se requiere preparación de la muestra."
    },
    {
        step: "02",
        title: "Escanear",
        description: "Presione el botón para iniciar un análisis rápido y no destructivo con espectroscopía de infrarrojo cercano (NIR)."
    },
    {
        step: "03",
        title: "Analizar",
        description: "Reciba los resultados de composición y pureza en segundos directamente en la aplicación móvil conectada."
    }
];

const techSpecs = [
    { category: "Espectrómetro", spec: "Tipo", value: "Espectrómetro NIR portátil" },
    { category: "Espectrómetro", spec: "Rango Espectral", value: "900 - 1700 nm" },
    { category: "Espectrómetro", spec: "Resolución", value: "< 10 nm" },
    { category: "Rendimiento", spec: "Tiempo de Escaneo", value: "< 5 segundos" },
    { category: "Rendimiento", spec: "Medición", value: "No destructiva, contacto directo" },
    { category: "Físico", spec: "Dimensiones", value: "152 x 82 x 53 mm" },
    { category: "Físico", spec: "Peso", value: "450 g (1 lb)" },
    { category: "Físico", spec: "Temperatura de Operación", value: "-10°C a 50°C (14°F a 122°F)" },
    { category: "Energía", spec: "Batería", value: "Li-ion recargable, >10 horas de uso contínuo" },
    { category: "Energía", spec: "Carga", value: "USB-C" },
    { category: "Conectividad", spec: "Inalámbrica", value: "Bluetooth 5.0" },
    { category: "Conectividad", spec: "Interfaz", value: "App para iOS y Android, Plataforma Web" }
];


function ProductoNirlight() {
    return (
        <div className="bg-white text-slate-800">
            {/* --- SECCIÓN 1: HERO CON IMAGEN DE FONDO --- */}
            <section className="relative h-screen w-full flex items-center justify-center text-center text-white">
                <div className="absolute top-0 left-0 w-full h-full">
                    <img
                        src={heroBackgroundImage}
                        alt="Espectómetro Nirlight"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>
                </div>
                <div className="relative z-10 p-4">
                    <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-lg">ESPECTÓMETRO NIRLIGHT</h1>
                    <p className="text-xl md:text-2xl mt-4 max-w-2xl drop-shadow-lg">Análisis de laboratorio, en la palma de tu mano.</p>
                </div>
            </section>

            {/* --- RESTO DEL CONTENIDO DE LA PÁGINA --- */}
            {/* Esta sección se posiciona de forma relativa para que scrollee por encima del hero */}
            <div className="relative bg-white z-10">
                {/* --- SECCIÓN 2: MODO DE USO --- */}
                <section className="bg-slate-50 py-20">
                    <div className="container mx-auto px-4">
                        <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">Simple, Rápido y Preciso</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {usageSteps.map((item) => (
                                <Card key={item.step} className="text-center shadow-md hover:shadow-xl transition-shadow">
                                    <CardHeader>
                                        <span className="text-5xl font-black text-cyan-600">{item.step}</span>
                                        <CardTitle className="mt-2">{item.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p>{item.description}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- SECCIÓN 3: ESPECIFICACIONES TÉCNICAS --- */}
                <section className="container mx-auto px-4 py-20">
                    <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">Especificaciones Técnicas</h2>
                    <Card className="max-w-3xl mx-auto shadow-lg">
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[250px] text-lg">Característica</TableHead>
                                        <TableHead className="text-lg">Valor</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {techSpecs.map((spec, index) => (
                                        <React.Fragment key={index}>
                                            {(index === 0 || spec.category !== techSpecs[index - 1].category) && (
                                                <TableRow className="bg-slate-100">
                                                    <TableCell colSpan={2} className="font-bold text-slate-800 text-base">
                                                        {spec.category}
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                            <TableRow>
                                                <TableCell className="font-semibold">{spec.spec}</TableCell>
                                                <TableCell>{spec.value}</TableCell>
                                            </TableRow>
                                        </React.Fragment>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                    <div className="text-center mt-12">
                            <Button asChild size="lg" className="bg-cyan-700 hover:bg-cyan-800">
                                    <Link to="/contacto">Solicitar una Demo</Link>
                            </Button>
                    </div>
                </section>

                {/* --- SECCIÓN 4: DESCARGA DE APP --- */}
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
            </div>
        </div>
    );
}

export default ProductoNirlight;

