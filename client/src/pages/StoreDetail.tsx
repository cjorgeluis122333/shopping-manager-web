import React, { useState, useEffect } from 'react';
import { useStore, Tienda, Producto, Contacto } from '@/contexts/StoreContext';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Phone, MapPin, Globe, Loader2, ShoppingCart } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

interface StoreDetailProps {
  params: { id: string };
}

export default function StoreDetail({ params }: StoreDetailProps) {
  const { selectedTienda, setSelectedTienda, productos, setProductos } = useStore();
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(true);
  const [contactos, setContactos] = useState<Contacto[]>([]);

  useEffect(() => {
    // Cargar productos de la tienda
    const fetchProductos = async () => {
      try {
        // Mock data por ahora
        const mockProductos: Producto[] = [
          {
            id: 1,
            codigoBarras: '7501001234567',
            nombre: 'Laptop HP',
            categoria: 'Electrónica',
            precioCompra: 1500,
            precioVenta: 2000,
            urlImagen: 'https://images.unsplash.com/photo-1588872657840-790ff3bde4c0?w=300&h=300&fit=crop',
            stockActual: 10,
            stockMinimo: 2,
            createAt: new Date().toISOString(),
            updateAt: new Date().toISOString(),
          },
          {
            id: 2,
            codigoBarras: '7501001234568',
            nombre: 'Mouse Inalámbrico',
            categoria: 'Electrónica',
            precioCompra: 20,
            precioVenta: 35,
            urlImagen: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop',
            stockActual: 50,
            stockMinimo: 10,
            createAt: new Date().toISOString(),
            updateAt: new Date().toISOString(),
          },
          {
            id: 3,
            codigoBarras: '7501001234569',
            nombre: 'Camiseta Básica',
            categoria: 'Ropa',
            precioCompra: 15,
            precioVenta: 30,
            urlImagen: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop',
            stockActual: 100,
            stockMinimo: 20,
            createAt: new Date().toISOString(),
            updateAt: new Date().toISOString(),
          },
        ];
        setProductos(mockProductos);

        // Mock contactos
        const mockContactos: Contacto[] = [
          {
            id: 1,
            nombreVinculo: 'WhatsApp',
            urlVinculo: 'https://wa.me/123456789',
          },
          {
            id: 2,
            nombreVinculo: 'Sitio Web',
            urlVinculo: 'https://tiendacentral.com',
          },
        ];
        setContactos(mockContactos);
      } catch (error) {
        console.error('Error loading products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, [params.id]);

  if (!selectedTienda) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 mb-4">Tienda no encontrada</p>
          <Button onClick={() => setLocation('/')} className="btn-gradient text-white">
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-800/30">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => setLocation('/')}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver
          </button>
        </div>
      </div>

      {/* Store Hero */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={selectedTienda.urlFotoLocal || 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1200&h=400&fit=crop'}
          alt={selectedTienda.nombre}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="container mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{selectedTienda.nombre}</h1>
            <p className="text-slate-300">{selectedTienda.direccion}</p>
          </div>
        </div>
      </section>

      {/* Store Info */}
      <section className="py-8 px-4 border-b border-slate-700/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {selectedTienda.direccion && (
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-400">Ubicación</p>
                    <p className="text-sm text-white">{selectedTienda.direccion}</p>
                  </div>
                </CardContent>
              </Card>
            )}
            {selectedTienda.telefono && (
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4 flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-slate-400">Teléfono</p>
                    <p className="text-sm text-white">{selectedTienda.telefono}</p>
                  </div>
                </CardContent>
              </Card>
            )}
            {contactos.length > 0 && (
              <Card className="bg-slate-800/50 border-slate-700/50">
                <CardContent className="p-4">
                  <p className="text-xs text-slate-400 mb-2">Enlaces</p>
                  <div className="flex gap-2">
                    {contactos.map((contacto) => (
                      <a
                        key={contacto.id}
                        href={contacto.urlVinculo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded hover:bg-blue-500/30 transition-colors"
                      >
                        <Globe className="w-3 h-3" />
                        {contacto.nombreVinculo}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">Productos Disponibles</h2>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
            </div>
          ) : productos.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-400 text-lg">No hay productos disponibles</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {productos.map((producto) => (
                <Card
                  key={producto.id}
                  className="bg-slate-800/50 border-slate-700/50 overflow-hidden hover:border-blue-500/50 transition-all duration-300 group"
                >
                  {/* Product Image */}
                  <div className="relative h-40 overflow-hidden bg-slate-700">
                    <img
                      src={producto.urlImagen || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop'}
                      alt={producto.nombre}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {/* Product Info */}
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-white mb-1 line-clamp-2">{producto.nombre}</h3>
                    <p className="text-xs text-slate-400 mb-3">{producto.categoria}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400">Precio:</span>
                        <span className="text-lg font-bold text-cyan-400">
                          ${producto.precioVenta.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400">Stock:</span>
                        <span className={`text-sm font-semibold ${
                          producto.stockActual > producto.stockMinimo
                            ? 'text-green-400'
                            : 'text-yellow-400'
                        }`}>
                          {producto.stockActual} unidades
                        </span>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                      disabled={producto.stockActual === 0}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {producto.stockActual === 0 ? 'Agotado' : 'Comprar'}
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
