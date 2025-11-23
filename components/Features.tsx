import React from 'react';

const FeatureCard: React.FC<{ title: string; description: string; imageUrl: string; badge: string }> = ({ title, description, imageUrl, badge }) => (
  <div className="group relative bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
    <div className="relative h-48 overflow-hidden">
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 uppercase tracking-wider shadow-sm">
        {badge}
      </div>
      <img 
        src={imageUrl} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80"></div>
    </div>
    
    <div className="p-8 flex-grow flex flex-col relative">
      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-google-blue transition-colors">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{description}</p>
      
      <div className="flex items-center text-google-blue font-semibold text-sm group/link cursor-pointer">
        Explorar función
        <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </div>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue to-purple-600 font-bold tracking-wider uppercase text-sm mb-2 block">
            Suite Creativa Completa
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Todo lo que necesitas.<br/>
            <span className="text-gray-400">En un solo lugar.</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
            Sustituye 5 suscripciones diferentes con nuestra plataforma unificada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          <FeatureCard
            badge="Gemini 3 Pro"
            title="Investigación Profunda"
            description="Motor de razonamiento avanzado capaz de analizar miles de documentos, escribir código complejo y resolver problemas lógicos con una precisión sin precedentes."
            imageUrl="https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2070&auto=format&fit=crop"
          />
          <FeatureCard
            badge="Nano Banana Pro"
            title="Generación de Arte 4K"
            description="Crea assets visuales fotorrealistas, arte conceptual y diseños de UI. Entiende composición, iluminación y estilos artísticos mejor que cualquier otro modelo."
            imageUrl="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop"
          />
       <FeatureCard
            badge="Veo + Flow"
            title="Producción de Video"
            description="Genera escenas de video completas a partir de texto o da vida a imágenes estáticas. Perfecto para creadores de contenido, cineastas y marketing."
            // CAMBIO: Usamos Pexels, que es más estable para mostrar la imagen
            imageUrl="https://images.pexels.com/photos/2510428/pexels-photo-2510428.jpeg?auto=compress&cs=tinysrgb&w=800"
          />
        </div>
      </div>
    </section>
  );
};