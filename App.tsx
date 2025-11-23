import React from 'react';
import { PricingCard } from './components/PricingCard';
import { Features } from './components/Features';
import { InteractiveDemo } from './components/InteractiveDemo';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Testimonials } from './components/Testimonials';

const App: React.FC = () => {
const handleCtaClick = () => {
    // 🟢 CONFIGURA TU NÚMERO AQUÍ (Código país + número, sin espacios ni +)
    // Ejemplo para Colombia: 573001234567
    const phoneNumber = "+573136890531"; 
    
    // El mensaje que te llegará
    const message = "Hola, estoy interesado en adquirir el plan Google AI Pro de $30.000 COP.";
    
    // Abre WhatsApp en una nueva pestaña
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-gray-900 selection:bg-blue-100 selection:text-google-blue overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-lg z-50 border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
        <div className="flex items-center">
  {/* Logo Original */}
  <span className="text-2xl font-extrabold text-gray-900 tracking-tighter">
    Google <span className="text-google-blue">AI</span> <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded ml-1 tracking-widest">PRO</span>
  </span>

  {/* NUEVO: Línea divisoria y Texto Gemini 3 Pro */}
  <div className="hidden sm:flex items-center ml-3 pl-3 border-l-2 border-gray-200 h-8">
    <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
      Gemini 3 Pro
    </span>
  </div>
</div>


            
            <button 
              onClick={handleCtaClick}
              className="hidden md:block bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition-all hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Obtener Acceso
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-gradient-to-bl from-blue-100/50 to-purple-100/50 rounded-full blur-3xl opacity-70 animate-pulse-slow -z-10"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-gradient-to-tr from-green-100/40 to-blue-100/40 rounded-full blur-3xl opacity-70 -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Left Column: Copy & Value Prop */}
            <div className="lg:w-1/2 text-center lg:text-left z-10 animate-slide-up">
              <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-google-blue border border-blue-100 rounded-full text-xs font-bold tracking-wide uppercase mb-8 shadow-sm hover:shadow-md transition-shadow cursor-default">
                <span className="relative flex h-2 w-2 mr-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Oferta Limitada: Solo $30.000 COP
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.05] mb-8 tracking-tight">
                El poder de la IA <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-google-blue via-purple-600 to-pink-500">Profesional.</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Obtén acceso a <strong>Gemini 3 Pro</strong>, <strong>Deep Research</strong> y generación de video cinematográfica por el precio de un café. La herramienta definitiva para creadores.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <button 
                  onClick={handleCtaClick}
                  className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center group"
                >
                  Comprar Acceso
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
          
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 flex flex-col items-center lg:items-start space-y-4">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Usado por equipos creativos en
                </p>
                <div className="flex gap-6 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-6" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" alt="IBM" className="h-6" />
                   <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" alt="Microsoft" className="h-6" />
                </div>
              </div>
            </div>

            {/* Right Column: Visual Hook */}
            <div className="lg:w-1/2 relative z-10 w-full animate-float">
               {/* Card Container */}
               <div className="relative rounded-3xl bg-gray-900 p-2 shadow-2xl shadow-purple-500/20 rotate-1 hover:rotate-0 transition-transform duration-700 ease-out border border-gray-700">
                  <div className="relative rounded-[1.2rem] overflow-hidden bg-gray-800 aspect-[4/3]">
                    <img 
                      src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop" 
                      alt="AI Dashboard Interface" 
                      className="object-cover w-full h-full opacity-90 hover:scale-105 transition-transform duration-1000"
                    />
                    {/* UI Overlay Mockup */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-google-blue flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <span className="text-white font-medium text-sm">Generando escena 4K...</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-gradient-to-r from-google-blue to-purple-500 h-1.5 rounded-full w-[85%] animate-pulse"></div>
                      </div>
                    </div>
                  </div>
               </div>
               
               {/* Floating Badge */}
               <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="bg-green-100 p-2 rounded-lg">
                    <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Estado</p>
                    <p className="text-sm font-bold text-gray-900">Activo: Pro Plan</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Pricing Section (Inserted here for flow) */}
        <div className="max-w-7xl mx-auto px-4 mt-24 mb-12">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900">Oferta Exclusiva</h2>
                <p className="text-gray-500">Máximo valor. Mínimo costo.</p>
            </div>
            <PricingCard onCtaClick={handleCtaClick} />
        </div>

       

        {/* Features Section */}
        <div className="bg-white">
          <Features />
        </div>

        {/* Testimonials Section (New) */}
        <Testimonials />

        {/* FAQ Section */}
        <section className="py-24 px-4 max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 tracking-tight">Preguntas Frecuentes</h2>
          <div className="space-y-4">
            <details className="group bg-gray-50 p-6 rounded-2xl hover:bg-white border border-transparent hover:border-gray-200 cursor-pointer transition-all duration-300">
              <summary className="flex justify-between items-center font-bold text-gray-900 list-none text-lg">
                ¿El pago de $30.000 COP es único?
                <span className="transition-transform duration-300 group-open:rotate-180 text-google-blue">
                  <svg fill="none" height="24" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <p className="text-gray-600 mt-4 text-base leading-relaxed group-open:animate-fade-in pl-1">
                El precio de $30.000 COP (aprox $10 USD) es una tarifa mensual promocional. Sin contratos forzosos, cancela cuando quieras.
              </p>
            </details>
            <details className="group bg-gray-50 p-6 rounded-2xl hover:bg-white border border-transparent hover:border-gray-200 cursor-pointer transition-all duration-300">
              <summary className="flex justify-between items-center font-bold text-gray-900 list-none text-lg">
                ¿Qué incluye el plan profesional?
                <span className="transition-transform duration-300 group-open:rotate-180 text-google-blue">
                  <svg fill="none" height="24" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <p className="text-gray-600 mt-4 text-base leading-relaxed group-open:animate-fade-in pl-1">
                Acceso completo a Gemini 3 Pro (texto), Nano Banana (imágenes), Veo (video) y herramientas de Deep Research. Todo en una sola interfaz.
              </p>
            </details>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-4 text-center relative overflow-hidden bg-black">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">
              Transforma tu flujo de trabajo.
            </h2>
            <p className="text-xl text-gray-300 mb-12 font-light">
              Únete a miles de profesionales que ya están usando Google AI Pro por solo $30.000 COP/mes.
            </p>
            <button 
              onClick={handleCtaClick}
              className="bg-white text-gray-900 font-bold py-5 px-12 rounded-full shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:bg-gray-100 transition-all transform hover:scale-105 text-lg"
            >
              Comenzar Ahora
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;