import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Loader2 } from 'lucide-react'; // Importamos íconos

function ContactoPage() {
  // --- ESTADOS PARA INTERACTIVIDAD ---
  const [status, setStatus] = useState('idle'); // 'idle', 'sending', 'success', 'error'

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Aquí iría la lógica de envío (como EmailJS)
    // Por ahora, simularemos un envío con un temporizador
    setTimeout(() => {
      setStatus('success');
      // e.target.reset(); // Descomentar para limpiar el form al enviar
      setTimeout(() => setStatus('idle'), 4000);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: <Mail className="h-6 w-6 text-cyan-700" />,
      title: "Email",
      description: "Para consultas generales y demos.",
      link: "mailto:info@nirlab.ar",
      linkText: "info@nirlab.ar"
    },
    {
      icon: <Phone className="h-6 w-6 text-cyan-700" />,
      title: "Teléfono",
      description: "Llamanos para una atención más directa.",
      link: "tel:+5493513969168",
      linkText: "+54 9 351 396-9168"
    },
    {
      icon: <MapPin className="h-6 w-6 text-cyan-700" />,
      title: "Ubicación",
      description: "Nuestras oficinas se encuentran en:",
      link: null,
      linkText: "Córdoba, Argentina"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-150px)]">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">
            Ponete en Contacto
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Estamos listos para ayudarte. Envianos tu consulta o utilizá nuestros canales directos.
          </p>
        </div>

        {/* --- FORMULARIO CENTRADO --- */}
        <div className="max-w-2xl mx-auto">
          <Card className="w-full shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl">Formulario de Contacto</CardTitle>
              <CardDescription>
                Completá los datos y nos contactaremos a la brevedad.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nombre</Label>
                  <Input id="name" type="text" placeholder="Nombre de la Empresa o Personal" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="ejemplo@email.com" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea id="message" placeholder="Escribí tu consulta aquí..." required className="min-h-[120px]" />
                </div>
                
                <Button type="submit" className="w-full mt-2" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : 'Enviar Mensaje'}
                </Button>
                
                {status === 'success' && <p className="text-green-600 text-center font-semibold mt-2">¡Mensaje enviado con éxito!</p>}
                {status === 'error' && <p className="text-red-600 text-center font-semibold mt-2">Hubo un error al enviar. Por favor, intentá de nuevo.</p>}
              </form>
            </CardContent>
          </Card>
        </div>

        {/* --- SECCIÓN DE CONTACTOS DIRECTOS (DEBAJO Y EN COLUMNAS) --- */}
        <div className="mt-20">
            <h3 className="text-2xl font-bold text-slate-800 text-center mb-8">Canales Directos</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {contactMethods.map((method) => (
                    <div key={method.title} className="flex items-start gap-4">
                        <div className="flex-shrink-0 bg-cyan-100 p-3 rounded-full">
                            {method.icon}
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold">{method.title}</h4>
                            <p className="text-slate-600 text-sm">{method.description}</p>
                            {method.link ? (
                                <a href={method.link} className="text-cyan-700 text-sm font-medium hover:underline">
                                    {method.linkText}
                                </a>
                            ) : (
                                <p className="text-cyan-700 text-sm font-medium">
                                    {method.linkText}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  )
}

export default ContactoPage;

