'use client';

import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, ArrowRight, Clock } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: 'Jornada de Salud Integral para Veteranos 2026',
    excerpt:
      'La asociación organiza una jornada médica gratuita con atención especializada en salud mental, física y odontología para todos los veteranos afiliados y sus familias.',
    category: 'Salud',
    date: '20 Mayo 2026',
    readTime: '5 min',
    image: '/gallery1.png',
  },
  {
    id: 2,
    title: 'Nuevo Beneficio de Educación para Hijos de Veteranos',
    excerpt:
      'Se aprobó la beca académica que cubre hasta el 80% de la matrícula universitaria para hijos de veteranos afiliados, aplicable a universidades convenio en todo el territorio nacional.',
    category: 'Educación',
    date: '15 Mayo 2026',
    readTime: '4 min',
    image: '/gallery2.png',
  },
  {
    id: 3,
    title: 'Asamblea General Ordinaria - Junio 2026',
    excerpt:
      'Se convoca a todos los miembros de la asociación a la asamblea general ordinaria donde se presentarán los balances del año y se elegirán los nuevos miembros de la junta directiva.',
    category: 'Institucional',
    date: '10 Mayo 2026',
    readTime: '3 min',
    image: '/gallery3.png',
  },
  {
    id: 4,
    title: 'Convenio con Clínicas para Atención Prioritaria',
    excerpt:
      'La asociación firmó un convenio con la red de clínicas más importante del país para garantizar atención prioritaria y tarifas especiales para todos los veteranos afiliados y sus beneficiarios.',
    category: 'Salud',
    date: '5 Mayo 2026',
    readTime: '6 min',
    image: '/gallery1.png',
  },
  {
    id: 5,
    title: 'Programa de Vivienda para Veteranos Retirados',
    excerpt:
      'Inició el programa de subsidio habitacional destinado a veteranos retirados que no cuenten con vivienda propia. Se otorgarán 50 subsidios durante el primer semestre del año.',
    category: 'Vivienda',
    date: '1 Mayo 2026',
    readTime: '5 min',
    image: '/gallery2.png',
  },
  {
    id: 6,
    title: 'Homenaje Nacional al Día del Veterano',
    excerpt:
      'El próximo mes se realizará la ceremonia de homenaje nacional a los veteranos de las fuerzas armadas, con la participación de autoridades nacionales e internacionales.',
    category: 'Eventos',
    date: '28 Abril 2026',
    readTime: '4 min',
    image: '/gallery3.png',
  },
  {
    id: 7,
    title: 'Taller de Emprendimiento y Reincorporación Laboral',
    excerpt:
      'Se abre la inscripción para el taller de emprendimiento dirigido a veteranos que desean iniciar su propio negocio o reincorporarse al mercado laboral tras su retiro.',
    category: 'Capacitación',
    date: '22 Abril 2026',
    readTime: '3 min',
    image: '/gallery1.png',
  },
  {
    id: 8,
    title: 'Actualización de Pensiones y Beneficios Legales 2026',
    excerpt:
      'Informamos sobre los últimos cambios en la normativa de pensiones y los nuevos beneficios legales aprobados para los veteranos de las fuerzas armadas de Colombia.',
    category: 'Legal',
    date: '15 Abril 2026',
    readTime: '7 min',
    image: '/gallery2.png',
  },
];

const categoryColors: Record<string, string> = {
  Salud: 'bg-green-100 text-green-700',
  Educación: 'bg-blue-100 text-blue-700',
  Institucional: 'bg-purple-100 text-purple-700',
  Vivienda: 'bg-orange-100 text-orange-700',
  Eventos: 'bg-red-100 text-red-700',
  Capacitación: 'bg-yellow-100 text-yellow-700',
  Legal: 'bg-gray-100 text-gray-700',
};

export default function News() {
  return (
    <section id="noticias" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Mantente Informado
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
            Últimas Noticias
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Entérate de las novedades, eventos y beneficios más importantes para
            nuestra comunidad de veteranos. Mantente siempre informado.
          </p>
        </div>

        {/* News Grid - Max 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {newsItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-navy/5 transition-all duration-300 hover:border-gold/30 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <Badge
                    className={`${categoryColors[item.category] || 'bg-gray-100 text-gray-700'} text-xs font-medium border-0`}
                  >
                    {item.category}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-5 flex-1">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.readTime}
                  </span>
                </div>
                <h3 className="text-base font-bold text-navy mb-2 line-clamp-2 group-hover:text-gold-dark transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {item.excerpt}
                </p>
              </CardContent>

              <CardFooter className="p-5 pt-0">
                <Button
                  variant="ghost"
                  className="text-gold hover:text-gold-dark hover:bg-gold/5 p-0 h-auto font-semibold text-sm"
                >
                  Leer Más
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
