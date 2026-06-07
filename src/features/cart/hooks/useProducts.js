import { useState } from 'react';

export function useProducts() {
  const [products, setProducts] = useState([
    { id: '1', nombre: 'Remera Argentina', precio: 3500, stock: 5 },
    { id: '2', nombre: 'Mate Personalizado', precio: 2800, stock: 3 },
    { id: '3', nombre: 'Alfajores x6', precio: 1200, stock: 10 },
  ]);

  const decrementStock = (productId) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p
      )
    );
  };

  const incrementStock = (productId, cantidad = 1) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, stock: p.stock + cantidad } : p
      )
    );
  };

  return { products, decrementStock, incrementStock };
}
