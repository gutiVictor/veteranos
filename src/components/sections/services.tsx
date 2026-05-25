'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  HeartPulse,
  GraduationCap,
  Home,
  Scale,
  Users,
  HandHeart,
} from 'lucide-react';

const services = [
  {
    icon: HeartPulse,
    title: 'Salud y Bienestar',
    description:
      'Acceso a jornadas médicas gratuitas, convenios con clínicas y hospitales para atención prioritaria, programas de salud mental y apoyo psicológico para veteranos y sus familias.',
  },
  {
    icon: GraduationCap,
    title: 'Educación y Capacitación',
    description:
      'Becas académicas para hijos de veteranos, talleres de formación profesional, cursos de emprendimiento y programas de reincorporación laboral para facilitar la transición a la vida civil.',
  },
  {
    icon: Home,
    title: 'Subsidio de Vivienda',
    description:
      'Programas de subsidio habitacional para veteranos retirados que no cuenten con vivienda propia, así como asesoría en trámites de adquisición y mejoramiento de hogar.',
  },
  {
    icon: Scale,
    title: 'Asesoría Jurídica',
    description:
      'Asistencia legal gratuita en trámites de pensiones, reconocimientos, derechos laborales y militares. Defensa de los derechos de los veteranos ante instancias administrativas y judiciales.',
  },
  {
    icon: Users,
    title: 'Integración Social',
    description:
      'Actividades recreativas, culturales y deportivas que fortalecen los lazos de fraternidad entre los veteranos. Eventos de integración familiar y celebraciones conmemorativas.',
  },
  {
    icon: HandHeart,
    title: 'Apoyo Económico',
    description:
      'Fondo de auxilio económico para veteranos en situación de vulnerabilidad, ayudas para gastos médicos, funerarios y de emergencia. Microcréditos para emprendimientos.',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 md:py-28 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Lo Que Ofrecemos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
            Nuestros Servicios
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6 rounded-full" />
          <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Brindamos un conjunto integral de servicios diseñados para mejorar la
            calidad de vida de nuestros veteranos y sus familias, porque su
            bienestar es nuestra prioridad.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group bg-white/5 border-white/10 hover:bg-white/10 hover:border-gold/30 transition-all duration-300 backdrop-blur-sm"
            >
              <CardContent className="p-6 md:p-8">
                <div className="w-14 h-14 rounded-xl bg-gold/10 group-hover:bg-gold/20 flex items-center justify-center mb-5 transition-colors">
                  <service.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold-light transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
