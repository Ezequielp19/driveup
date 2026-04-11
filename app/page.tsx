'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Car, Users, Clock, CheckCircle2, Gauge, Wind, Shield } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const whatsappMessage = encodeURIComponent('Hola! Vengo de la página web de DriveUp y me interesa tomar clases de manejo. Me gustaría recibir más información.');
  const whatsappLink = `https://wa.me/5491154259589?text=${whatsappMessage}`;

  const packages = [
    {
      classes: 4,
      price: '$165.000',
      type: 'Manual',
      pricePerClass: '$41.250/clase',
    },
    {
      classes: 6,
      price: '$232.000',
      type: 'Manual',
      pricePerClass: '$38.667/clase',
      featured: true,
    },
    {
      classes: 8,
      price: '$299.000',
      type: 'Manual',
      pricePerClass: '$37.375/clase',
    },
    {
      classes: 10,
      price: '$364.000',
      type: 'Manual',
      pricePerClass: '$36.400/clase',
    },
    {
      classes: 12,
      price: '$425.000',
      type: 'Manual',
      pricePerClass: '$35.417/clase',
    },
    {
      classes: 6,
      price: '$280.000',
      type: 'Automatico',
      pricePerClass: '$46.667/clase',
      isAutomatic: true,
    },
  ];

  const features = [
    {
      icon: MapPin,
      title: 'Servicio en CABA y PBA',
      description: 'Clases a domicilio o en puntos de encuentro',
    },
    {
      icon: Users,
      title: 'Todos los Niveles',
      description: 'Nos adaptamos a tu necesidad y experiencia',
    },
    {
      icon: Clock,
      title: 'Disponibilidad Inmediata',
      description: 'Flexibilidad de horarios y dias',
    },
    {
      icon: Car,
      title: 'Flota Completa',
      description: 'Autos manuales y automaticos equipados',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1 rounded-full shadow-sm">
              <Image
                src="/logonuevo.png"
                alt="DriveUp Logo"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
            </div>
            <span className="text-xl font-bold text-[#1B4265]">DriveUp</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#servicios" className="text-lg font-medium hover:text-[#FF9500] transition-colors">
              Servicios
            </a>
            <a href="#precios" className="text-lg font-medium hover:text-[#FF9500] transition-colors">
              Precios
            </a>
            <a href="#contacto" className="text-lg font-medium hover:text-[#FF9500] transition-colors">
              Contacto
            </a>
          </nav>
          <Button
            asChild
            className="bg-[#FF9500] hover:bg-[#E68600] text-white font-semibold rounded-full px-6 text-lg"
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </Button>
        </div>
      </header>

      {/* Hero Section - Driving Simulation */}
      <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden">
        {/* Road Animation Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B4265] via-[#2a5a87] to-[#1B4265]">
          {/* Animated road */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#2d2d2d] perspective-[1000px]">
            <div className="absolute inset-0 flex flex-col items-center justify-end overflow-hidden">
              {/* Road markings animation */}
              <div className="road-container w-full max-w-md h-full relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-full">
                  <div className="road-lines animate-road-scroll">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="w-full h-12 bg-white mb-8 rounded"
                        style={{ opacity: 0.9 }}
                      />
                    ))}
                  </div>
                </div>
                {/* Side lines */}
                <div className="absolute left-[10%] w-1 h-full bg-white/30" />
                <div className="absolute right-[10%] w-1 h-full bg-white/30" />
              </div>
            </div>
          </div>
          {/* City silhouette */}
          <div className="absolute bottom-[45%] left-0 right-0 h-32 bg-gradient-to-t from-[#1a1a2e] to-transparent opacity-50" />
          {/* Stars/lights */}
          <div className="absolute top-10 left-[10%] w-2 h-2 bg-white rounded-full animate-pulse" />
          <div className="absolute top-20 left-[30%] w-1 h-1 bg-white rounded-full animate-pulse delay-100" />
          <div className="absolute top-16 right-[20%] w-2 h-2 bg-white rounded-full animate-pulse delay-200" />
          <div className="absolute top-32 right-[35%] w-1 h-1 bg-white rounded-full animate-pulse delay-300" />
        </div>

        {/* Dashboard overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
        
        {/* Steering wheel hint */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-20">
          <div className="w-40 h-40 border-8 border-white rounded-full" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-balance">
              Aprende a Manejar con Confianza
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90 text-pretty">
              Clases puerta a puerta con instructores profesionales calificados. 
              Adaptamos nuestro servicio a tu nivel y necesidades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#FF9500] hover:bg-[#E68600] text-white font-bold rounded-full text-lg px-8 py-6"
              >
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  Contactar por WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-[#FF9500] hover:bg-[#E68600] text-white font-bold rounded-full text-lg px-8 py-6"
              >
                <a href="#precios">
                  Ver Precios
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="servicios" className="w-full py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B4265] mb-4">
              Por que elegir DriveUp?
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Ofrecemos un servicio integral adaptado a tus necesidades
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border hover:shadow-xl transition-all hover:-translate-y-1 bg-white">
                  <CardContent className="pt-6">
                    <div className="w-14 h-14 rounded-full bg-[#FF9500]/10 flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-[#FF9500]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1B4265] mb-2">{feature.title}</h3>
                    <p className="text-foreground/70 text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Car Features Section */}
      <section className="w-full py-16 md:py-24 bg-[#f8f9fa]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B4265] mb-12 text-center">
            Nuestros Vehiculos
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
            {[
              { icon: Shield, label: 'Doble Comando' },
              { icon: Gauge, label: 'Dir. Hidraulica' },
              { icon: Wind, label: 'Aire Acondicionado' },
              { icon: Car, label: 'Manual y Automatico' },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex flex-col items-center p-4 md:p-6 bg-white rounded-xl shadow-sm">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#1B4265] flex items-center justify-center mb-3">
                    <Icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <span className="text-sm md:text-base font-semibold text-[#1B4265] text-center">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="precios" className="w-full py-16 md:py-24 bg-gradient-to-b from-[#1B4265] to-[#0f2942]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Paquetes de Clases
            </h2>
            <p className="text-lg text-white/80">
              Elige el paquete que mejor se adapte a ti
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                  pkg.featured
                    ? 'bg-gradient-to-br from-[#FF9500] to-[#ff7b00] shadow-2xl shadow-[#FF9500]/30'
                    : pkg.isAutomatic
                    ? 'bg-gradient-to-br from-[#2a5a87] to-[#1B4265] border-2 border-[#FF9500]'
                    : 'bg-white'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute top-0 right-0 bg-white text-[#FF9500] px-4 py-1 rounded-bl-xl text-sm font-bold">
                    MAS POPULAR
                  </div>
                )}
                {pkg.isAutomatic && (
                  <div className="absolute top-0 right-0 bg-[#FF9500] text-white px-4 py-1 rounded-bl-xl text-sm font-bold">
                    AUTOMATICO
                  </div>
                )}
                <div className="p-6 md:p-8">
                  <div className={`text-center mb-6 ${pkg.featured ? 'text-white' : pkg.isAutomatic ? 'text-white' : 'text-[#1B4265]'}`}>
                    <div className="text-5xl md:text-6xl font-black mb-2">{pkg.classes}</div>
                    <div className="text-lg opacity-80">Clases {pkg.type}</div>
                  </div>
                  <div className={`text-center mb-6 ${pkg.featured ? 'text-white' : pkg.isAutomatic ? 'text-white' : ''}`}>
                    <div className={`text-3xl md:text-4xl font-bold ${pkg.featured || pkg.isAutomatic ? 'text-white' : 'text-[#FF9500]'}`}>
                      {pkg.price}
                    </div>
                    <div className={`text-sm mt-1 ${pkg.featured || pkg.isAutomatic ? 'text-white/70' : 'text-foreground/60'}`}>
                      {pkg.pricePerClass}
                    </div>
                  </div>
                  <div className={`space-y-3 mb-6 ${pkg.featured || pkg.isAutomatic ? 'text-white/90' : 'text-foreground/80'}`}>
                    {['Clases a domicilio', 'Instructor profesional', 'Auto con doble comando'].map((feature, fidx) => (
                      <div key={fidx} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${pkg.featured || pkg.isAutomatic ? 'text-white' : 'text-[#FF9500]'}`} />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    asChild
                    className={`w-full rounded-full font-bold text-base py-6 ${
                      pkg.featured
                        ? 'bg-white text-[#FF9500] hover:bg-white/90'
                        : 'bg-[#FF9500] hover:bg-[#E68600] text-white'
                    }`}
                  >
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                      Contratar Ahora
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B4265] mb-6">
            Listo para Aprender a Manejar?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-foreground/70">
            Contactanos hoy y reserva tu primera clase. Nuestros instructores estan listos para ayudarte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#FF9500] hover:bg-[#E68600] text-white font-bold rounded-full text-lg px-8 py-6"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                Contactar por WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-[#FF9500] hover:bg-[#E68600] text-white font-bold rounded-full text-lg px-8 py-6"
            >
              <a href="https://www.instagram.com/driveuparg?utm_source=qr&igsh=dDY2cGVkdXFzZXMx" target="_blank" rel="noopener noreferrer">
                Siguenos en Instagram
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="w-full bg-[#1B4265] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-white p-1 rounded-full">
                  <Image
                    src="/logonuevo.png"
                    alt="DriveUp"
                    width={40}
                    height={40}
                    className="h-10 w-auto"
                  />
                </div>
                <span className="text-xl font-bold text-white">DriveUp</span>
              </div>
              <p className="opacity-90">
                Escuela de manejo profesional en Buenos Aires
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Contacto</h4>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 opacity-90 hover:opacity-100 hover:text-[#FF9500] transition-all"
              >
                <span className="text-lg">WhatsApp:</span>
                <span className="font-semibold">+54 9 11 5425-9589</span>
              </a>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Siguenos</h4>
              <a
                href="https://www.instagram.com/driveuparg?utm_source=qr&igsh=dDY2cGVkdXFzZXMx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 opacity-90 hover:opacity-100 hover:text-[#FF9500] transition-all"
              >
                <span className="text-lg">Instagram:</span>
                <span className="font-semibold">@driveuparg</span>
              </a>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8">
            <p className="text-center opacity-80">
              2026 DriveUp Escuela de Manejo. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      <style jsx>{`
        @keyframes road-scroll {
          0% {
            transform: translateY(-50%);
          }
          100% {
            transform: translateY(0%);
          }
        }
        .road-lines {
          animation: road-scroll 2s linear infinite;
        }
      `}</style>
    </div>
  );
}
