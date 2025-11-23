import React from 'react';

const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

const TestimonialCard: React.FC<{ name: string; role: string; image: string; quote: string }> = ({ name, role, image, quote }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col h-full hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center space-x-1 mb-4">
      {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
    </div>
    <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow italic">
      "{quote}"
    </p>
    <div className="flex items-center mt-auto border-t border-gray-100 pt-4">
      <img src={image} alt={name} className="w-10 h-10 rounded-full object-cover mr-3 border-2 border-google-blue" />
      <div>
        <h5 className="text-sm font-bold text-gray-900">{name}</h5>
        <p className="text-xs text-gray-500">{role}</p>
      </div>
    </div>
  </div>
);

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Lo que dicen nuestros <span className="text-google-blue">profesionales</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Miles de creadores y desarrolladores ya han transformado su flujo de trabajo.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <TestimonialCard
            name="Sofía Ramírez"
            role="Directora de Arte Digital"
            image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
            quote="Antes tardaba días en renderizar conceptos para mis clientes. Con Nano Banana Pro, genero ideas en 4K en segundos. Mis ingresos se han duplicado al poder entregar más rápido."
          />
          <TestimonialCard
            name="Carlos Méndez"
            role="Desarrollador Senior"
            image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
            quote="La capacidad de razonamiento de Gemini 3 Pro es otro nivel. Me ayudó a refactorizar un código Legacy complejo en una tarde, algo que me hubiera tomado semanas. Imprescindible."
          />
          <TestimonialCard
            name="Ana Patricia L."
            role="Creadora de Contenido"
            image="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
            quote="Flow y Veo cambiaron mi canal de YouTube. Produzco intros cinematográficas sin saber editar video profesional. La calidad que obtienes por $30.000 COP es un regalo."
          />
          <TestimonialCard
            name="Javier Osorio"
            role="Emprendedor Tech"
            image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
            quote="Necesitaba investigar un mercado nicho rápidamente. Deep Research me dio un reporte completo con fuentes reales en minutos. Esta herramienta se paga sola desde el día 1."
          />
        </div>
      </div>
    </section>
  );
};