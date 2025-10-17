import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import AppDownload from '@/components/AppDownload';

// --- IMÁGENES DEL PRODUCTO ---
import heroBackgroundImage from '../assets/producto-header.png';

// --- IMÁGENES PARA LA SECCIÓN DE APP ---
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

// ✅ --- ESPECIFICACIONES TÉCNICAS CORREGIDAS Y COMPLETAS ---
const techSpecs = [
  { category: "Rendimiento Espectral", spec: "Rango de Longitud de Onda", value: "950 – 1650 nm" },
  { category: "Rendimiento Espectral", spec: "Detector", value: "Arreglo de fotodiodos InGaAs de 128 píxeles" },
  { category: "Rendimiento Espectral", spec: "Fuente de Iluminación", value: "2 lámparas de tungsteno al vacío integradas" },
  { category: "Rendimiento Espectral", spec: "Vida útil de la lámpara", value: "40,000 horas" },
  { category: "Rendimiento Espectral", spec: "Relación Señal/Ruido (típica)", value: "25,000" },
  { category: "Rendimiento Espectral", spec: "Tiempo de Medición (típico)", value: "0.25 – 0.5 segundos" },
  { category: "Físico", spec: "Dimensiones (Largo x Diámetro)", value: "194 mm x 47 mm" },
  { category: "Físico", spec: "Peso", value: "< 250 g (< 9 oz)" },
  { category: "Físico", spec: "Resistencia a Polvo y Agua", value: "IP65 y IP67" },
  { category: "Físico", spec: "Resistencia a Golpes y Vibración", value: "MIL-PRF-28800F Clase 2" },
  { category: "Energía", spec: "Batería", value: "Li-ion recargable, no extraíble" },
  { category: "Energía", spec: "Autonomía", value: "10 horas con lámparas encendidas continuamente" },
  { category: "Energía", spec: "Tiempo de Carga", value: "3.5 horas a 1A" },
  { category: "Conectividad", spec: "Inalámbrica", value: "Bluetooth 4.1 (BLE)" },
  { category: "Conectividad", spec: "Cableada", value: "USB 2.0" },
  { category: "Operación", spec: "Temperatura de Operación", value: "-20°C a 40°C (sin condensación)" },
  { category: "Operación", spec: "Temperatura de Almacenamiento", value: "-20°C a 50°C (sin condensación)" },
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
                <AppDownload />
            </div>
        </div>
    );
}

export default ProductoNirlight;

