import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

// 1. Importamos los íconos que vamos a usar
import { Zap, BrainCircuit, ShieldCheck } from 'lucide-react';
// --- IMÁGENES ---
import productImage1 from '../assets/nirlab-nirlight-bg-1.png';
import productImage2 from '../assets/producto-vista-1.png';
import productImage3 from '../assets/producto-en-uso.png';
// ✅ 2. Importamos una nueva imagen para la sección intermedia
import productInActionImage from '../assets/producto-header.png'; // <-- CAMBIA ESTO por una buena foto de tu producto en acción

const productImages = [productImage1, productImage2, productImage3];

function Home() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <div className="bg-white">
      {/* --- SECCIÓN 1: HERO CON CARRUSEL DE FONDO --- */}
      <section className="relative h-screen w-full overflow-hidden">
        <Carousel
          plugins={[plugin.current]}
          className="w-full h-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{ loop: true }}
        >
          <CarouselContent className="h-full">
            {productImages.map((img, index) => (
              <CarouselItem key={index} className="h-full">
                <img src={img} alt={`Producto Nirlight vista ${index + 1}`} className="w-full h-full object-cover" />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/30 hover:bg-black/50 border-none" />
          <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white bg-black/30 hover:bg-black/50 border-none" />
        </Carousel>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-10 p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-md">
            NIRLAB ARGENTINA
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md">
            Nuestra tecnología NIR pone el poder de un laboratorio completo en tus manos,
            permitiéndote analizar cualquier sustancia, en cualquier lugar, en segundos.
          </p>
        </div>
      </section>

      {/* --- SECCIÓN 2: CARACTERÍSTICAS PRINCIPALES (INTERACTIVA) --- */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4 text-center">
            {/* Contenido existente... */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Soluciones de Espectroscopía NIR Portátil
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            NIRLAB detecta y cuantifica la composición de materiales de forma no destructiva,
            instantánea y precisa utilizando espectroscopía NIR y algoritmos avanzados.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <Zap className="h-12 w-12 mx-auto text-cyan-600" />
              <h3 className="mt-6 text-xl font-bold">Análisis Instantáneo</h3>
              <p className="mt-2 text-slate-600">
                Obtén resultados precisos de forma no destructiva en menos de 5 segundos.
              </p>
            </div>
            <div className="p-8 border rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <BrainCircuit className="h-12 w-12 mx-auto text-cyan-600" />
              <h3 className="mt-6 text-xl font-bold">Machine Learning Avanzado</h3>
              <p className="mt-2 text-slate-600">
                Nuestros algoritmos de IA interpretan los datos para darte la máxima precisión.
              </p>
            </div>
            <div className="p-8 border rounded-lg shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300">
              <ShieldCheck className="h-12 w-12 mx-auto text-cyan-600" />
              <h3 className="mt-6 text-xl font-bold">Ecosistema Digital Seguro</h3>
              <p className="mt-2 text-slate-600">
                Llevamos la calidad, transparencia y seguridad a un nuevo nivel para tus aplicaciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- ✅ SECCIÓN 3: NUEVA SECCIÓN DE LLAMADA A LA ACCIÓN --- */}
      <section className="bg-slate-50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Columna de la imagen */}
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={productInActionImage} 
                alt="Producto NIRLAB en acción" 
                className="w-full h-full object-cover" 
              />
            </div>
            {/* Columna del texto y botón */}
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
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-12">
            Mayor Información sobre NIRLAB en:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Contenido existente... */}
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
    </div>
  );
}

export default Home;

