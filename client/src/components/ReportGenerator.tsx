import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { Loader2, Download, Zap } from 'lucide-react';
import * as XLSX from 'xlsx';

interface SalesData {
  date: string;
  product: string;
  quantity: number;
  price: number;
  total: number;
}

interface ReportGeneratorProps {
  onGenerateReport: (startDate: string, endDate: string) => Promise<SalesData[]>;
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({ onGenerateReport }) => {
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState<SalesData[]>([]);
  const [inflation, setInflation] = useState(0);
  const [showReport, setShowReport] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const data = await onGenerateReport(startDate, endDate);
      setReportData(data);
      setShowReport(true);
      toast.success('Reporte generado exitosamente');
    } catch (error) {
      toast.error('Error al generar reporte');
    } finally {
      setLoading(false);
    }
  };

  const handleExportToExcel = () => {
    if (reportData.length === 0) {
      toast.error('No hay datos para exportar');
      return;
    }

    const ws = XLSX.utils.json_to_sheet(reportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reporte de Ventas');
    XLSX.writeFile(wb, `reporte_ventas_${startDate}_${endDate}.xlsx`);
    toast.success('Reporte exportado a Excel');
  };

  const handleGenerateFakeReport = () => {
    if (reportData.length === 0) {
      toast.error('Primero genera un reporte real');
      return;
    }

    const fakeData = reportData.map((item) => ({
      ...item,
      quantity: Math.ceil(item.quantity * (1 + inflation / 100)),
      total: item.total * (1 + inflation / 100),
    }));

    const ws = XLSX.utils.json_to_sheet(fakeData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Reporte Falso');
    XLSX.writeFile(wb, `reporte_falso_${inflation}pct_${startDate}_${endDate}.xlsx`);
    toast.success(`Reporte falso con ${inflation}% de inflación exportado`);
  };

  return (
    <div className="space-y-6">
      {/* Report Generator Card */}
      <Card className="bg-slate-800/50 border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white">Generar Reporte</CardTitle>
          <CardDescription className="text-slate-400">
            Selecciona el rango de fechas para generar un reporte de ventas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">Fecha Inicio</label>
              <Input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-200">Fecha Fin</label>
              <Input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
          </div>

          <Button
            onClick={handleGenerateReport}
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generando...
              </>
            ) : (
              'Generar Reporte Real'
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Report Display */}
      {showReport && reportData.length > 0 && (
        <Card className="bg-slate-800/50 border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Reporte de Ventas</CardTitle>
            <CardDescription className="text-slate-400">
              {reportData.length} transacciones registradas
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-700/30 rounded-lg p-4">
                <p className="text-xs text-slate-400 mb-1">Total Ventas</p>
                <p className="text-2xl font-bold text-cyan-400">
                  ${reportData.reduce((sum, item) => sum + item.total, 0).toFixed(2)}
                </p>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4">
                <p className="text-xs text-slate-400 mb-1">Unidades Vendidas</p>
                <p className="text-2xl font-bold text-green-400">
                  {reportData.reduce((sum, item) => sum + item.quantity, 0)}
                </p>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-4">
                <p className="text-xs text-slate-400 mb-1">Transacciones</p>
                <p className="text-2xl font-bold text-blue-400">{reportData.length}</p>
              </div>
            </div>

            {/* Export Buttons */}
            <div className="flex gap-2">
              <Button
                onClick={handleExportToExcel}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Exportar a Excel
              </Button>

              <Dialog>
                <DialogTrigger asChild>
                  <Button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white">
                    <Zap className="w-4 h-4 mr-2" />
                    Crear Reporte Falso
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700">
                  <DialogHeader>
                    <DialogTitle className="text-white">Crear Reporte Falso</DialogTitle>
                    <DialogDescription className="text-slate-400">
                      Ajusta el porcentaje de inflación para generar datos modificados
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-200">
                        Inflación: {inflation}%
                      </label>
                      <Slider
                        value={[inflation]}
                        onValueChange={(value) => setInflation(value[0])}
                        min={0}
                        max={200}
                        step={1}
                        className="w-full"
                      />
                      <p className="text-xs text-slate-400">
                        Rango: 0% - 200% (0% = datos reales, 200% = datos triplicados)
                      </p>
                    </div>

                    {/* Preview */}
                    <div className="bg-slate-700/30 rounded-lg p-4 space-y-2">
                      <p className="text-sm font-semibold text-slate-300">Vista Previa:</p>
                      <div className="text-xs text-slate-400 space-y-1">
                        <p>Total Original: ${reportData.reduce((sum, item) => sum + item.total, 0).toFixed(2)}</p>
                        <p>Total Modificado: ${(reportData.reduce((sum, item) => sum + item.total, 0) * (1 + inflation / 100)).toFixed(2)}</p>
                        <p>Diferencia: ${(reportData.reduce((sum, item) => sum + item.total, 0) * (inflation / 100)).toFixed(2)}</p>
                      </div>
                    </div>

                    <Button
                      onClick={handleGenerateFakeReport}
                      className="w-full bg-orange-600 hover:bg-orange-700 text-white"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Exportar Reporte Falso
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-2 px-4 text-slate-300 font-semibold">Fecha</th>
                    <th className="text-left py-2 px-4 text-slate-300 font-semibold">Producto</th>
                    <th className="text-right py-2 px-4 text-slate-300 font-semibold">Cantidad</th>
                    <th className="text-right py-2 px-4 text-slate-300 font-semibold">Precio</th>
                    <th className="text-right py-2 px-4 text-slate-300 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {reportData.map((item, index) => (
                    <tr key={index} className="border-b border-slate-700 hover:bg-slate-700/30">
                      <td className="py-2 px-4 text-slate-300">{item.date}</td>
                      <td className="py-2 px-4 text-white">{item.product}</td>
                      <td className="py-2 px-4 text-right text-slate-300">{item.quantity}</td>
                      <td className="py-2 px-4 text-right text-slate-300">${item.price.toFixed(2)}</td>
                      <td className="py-2 px-4 text-right text-cyan-400 font-semibold">
                        ${item.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
