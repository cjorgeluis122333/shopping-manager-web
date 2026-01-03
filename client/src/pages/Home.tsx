import React, { useState, useEffect } from 'react';
import { useStore, Tienda } from '@/contexts/StoreContext';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin, Phone, ExternalLink, Loader2 } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export default function Home() {
  const { tiendas, setTiendas, setSelectedTienda } = useStore();
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar tiendas - usando datos mock por ahora
    const fetchTiendas = async () => {
      try {
        // Mock data hasta que el servidor tenga endpoint para tiendas
        const mockTiendas: Tienda[] = [
          {
            id: 1,
            nombre: 'Tienda Central',
            telefono: '123456789',
            direccion: 'Av. Principal 123',
            urlFotoLocal: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=500&h=300&fit=crop',
            createAt: new Date().toISOString(),
            updateAt: new Date().toISOString(),
          },
          {
            id: 2,
            nombre: 'Sucursal Norte',
            telefono: '987654321',
            direccion: 'Av. Norte 456',
            urlFotoLocal: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=300&fit=crop',
            createAt: new Date().toISOString(),
            updateAt: new Date().toISOString(),
          },
        ];
        setTiendas(mockTiendas);
      } catch (error) {
        console.error('Error loading stores:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTiendas();
  }, []);

  const filteredTiendas = tiendas.filter((tienda) =>
    tienda.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tienda.direccion?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleTiendaClick = (tienda: Tienda) => {
    setSelectedTienda(tienda);
    setLocation(`/tienda/${tienda.id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl"></div>
        <div className="container mx-auto relative z-10">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Descubre nuestras <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Tiendas</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto">
              Explora nuestras sucursales y encuentra los mejores productos con los mejores precios
            </p>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 px-4 border-t border-slate-700/50">
        <div className="container mx-auto">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Busca por nombre o ubicación..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 h-12"
            />
          </div>
        </div>
      </section>

      {/* Tiendas Grid */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
            </div>
          ) : filteredTiendas.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-400 text-lg">No se encontraron tiendas</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTiendas.map((tienda) => (
                <Card
                  key={tienda.id}
                  className="bg-slate-800/50 border-slate-700/50 overflow-hidden hover:border-blue-500/50 transition-all duration-300 cursor-pointer group"
                  onClick={() => handleTiendaClick(tienda)}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-slate-700">
                    <img
                      src={tienda.urlFotoLocal || 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=500&h=300&fit=crop'}
                      alt={tienda.nombre}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <CardContent className="p-6">
                    <CardTitle className="text-xl text-white mb-2">{tienda.nombre}</CardTitle>
                    
                    <div className="space-y-3 text-sm text-slate-300">
                      {tienda.direccion && (
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>{tienda.direccion}</span>
                        </div>
                      )}
                      {tienda.telefono && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                          <span>{tienda.telefono}</span>
                        </div>
                      )}
                    </div>

                    <Button
                      className="w-full mt-6 btn-gradient text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTiendaClick(tienda);
                      }}
                    >
                      Ver Productos
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
