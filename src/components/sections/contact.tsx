'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Teléfono',
    value: '321 890 7254',
    href: 'tel:3218907254',
    description: 'Llámanos de lunes a viernes',
  },
  {
    icon: Mail,
    label: 'Correo Electrónico',
    value: 'contacto@veteranoscolombia.org',
    href: 'mailto:contacto@veteranoscolombia.org',
    description: 'Escríbenos en cualquier momento',
  },
  {
    icon: MapPin,
    label: 'Dirección',
    value: 'Armenia, Quindio., Colombia',
    href: '#',
    description: 'Calle 45 # 15-20, Oficina 301',
  },
  {
    icon: Clock,
    label: 'Horario de Atención',
    value: 'Lunes a Viernes',
    href: '#',
    description: '8:00 AM - 5:00 PM',
  },
];

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
  };

  return (
    <section id="contacto" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Estamos Para Ti
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
            Contáctanos
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            No dudes en comunicarte con nosotros. Estamos aquí para escucharte,
            orientarte y brindarte toda la información que necesites sobre nuestros
            servicios y beneficios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-4">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block"
              >
                <Card className="hover:shadow-md hover:border-gold/30 transition-all duration-300 border-gold/10">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-navy" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <p className="font-bold text-navy">{item.value}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/573218907254?text=Hola%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20asociaci%C3%B3n%20de%20veteranos"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="bg-[#25D366]/10 border-[#25D366]/30 hover:bg-[#25D366]/15 transition-all duration-300">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-[#25D366]">WhatsApp Directo</p>
                    <p className="text-sm text-[#25D366]/70">
                      Escríbenos al 321 890 7254
                    </p>
                  </div>
                </CardContent>
              </Card>
            </a>
          </div>

          {/* Contact Form */}
          <Card className="border-gold/10">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-xl font-bold text-navy mb-6">
                Envíanos un Mensaje
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-navy mb-1.5 block">
                      Nombre Completo
                    </label>
                    <Input
                      placeholder="Tu nombre"
                      required
                      className="border-gold/20 focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-navy mb-1.5 block">
                      Teléfono
                    </label>
                    <Input
                      placeholder="Tu teléfono"
                      type="tel"
                      className="border-gold/20 focus:border-gold"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-navy mb-1.5 block">
                    Correo Electrónico
                  </label>
                  <Input
                    placeholder="tu@email.com"
                    type="email"
                    required
                    className="border-gold/20 focus:border-gold"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-navy mb-1.5 block">
                    Asunto
                  </label>
                  <Input
                    placeholder="¿Sobre qué quieres consultar?"
                    required
                    className="border-gold/20 focus:border-gold"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-navy mb-1.5 block">
                    Mensaje
                  </label>
                  <Textarea
                    placeholder="Escribe tu mensaje aquí..."
                    rows={4}
                    required
                    className="border-gold/20 focus:border-gold resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-navy hover:bg-navy-light text-white font-bold py-6 transition-all"
                  disabled={formSubmitted}
                >
                  {formSubmitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2" />
                      Mensaje Enviado
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Mensaje
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
