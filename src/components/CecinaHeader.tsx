import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star, Award, Truck } from 'lucide-react';
import exampleImage from 'figma:asset/e4d35256edccb45a29cfe9355e05d9bc8caf0d74.png';

export function CecinaHeader() {
  return (
    <div className="bg-gradient-to-r from-red-800 via-red-700 to-orange-600 text-white py-8 mb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Contenido principal */}
          <div className="space-y-6">
            <div className="space-y-2">
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                Productos Artesanales Mexicanos
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold">
                CECINA FUENTES
              </h1>
              <p className="text-xl text-red-100">
                Sabor Gourmet - Tradición Familiar desde 1965
              </p>
            </div>
            
            <p className="text-red-100 leading-relaxed">
              Especialistas en cecina, longaniza, carne enchilada, zopilote y quesos artesanales. 
              Productos 100% naturales elaborados con las mejores técnicas tradicionales mexicanas.
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                <Star className="h-5 w-5 text-yellow-400" />
                <div>
                  <div className="font-medium">Calidad Premium</div>
                  <div className="text-sm text-red-100">100% Natural</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                <Award className="h-5 w-5 text-yellow-400" />
                <div>
                  <div className="font-medium">Tradición</div>
                  <div className="text-sm text-red-100">Desde 1965</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-white/10 rounded-lg p-3">
                <Truck className="h-5 w-5 text-yellow-400" />
                <div>
                  <div className="font-medium">Envío</div>
                  <div className="text-sm text-red-100">Nacional</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Imagen */}
          <div className="relative">
            <Card className="overflow-hidden shadow-2xl">
              <CardContent className="p-0">
                <img 
                  src={exampleImage} 
                  alt="Cecina Fuentes - Productos Artesanales"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="font-medium">Cecina Premium</div>
                  <div className="text-sm opacity-90">Sabor Gourmet Tradicional</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Productos destacados */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <h3 className="font-medium mb-4 text-center">Nuestros Productos Más Populares</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-medium">Cecina</div>
              <div className="text-sm text-red-100">Desde $499</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-medium">Longaniza</div>
              <div className="text-sm text-red-100">$250</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-medium">Carne Enchilada</div>
              <div className="text-sm text-red-100">$350</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-medium">Zopilote</div>
              <div className="text-sm text-red-100">$150</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-medium">Queso Panela</div>
              <div className="text-sm text-red-100">$200</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-medium">Queso Fresco</div>
              <div className="text-sm text-red-100">$110</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}