import React from 'react';
import lawEnforcementBackground from '../assets/law.png';

const Seguridad = () => {
    return (
        <div style={{
            height: 'calc(100vh - 60px)', // Ajusta 60px a la altura de tu navbar si tienes una
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            backgroundImage: `url(${lawEnforcementBackground})`, // Usa la imagen importada
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
        }}>
            <div style={{
                maxWidth: '800px',
                textAlign: 'center',
                padding: '2rem',
                backgroundColor: 'rgba(0, 0, 0, 0.6)', // Fondo semitransparente para legibilidad
                borderRadius: '10px',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                    Espectrómetro Portátil de Narcóticos para Fuerzas de Seguridad
                </h1>
                <p style={{ fontSize: '1.2rem', lineHeight: '1.6' }}>
                    Identifique y cuantifique instantáneamente drogas y explosivos con nuestro espectrómetro portátil y solución de laboratorio con IA. Detección de cualquier sustancia narcótica y explosiva en solo 5 segundos, lo que lo convierte en una herramienta invaluable para las fuerzas del orden como la policía, las agencias de control de drogas, las aduanas y el control fronterizo.
                </p>
            </div>
        </div>
    );
};

export default Seguridad;