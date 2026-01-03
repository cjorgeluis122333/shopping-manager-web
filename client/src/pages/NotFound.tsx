import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="text-center space-y-6">
        <AlertCircle className="w-20 h-20 text-red-400 mx-auto" />
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white">404</h1>
          <p className="text-xl text-slate-300">Página no encontrada</p>
          <p className="text-slate-400">La página que buscas no existe o ha sido movida.</p>
        </div>
        <Button
          onClick={() => setLocation('/')}
          className="btn-gradient text-white"
        >
          Volver al inicio
        </Button>
      </div>
    </div>
  );
}
