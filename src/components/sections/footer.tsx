'use client';

import { Shield, Heart, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-gold/50">
                <img
                  src="/emblem.png"
                  alt="Emblema"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-gold font-bold text-sm leading-tight">
                  ASOC. VETERANOS
                </p>
                <p className="text-white/50 text-xs leading-tight">
                  Colombia
                </p>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Asociación dedicada a honrar y apoyar a los veteranos de la
              Policía Nacional y el Ejército Nacional de Colombia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-bold text-sm mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Enlaces Rápidos
            </h4>
            <ul className="space-y-2">
              {[
                { href: '#inicio', label: 'Inicio' },
                { href: '#nosotros', label: 'Nosotros' },
                { href: '#noticias', label: 'Noticias' },
                { href: '#servicios', label: 'Servicios' },
                { href: '#galeria', label: 'Galería' },
                { href: '#contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gold font-bold text-sm mb-4 flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Servicios
            </h4>
            <ul className="space-y-2">
              {[
                'Salud y Bienestar',
                'Educación y Capacitación',
                'Subsidio de Vivienda',
                'Asesoría Jurídica',
                'Integración Social',
                'Apoyo Económico',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#servicios"
                    className="text-white/50 hover:text-gold transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold font-bold text-sm mb-4 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="tel:3218907254"
                    className="text-white/70 hover:text-gold transition-colors text-sm"
                  >
                    321 890 7254
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contacto@veteranoscolombia.org"
                  className="text-white/70 hover:text-gold transition-colors text-sm break-all"
                >
                  contacto@veteranoscolombia.org
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">
                  Bogotá, D.C., Colombia
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Asociación de Veteranos - Policía Nacional y
              Ejército Nacional de Colombia. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4 text-white/40 text-sm">
              <a href="#" className="hover:text-gold transition-colors">
                Política de Privacidad
              </a>
              <span>|</span>
              <a href="#" className="hover:text-gold transition-colors">
                Términos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
