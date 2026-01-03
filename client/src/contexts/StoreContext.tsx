import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Tienda {
  id: number;
  nombre: string;
  telefono?: string;
  direccion?: string;
  urlFotoLocal?: string;
  createAt: string;
  updateAt: string;
}

export interface Producto {
  id: number;
  codigoBarras?: string;
  nombre: string;
  categoria?: string;
  precioCompra: number;
  precioVenta: number;
  urlImagen?: string;
  stockActual: number;
  stockMinimo: number;
  createAt: string;
  updateAt: string;
}

export interface Contacto {
  id: number;
  nombreVinculo: string;
  urlVinculo: string;
}

interface StoreContextType {
  tiendas: Tienda[];
  setTiendas: (tiendas: Tienda[]) => void;
  productos: Producto[];
  setProductos: (productos: Producto[]) => void;
  selectedTienda: Tienda | null;
  setSelectedTienda: (tienda: Tienda | null) => void;
  contactos: Contacto[];
  setContactos: (contactos: Contacto[]) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tiendas, setTiendas] = useState<Tienda[]>([]);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [selectedTienda, setSelectedTienda] = useState<Tienda | null>(null);
  const [contactos, setContactos] = useState<Contacto[]>([]);

  return (
    <StoreContext.Provider
      value={{
        tiendas,
        setTiendas,
        productos,
        setProductos,
        selectedTienda,
        setSelectedTienda,
        contactos,
        setContactos,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore debe ser usado dentro de StoreProvider');
  }
  return context;
};
