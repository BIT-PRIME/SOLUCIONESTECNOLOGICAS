import React from 'react';

// Icons
const CheckIcon = () => (
  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mr-3">
    <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  </div>
);

interface PricingCardProps {
  onCtaClick: () => void;
}

export const PricingCard: React.FC<PricingCardProps> = ({ onCtaClick }) => {
  return (
    <div className="relative group max-w-sm mx-auto">
      {/* Background glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-google-blue to-purple-600 rounded-[2.2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative bg-white rounded-[2rem] shadow-2xl overflow-hidden transform transition-all hover:-translate-y-1 duration-300 h-full flex flex-col">
        {/* Header Image/Pattern */}
        <div className="h-2 bg-gradient-to-r from-google-blue via-purple-500 to-pink-500"></div>
        
        {/* Badge de Oferta */}
        <div className="absolute top-6 right-0 bg-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-l-md shadow-md">
          -62% OFF
        </div>

        <div className="p-8 flex flex-col h-full">
          <div className="text-center mb-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
              Pro Access
            </h3>
            <p className="text-gray-500 text-sm font-medium">
              Todo incluido. Sin límites ocultos.
            </p>
          </div>

          {/* Pricing Section with Anchoring */}
          <div className="flex flex-col items-center justify-center mb-8 bg-gray-50/80 rounded-2xl py-6 border border-gray-100 backdrop-blur-sm">
            <span className="text-gray-400 font-medium line-through text-sm mb-1 decoration-red-400 decoration-2">
              Antes COP 79,000
            </span>
            <div className="flex items-baseline">
              <span className="text-5xl font-extrabold text-gray-900 tracking-tighter">
                $30.000
                <span className="text-lg text-gray-500 font-normal ml-1">/mes</span>
              </span>
            </div>
            <div className="mt-3 flex items-center bg-green-100 px-3 py-1 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-green-700 font-bold text-xs tracking-wide">PRECIO DE LANZAMIENTO</span>
            </div>
          </div>

          <div className="space-y-4 mb-8 flex-grow">
            <div className="flex items-center">
              <CheckIcon />
              <span className="text-gray-700 text-sm font-medium">Gemini 3 Pro <span className="text-gray-400 font-normal">(Razonamiento)</span></span>
            </div>
            <div className="flex items-center">
              <CheckIcon />
              <span className="text-gray-700 text-sm font-medium">Nano Banana Pro <span className="text-gray-400 font-normal">(Imágenes 4K)</span></span>
            </div>
            <div className="flex items-center">
              <CheckIcon />
              <span className="text-gray-700 text-sm font-medium">Veo 3.1 & Flow <span className="text-gray-400 font-normal">(Video Studio)</span></span>
            </div>
            <div className="flex items-center">
              <CheckIcon />
              <span className="text-gray-700 text-sm font-medium">Deep Research <span className="text-gray-400 font-normal">(Investigación)</span></span>
            </div>
            <div className="flex items-center">
              <CheckIcon />
              <span className="text-gray-700 text-sm font-medium">1,000 Créditos mensuales</span>
            </div>
          </div>

          <button 
            onClick={onCtaClick}
            className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 text-base shadow-lg hover:shadow-xl transform active:scale-95 flex justify-center items-center group/btn"
          >
            Obtener Oferta
            <svg className="w-5 h-5 ml-2 -mr-1 transition-transform group-hover/btn:translate-x-1 text-gray-400 group-hover/btn:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
          
          <p className="text-center text-[10px] text-gray-400 mt-4">
            Garantía de devolución de dinero de 7 días.
          </p>
        </div>
      </div>
    </div>
  );
};