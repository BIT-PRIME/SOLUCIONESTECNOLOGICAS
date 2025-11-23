import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12 px-4 text-gray-400">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <h4 className="text-xl font-bold text-white tracking-tight">Google AI Pro</h4>
          <p className="text-sm mt-2">© 2025 Google LLC. Todos los derechos reservados.</p>
        </div>
        <div className="flex space-x-8">
          <a  className="hover:text-white transition-colors text-sm">Privacidad</a>
          <a  className="hover:text-white transition-colors text-sm">Términos de Servicio</a>
          <a  className="hover:text-white transition-colors text-sm">Soporte</a>
          <a  className="hover:text-white transition-colors text-sm">Contacto de Ventas</a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 text-center md:text-left pt-8 border-t border-gray-800">
        <p className="text-xs text-gray-500 leading-relaxed">
          *Google AI Pro es un servicio de suscripción. El precio de COP 30.000 (aprox. USD 10) está sujeto a impuestos locales según la región. La disponibilidad de los modelos Veo y Nano Banana Pro puede variar según la carga del servidor.
        </p>
      </div>
    </footer>
  );
};