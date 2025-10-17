import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
// ✅ 1. Importamos los íconos que vamos a usar
import { ShieldCheck, HeartPulse, Pill, Leaf, Wrench } from 'lucide-react';

// ✅ 2. Actualizamos el array para usar íconos en lugar de imágenes
const applications = [
  {
    icon: <ShieldCheck className="h-16 w-16 text-cyan-600" />,
    title: "Fuerzas de Seguridad",
    description: "Identifique y cuantifique narcóticos y explosivos en el sitio en segundos. Una solución precisa, simple y segura para los oficiales.",
    link: "/seguridad"
  },
  {
    icon: <HeartPulse className="h-16 w-16 text-cyan-600" />,
    title: "Reducción de Daños",
    description: "Revolucione el control de drogas para organizaciones de reducción de daños. Analice de forma rápida y precisa más de 300 sustancias.",
    link: "/reduccion-de-danos"
  },
  {
    icon: <Pill className="h-16 w-16 text-cyan-600" />,
    title: "Medicamentos Falsificados",
    description: "Detecte productos médicos de calidad inferior y falsificados en 5 segundos. Una herramienta esencial para la industria farmacéutica.",
    link: "/medicina"
  },
  {
    icon: <Leaf className="h-16 w-16 text-cyan-600" />,
    title: "Análisis de Cannabis",
    description: "Permite a cultivadores y mayoristas cuantificar cannabinoides como THC, CBD y CBG en pocos segundos.",
    link: "/cannabis"
  },
  {
    icon: <Wrench className="h-16 w-16 text-cyan-600" />,
    title: "Soluciones a Medida",
    description: "Nos especializamos en desarrollar análisis NIR personalizados para las necesidades específicas de una amplia gama de industrias.",
    link: "/contacto"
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

        {/* ✅ 3. Grilla de tarjetas con el nuevo diseño de íconos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {applications.map((app, index) => (
            <Card key={index} className="shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col text-center">
              <CardHeader>
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 mb-4">
                  {app.icon}
                </div>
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

// Renombramos el export para que coincida con el nombre del archivo
export default Aplicaciones;
