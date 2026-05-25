'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Heart, Award } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Misión',
    description:
      'Promover el bienestar integral de los veteranos de la Policía Nacional y el Ejército Nacional de Colombia, brindando apoyo social, jurídico y económico, fortaleciendo los lazos de fraternidad y garantizando el reconocimiento que merecen quienes dedicaron su vida al servicio de la patria.',
  },
  {
    icon: Eye,
    title: 'Visión',
    description:
      'Ser la asociación líder en la defensa de los derechos y el bienestar de los veteranos de las fuerzas armadas de Colombia, reconocida por su excelencia en la gestión social, su compromiso con la dignidad de sus afiliados y su contribución al desarrollo del país.',
  },
  {
    icon: Heart,
    title: 'Valores',
    description:
      'Nos guiamos por los principios de honor, lealtad, solidaridad, respeto y transparencia. Estos valores, forjados en el servicio a la nación, son el pilar fundamental de nuestra organización y orientan cada una de nuestras acciones en beneficio de la comunidad de veteranos.',
  },
  {
    icon: Award,
    title: 'Historia',
    description:
      'Nuestra asociación nació de la necesidad de unir a los hombres y mujeres que con valentía sirvieron a Colombia. A lo largo de los años, hemos trabajado incansablemente para garantizar que ningún veterano sea olvidado, construyendo una red de apoyo que honra su sacrificio y entrega.',
  },
];

export default function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Quiénes Somos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
            Nuestra Asociación
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
            Somos una organización dedicada a honrar, apoyar y velar por los derechos
            de los veteranos de la Policía Nacional y el Ejército Nacional de Colombia.
            Nuestro compromiso es garantizar que cada héroe reciba el reconocimiento y
            la asistencia que merece tras su servicio a la patria.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {values.map((item) => (
            <Card
              key={item.title}
              className="group border border-gold/10 bg-white hover:shadow-xl hover:shadow-gold/5 transition-all duration-300 hover:border-gold/30"
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center transition-colors">
                    <item.icon className="w-7 h-7 text-navy group-hover:text-gold transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: '500+', label: 'Veteranos Afiliados' },
            { number: '15+', label: 'Años de Servicio' },
            { number: '50+', label: 'Eventos Anuales' },
            { number: '100%', label: 'Compromiso' },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-xl bg-navy text-white">
              <p className="text-3xl md:text-4xl font-bold text-gold mb-1">
                {stat.number}
              </p>
              <p className="text-white/70 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
