import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Store, LogOut, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface Tienda {
  id: number;
  nombre: string;
  telefono?: string;
  direccion?: string;
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [tiendas, setTiendas] = useState<Tienda[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Redirigir si no está autenticado
    if (!user) {
      setLocation('/login');
      return;
    }

    // Cargar tiendas del usuario
    const fetchTiendas = async () => {
      try {
        // Mock data - en producción sería un endpoint real
        const mockTiendas: Tienda[] = [
          {
            id: 1,
            nombre: 'Tienda Central',
            telefono: '123456789',
            direccion: 'Av. Principal 123',
          },
        ];
        setTiendas(mockTiendas);
      } catch (error) {
        toast.error('Error al cargar tiendas');
      } finally {
        setLoading(false);
      }
    };

    fetchTiendas();
  }, [user, setLocation]);

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const handleTiendaClick = (tiendaId: number) => {
    setLocation(`/tienda-admin/${tiendaId}`);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-800/30">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Mi Dashboard</h1>
            <p className="text-slate-400">Bienvenido, {user.username}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="text-red-400 hover:text-red-300 hover:bg-red-950/20"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-white mb-2">Mis Tiendas</h2>
            <p className="text-slate-400">Selecciona una tienda para administrarla</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
            </div>
          ) : tiendas.length === 0 ? (
            <Card className="bg-slate-800/50 border-slate-700/50">
              <CardContent className="p-12 text-center">
                <Store className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">No tienes tiendas</h3>
                <p className="text-slate-400 mb-6">
                  Parece que no estás afiliado a ninguna tienda. Crea una nueva o solicita acceso a una existente.
                </p>
                <Button className="btn-gradient text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Crear Tienda
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tiendas.map((tienda) => (
                <Card
                  key={tienda.id}
                  className="bg-slate-800/50 border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 cursor-pointer group"
                  onClick={() => handleTiendaClick(tienda.id)}
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-white group-hover:text-blue-400 transition-colors">
                      {tienda.nombre}
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      {tienda.direccion}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {tienda.telefono && (
                        <p className="text-sm text-slate-300">
                          <span className="text-slate-500">Teléfono:</span> {tienda.telefono}
                        </p>
                      )}
                      <Button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTiendaClick(tienda.id);
                        }}
                      >
                        Administrar
                      </Button>
                    </div>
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
