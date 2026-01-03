import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Loader2, Plus } from 'lucide-react';

interface Product {
  id: number;
  nombre: string;
  precioVenta: number;
  stockActual: number;
}

interface SalesFormProps {
  products: Product[];
  onSaleSubmit: (saleData: any) => Promise<void>;
}

export const SalesForm: React.FC<SalesFormProps> = ({ products, onSaleSubmit }) => {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [paymentMethod, setPaymentMethod] = useState('efectivo');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const product = products.find((p) => p.id === parseInt(selectedProduct));
      if (!product) {
        toast.error('Producto no válido');
        return;
      }

      if (parseInt(quantity) > product.stockActual) {
        toast.error('Stock insuficiente');
        return;
      }

      await onSaleSubmit({
        productId: product.id,
        quantity: parseInt(quantity),
        paymentMethod,
        total: product.precioVenta * parseInt(quantity),
      });

      setSelectedProduct('');
      setQuantity('1');
      setPaymentMethod('efectivo');
      toast.success('Venta registrada exitosamente');
    } catch (error) {
      toast.error('Error al registrar venta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700/50">
      <CardHeader>
        <CardTitle className="text-white">Nueva Venta</CardTitle>
        <CardDescription className="text-slate-400">
          Registra una venta rápidamente
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200">Producto</label>
            <Select value={selectedProduct} onValueChange={setSelectedProduct}>
              <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                <SelectValue placeholder="Selecciona un producto" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id.toString()}>
                    {product.nombre} - ${product.precioVenta.toFixed(2)} (Stock: {product.stockActual})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">Cantidad</label>
              <Input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">Método de Pago</label>
              <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                <SelectTrigger className="bg-slate-700/50 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="efectivo">Efectivo</SelectItem>
                  <SelectItem value="transferencia">Transferencia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading || !selectedProduct}
            className="w-full bg-green-600 hover:bg-green-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Procesando...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Registrar Venta
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
