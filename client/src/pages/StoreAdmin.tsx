import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, ShoppingCart, Package, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';
import { SalesForm } from '@/components/SalesForm';
import { InventoryManager } from '@/components/InventoryManager';
import { ReportGenerator } from '@/components/ReportGenerator';

interface Product {
  id: number;
  nombre: string;
  precioVenta: number;
  stockActual: number;
  categoria?: string;
  precioCompra: number;
  stockMinimo: number;
}

interface TabType {
  id: string;
  label: string;
  icon: React.ReactNode;
  requiredRole?: string;
}

export default function StoreAdmin({ params }: { params: { id: string } }) {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('ventas');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Redirigir si no está autenticado
  if (!user) {
    setLocation('/login');
    return null;
  }

  useEffect(() => {
    // Cargar productos de la tienda
    const fetchProducts = async () => {
      try {
        // Mock data por ahora
        const mockProducts: Product[] = [
          {
            id: 1,
            nombre: 'Laptop HP',
            categoria: 'Electrónica',
            precioCompra: 1500,
            precioVenta: 2000,
            stockActual: 10,
            stockMinimo: 2,
          },
          {
            id: 2,
            nombre: 'Mouse Inalámbrico',
            categoria: 'Electrónica',
            precioCompra: 20,
            precioVenta: 35,
            stockActual: 50,
            stockMinimo: 10,
          },
        ];
        setProducts(mockProducts);
      } catch (error) {
        toast.error('Error al cargar productos');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const isJefe = user.roles.some((role) => role.includes('Jefe'));

  const handleSaleSubmit = async (saleData: any) => {
    try {
      // Aquí iría la llamada al API
      console.log('Venta registrada:', saleData);
    } catch (error) {
      throw error;
    }
  };

  const handleAddProduct = async (productData: any) => {
    try {
      // Aquí iría la llamada al API
      console.log('Producto agregado:', productData);
    } catch (error) {
      throw error;
    }
  };

  const handleUpdateProduct = async (productId: number, productData: any) => {
    try {
      // Aquí iría la llamada al API
      console.log('Producto actualizado:', productId, productData);
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    try {
      // Aquí iría la llamada al API
      console.log('Producto eliminado:', productId);
    } catch (error) {
      throw error;
    }
  };

  const handleGenerateReport = async (startDate: string, endDate: string) => {
    try {
      // Mock data para reportes
      return [
        {
          date: '2024-01-15',
          product: 'Laptop HP',
          quantity: 2,
          price: 2000,
          total: 4000,
        },
        {
          date: '2024-01-16',
          product: 'Mouse Inalámbrico',
          quantity: 5,
          price: 35,
          total: 175,
        },
      ];
    } catch (error) {
      throw error;
    }
  };

  const tabs: TabType[] = [
    {
      id: 'ventas',
      label: 'Procesar Ventas',
      icon: <ShoppingCart className="w-4 h-4" />,
    },
    {
      id: 'inventario',
      label: 'Inventario',
      icon: <Package className="w-4 h-4" />,
      requiredRole: 'Jefe',
    },
    {
      id: 'reportes',
      label: 'Reportes',
      icon: <BarChart3 className="w-4 h-4" />,
      requiredRole: 'Jefe',
    },
  ];

  const visibleTabs = tabs.filter((tab) => !tab.requiredRole || (isJefe && tab.requiredRole === 'Jefe'));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="border-b border-slate-700/50 bg-slate-800/30">
        <div className="container mx-auto px-4 py-4">
          <button
            onClick={() => setLocation('/dashboard')}
            className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver al Dashboard
          </button>
          <h1 className="text-2xl font-bold text-white">Administración de Tienda</h1>
          <p className="text-slate-400">Tienda ID: {params.id}</p>
        </div>
      </div>

      {/* Content */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-slate-800/50 border border-slate-700/50">
              {visibleTabs.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex items-center gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                >
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Ventas Tab */}
            <TabsContent value="ventas" className="space-y-4">
              <SalesForm products={products} onSaleSubmit={handleSaleSubmit} />
            </TabsContent>

            {/* Inventario Tab */}
            {isJefe && (
              <TabsContent value="inventario" className="space-y-4">
                <InventoryManager
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                />
              </TabsContent>
            )}

            {/* Reportes Tab */}
            {isJefe && (
              <TabsContent value="reportes" className="space-y-4">
                <ReportGenerator onGenerateReport={handleGenerateReport} />
              </TabsContent>
            )}
          </Tabs>
        </div>
      </section>
    </div>
  );
}
