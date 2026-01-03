import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

interface Tienda {
  id: number;
  nombre: string;
}

export default function Register() {
  const { register, login } = useAuth();
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [rol, setRol] = useState('Trabajador');
  const [idTienda, setIdTienda] = useState('');
  const [tiendas, setTiendas] = useState<Tienda[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingTiendas, setLoadingTiendas] = useState(true);

  useEffect(() => {
    // Cargar tiendas disponibles
    const fetchTiendas = async () => {
      try {
        // Por ahora usamos datos mock ya que el servidor no tiene endpoint para tiendas
        setTiendas([
          { id: 1, nombre: 'Tienda Central' },
          { id: 2, nombre: 'Sucursal Norte' },
        ]);
      } catch (error) {
        toast.error('Error al cargar tiendas');
      } finally {
        setLoadingTiendas(false);
      }
    };

    fetchTiendas();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(username, password, nombreCompleto, rol, parseInt(idTienda));
      toast.success('¡Registro exitoso! Iniciando sesión...');
      
      // Intentar login automático
      try {
        await login(username, password);
        setLocation('/dashboard');
      } catch {
        setLocation('/login');
      }
    } catch (error) {
      toast.error('Error en registro. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
          <CardHeader className="space-y-2">
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Registrarse
            </CardTitle>
            <CardDescription className="text-slate-400">
              Crea tu cuenta en Shopping Manager
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Usuario</label>
                <Input
                  type="text"
                  placeholder="Tu usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Nombre Completo</label>
                <Input
                  type="text"
                  placeholder="Tu nombre completo"
                  value={nombreCompleto}
                  onChange={(e) => setNombreCompleto(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Contraseña</label>
                <Input
                  type="password"
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Tienda</label>
                <Select value={idTienda} onValueChange={setIdTienda}>
                  <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                    <SelectValue placeholder="Selecciona una tienda" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {tiendas.map((tienda) => (
                      <SelectItem key={tienda.id} value={tienda.id.toString()}>
                        {tienda.nombre}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-200">Rol</label>
                <Select value={rol} onValueChange={setRol}>
                  <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="Trabajador">Trabajador</SelectItem>
                    <SelectItem value="Jefe">Jefe</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                disabled={loading || loadingTiendas}
                className="w-full btn-gradient text-white font-semibold"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Registrando...
                  </>
                ) : (
                  'Registrarse'
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-slate-400">
                ¿Ya tienes cuenta?{' '}
                <button
                  onClick={() => setLocation('/login')}
                  className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
                >
                  Inicia sesión aquí
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
