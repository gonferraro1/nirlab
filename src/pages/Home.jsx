import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// ✅ 1. Importamos los nuevos íconos
import { ClipboardCheck, Rocket, TrendingUp } from 'lucide-react';
import AppDownload from '@/components/Appdownload';


// --- IMÁGENES ---
import heroBackgroundImage from '../assets/background-principal.png'; 
import productInActionImage from '../assets/producto-header.png';

function Home() {
  return (
    <div className="bg-white">
      {/* --- SECCIÓN 1: HERO CON IMAGEN DE FONDO --- */}
      <section className="relative h-screen w-full flex items-center justify-center text-center text-white">
        {/* ... código de la sección hero sin cambios ... */}
        <div className="absolute top-0 left-0 w-full h-full">
          <img 
            src={heroBackgroundImage} 
            alt="Análisis de laboratorio en el campo" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>
        </div>
        <div className="relative z-10 p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-md">
            NIRLAB ARGENTINA
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md">
            Nuestra tecnología NIR pone el poder de un laboratorio completo en tus manos,
            permitiéndote analizar cualquier sustancia, en cualquier lugar, en segundos.
          </p>
        </div>
      </section>

      {/* --- SECCIÓN 2: CARACTERÍSTICAS PRINCIPALES (CON NUEVO CONTENIDO) --- */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Digitalizando el Mundo Físico
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Revolucionamos el análisis de materiales, permitiendo descubrir la composición de cualquier sustancia de forma instantánea.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* ✅ Tarjeta Interactiva 1 (Actualizada) */}
            <div className="p-8 border rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <ClipboardCheck className="h-12 w-12 mx-auto text-cyan-600" />
              <h3 className="mt-6 text-xl font-bold">Datos Confiables</h3>
              <p className="mt-2 text-slate-600">
                Tome decisiones informadas con análisis precisos. Ponemos la precisión de un laboratorio en sus manos.
              </p>
            </div>
            {/* ✅ Tarjeta Interactiva 2 (Actualizada) */}
            <div className="p-8 border rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <Rocket className="h-12 w-12 mx-auto text-cyan-600" />
              <h3 className="mt-6 text-xl font-bold">Automatización de Procesos</h3>
              <p className="mt-2 text-slate-600">
                Revolucione sus análisis de laboratorio tradicionales adoptando nuestra innovadora solución de espectroscopía NIR.
              </p>
            </div>
            {/* ✅ Tarjeta Interactiva 3 (Actualizada) */}
            <div className="p-8 border rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <TrendingUp className="h-12 w-12 mx-auto text-cyan-600" />
              <h3 className="mt-6 text-xl font-bold">Escale su Negocio</h3>
              <p className="mt-2 text-slate-600">
                Reduzca tiempos y costos. Con datos analíticos al instante, podrá desarrollar nuevos servicios y optimizar sus procesos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 3: LLAMADA A LA ACCIÓN --- */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
            {/* ... código de la sección sin cambios ... */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={productInActionImage} 
                alt="Producto NIRLAB en acción" 
                className="w-full h-full object-cover" 
              />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Vea el Poder de NIRLAB en Acción
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Descubra cómo nuestra tecnología puede transformar sus operaciones. Solicite una demostración personalizada y uno de nuestros especialistas se pondrá en contacto para mostrarle el potencial de NIRLIGHT.
              </p>
              <Button asChild size="lg" className="mt-8 bg-cyan-700 hover:bg-cyan-800 text-lg">
                <Link to="/contacto">Solicitar una Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECCIÓN 4: RESÚMENES DE OTRAS PÁGINAS --- */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
            {/* ... código de la sección sin cambios ... */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-12">
            Mayor Información sobre NIRLAB en:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow bg-white">
              <CardHeader>
                <CardTitle className="text-2xl">Producto NIRLIGHT</CardTitle>
                <CardDescription>Nuestro espectómetro</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <p className="text-slate-700 mb-6">
                  Descubre las especificaciones técnicas, el diseño robusto y la facilidad de uso.
                </p>
                <Button asChild className="w-full bg-cyan-700 hover:bg-cyan-800">
                  <Link to="/producto">Ver Detalles del Producto</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow bg-white">
              <CardHeader>
                <CardTitle className="text-2xl">Aplicaciones</CardTitle>
                <CardDescription>Distintas soluciones tecnológicas</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <p className="text-slate-700 mb-6">
                  Explora cómo nuestra tecnología se adapta a las necesidades de diversos sectores.
                </p>
                <Button asChild className="w-full bg-cyan-700 hover:bg-cyan-800">
                  <Link to="/aplicaciones">Explorar Aplicaciones</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow bg-white">
              <CardHeader>
                <CardTitle className="text-2xl">Contáctate con Nosotros</CardTitle>
                <CardDescription>Estamos para ayudarte</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <p className="text-slate-700 mb-6">
                  ¿Precisas mayor información, una demo o una solución a medida? Contáctanos.
                </p>
                <Button asChild className="w-full bg-cyan-700 hover:bg-cyan-800">
                  <Link to="/contacto">Contacto</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <AppDownload />
    </div>
  );
}

export default Home;

