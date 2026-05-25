'use client';

import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    src: '/gallery1.png',
    alt: 'Reunión de veteranos en la sede de la asociación',
    caption: 'Reunión Mensual de Veteranos',
  },
  {
    src: '/gallery2.png',
    alt: 'Ceremonia de reconocimiento a veteranos destacados',
    caption: 'Ceremonia de Reconocimiento',
  },
  {
    src: '/gallery3.png',
    alt: 'Jornada de apoyo social para la comunidad de veteranos',
    caption: 'Jornada de Apoyo Social',
  },
  {
    src: '/gallery1.png',
    alt: 'Asamblea general de la asociación de veteranos',
    caption: 'Asamblea General 2025',
  },
  {
    src: '/gallery2.png',
    alt: 'Homenaje a los héroes de la patria',
    caption: 'Homenaje a los Héroes',
  },
  {
    src: '/gallery3.png',
    alt: 'Actividad deportiva y recreativa para veteranos',
    caption: 'Actividad Deportiva',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="galeria" className="py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold font-semibold text-sm tracking-widest uppercase">
            Nuestros Momentos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mt-3 mb-4">
            Galería
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Revive los momentos más memorables de nuestra asociación. Cada imagen
            cuenta una historia de hermandad, servicio y compromiso con Colombia.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <p className="text-white font-semibold text-sm md:text-base">
                    {image.caption}
                  </p>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog
          open={selectedImage !== null}
          onOpenChange={() => setSelectedImage(null)}
        >
          <DialogContent className="max-w-4xl p-0 bg-black/95 border-white/10 overflow-hidden">
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-10 text-white hover:bg-white/10 rounded-full"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-6 h-6" />
              </Button>
              {selectedImage !== null && (
                <div className="p-2">
                  <img
                    src={galleryImages[selectedImage].src}
                    alt={galleryImages[selectedImage].alt}
                    className="w-full h-auto rounded-lg"
                  />
                  <p className="text-center text-white/80 mt-4 text-sm">
                    {galleryImages[selectedImage].caption}
                  </p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
