'use client';

import { Button } from '@/components/ui/button';
import { ChevronDown, Shield, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.png"
          alt="Fondo hero de la asociación"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/80 to-navy-dark/95" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 border border-gold/10 rounded-full" />
        <div className="absolute bottom-32 right-16 w-48 h-48 border border-gold/10 rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-gold/30 rounded-full" />
        <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-gold/20 rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Emblem */}
        <div className="mb-8 animate-fade-in-up">
          <div className="w-28 h-28 md:w-36 md:h-36 mx-auto rounded-full overflow-hidden border-4 border-gold/60 shadow-[0_0_40px_rgba(197,165,90,0.3)]">
            <img
              src="/emblem.png"
              alt="Emblema de la Asociación de Veteranos"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Subtitle */}
        <div className="flex items-center justify-center gap-3 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <Shield className="w-5 h-5 text-gold" />
          <span className="text-gold text-sm md:text-base font-semibold tracking-widest uppercase">
            Honor · Lealtad · Servicio
          </span>
          <Shield className="w-5 h-5 text-gold" />
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Asociación de Veteranos
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-3xl gold-gradient-text font-bold mb-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          Policía Nacional y Ejército Nacional de Colombia
        </h2>

        {/* Description */}
        <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          Honramos y apoyamos a quienes dedicaron su vida al servicio de la patria.
          Unidos por el honor, la dignidad y la solidaridad que nos caracteriza como
          héroes de Colombia.
        </p>

        {/* Stars decoration */}
        <div className="flex items-center justify-center gap-2 mb-10 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} className="w-4 h-4 text-gold fill-gold" />
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <a href="#nosotros">
            <Button
              size="lg"
              className="bg-gold hover:bg-gold-light text-navy-dark font-bold px-8 py-6 text-base shadow-lg shadow-gold/20 transition-all hover:shadow-xl hover:shadow-gold/30"
            >
              Conoce Más
            </Button>
          </a>
          <a href="#contacto">
            <Button
              variant="outline"
              size="lg"
              className="border-gold/50 text-gold hover:bg-gold/10 font-semibold px-8 py-6 text-base transition-all"
            >
              Contáctanos
            </Button>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <a href="#nosotros" className="text-gold/60 hover:text-gold transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  );
}
