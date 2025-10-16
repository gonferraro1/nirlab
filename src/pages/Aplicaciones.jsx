import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';

// ✅ Datos de las aplicaciones actualizados con los nuevos items
const applications = [
  {
    title: "Detección para Fuerzas de Seguridad",
    description: "Nuestro espectrómetro NIR portátil está diseñado para identificar y cuantificar narcóticos y explosivos en el sitio en segundos. Una solución precisa, simple y segura para los oficiales.",
    imageUrl: "https://placehold.co/600x400/021928/E0F2FE?text=Seguridad",
    link: "/seguridad"
  },
  {
    title: "Control de Sustancias para Reducción de Daños",
    description: "Revolucionamos el control de drogas para organizaciones de reducción de daños. Analice de forma rápida y precisa más de 150 sustancias ilícitas y psicoactivas.",
    imageUrl: "https://placehold.co/600x400/003333/C2F0F0?text=Análisis",
    link: "#"
  },
  {
    title: "Medicamentos Falsificados",
    description: "Detecte productos médicos de calidad inferior y falsificados en 5 segundos. Una herramienta esencial para compañías farmacéuticas, autoridades reguladoras y ONGs.",
    imageUrl: "https://placehold.co/600x400/0A1B3D/99D9EA?text=Medicina",
    link: "#"
  },
  {
    title: "Análisis de Cannabinoides",
    description: "Nuestra solución de laboratorio NIR móvil permite a cultivadores y mayoristas cuantificar cannabinoides como THC, CBD y CBG en pocos segundos.",
    imageUrl: "https://placehold.co/600x400/002B5B/8FE3F2?text=Cannabis",
    link: "#"
  },
  {
    title: "Soluciones a Medida",
    description: "Además de nuestras soluciones existentes, nos especializamos en desarrollar análisis NIR personalizados para las necesidades específicas de una amplia gama de industrias.",
    imageUrl: "https://placehold.co/600x400/1C3A5E/A0EAF2?text=A+Medida",
    link: "/contacto" // Este botón llevará a la página de contacto
  }
];

function Aplicaciones() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        {/* Encabezado de la sección */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Aplicaciones de Nuestra Tecnología
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Descubrí cómo nuestra tecnología empodera a profesionales en campos críticos
            para tomar decisiones rápidas y basadas en datos.
          </p>
        </div>

        {/* Grilla de tarjetas de aplicaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col">
              <img src={app.imageUrl} alt={app.title} className="w-full h-56 object-cover" />
              <CardHeader>
                <CardTitle className="text-2xl">{app.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <p className="text-slate-700 flex-grow">{app.description}</p>
                <Button asChild className="mt-6 w-full bg-cyan-700 hover:bg-cyan-800">
                  <Link to={app.link}>{app.title === "Soluciones a Medida" ? "Contactanos" : "Conocer Más"}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Aplicaciones;

