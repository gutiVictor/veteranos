'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Gift, Users, CreditCard } from 'lucide-react';

const donationWays = [
  {
    icon: Heart,
    title: 'Donación Voluntaria',
    description:
      'Contribuye con el monto que desees para apoyar los programas de bienestar de los veteranos. Cada aporte, por pequeño que sea, marca la diferencia en la vida de quienes sirvieron a la patria.',
  },
  {
    icon: Gift,
    title: 'Donación en Especie',
    description:
      'Puedes donar alimentos, medicamentos, ropa y elementos de aseo que serán distribuidos entre los veteranos más necesitados de nuestra asociación.',
  },
  {
    icon: Users,
    title: 'Voluntariado',
    description:
      'Únete como voluntario y aporta tu tiempo, talento y energía a nuestras actividades. Organizamos jornadas médicas, eventos deportivos y actividades de integración social.',
  },
  {
    icon: CreditCard,
    title: 'Aporte Mensual',
    description:
      'Conviértete en amigo permanente de la asociación con un aporte mensual que nos permita planificar y sostener nuestros programas de apoyo a largo plazo.',
  },
];

export default function Donations() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Apoya Nuestra Causa
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
            Donaciones
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Tu generosidad transforma vidas. Con tu apoyo, podemos seguir brindando
            asistencia integral a los veteranos que dedicaron sus mejores años al
            servicio de Colombia. Cada contribución cuenta.
          </p>
        </div>

        {/* Donation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {donationWays.map((way) => (
            <Card
              key={way.title}
              className="group border border-gold/10 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5 transition-all duration-300"
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gold/10 group-hover:bg-gold/20 flex items-center justify-center transition-colors">
                    <way.icon className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy mb-2">{way.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {way.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-navy rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            ¿Quieres hacer una donación?
          </h3>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Contáctanos por WhatsApp y te informaremos cómo puedes contribuir.
            Tu apoyo es invaluable para nuestra comunidad de veteranos.
          </p>
          <a
            href="https://wa.me/573218907254?text=Hola%2C%20me%20gustar%C3%ADa%20informaci%C3%B3n%20sobre%20c%C3%B3mo%20realizar%20una%20donaci%C3%B3n"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold px-8 py-6 text-base shadow-lg"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Donar por WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
