import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

// 1. Importá las imágenes de tu producto
import productImage1 from '../assets/producto-vista-1.png';
import productImage2 from '../assets/producto-vista-2.png';
import productImage3 from '../assets/producto-en-uso.png';
import productImage4 from '../assets/producto-vista-3.png';

// import productImageX from 'ruta/a/tu/imagenX.png';
// Agregá más importaciones si tenés más imágenes

const productImages = [productImage1, productImage2, productImage3, productImage4];

function ProductCarousel() {
  return (
    <div className="w-full flex justify-center py-12">
      <Carousel className="w-full max-w-2xl">
        <CarouselContent>
          {productImages.map((imageSrc, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden rounded-lg">
                    <img 
                      src={imageSrc} 
                      alt={`Vista del producto ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-16" />
        <CarouselNext className="mr-16" />
      </Carousel>
    </div>
  );
}

export default ProductCarousel;
