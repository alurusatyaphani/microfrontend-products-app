// products-app/src/routes.tsx
// products-app/src/routes.tsx
import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';

const ProductsRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path=":id" element={<ProductDetail />} />
    </Routes>
  );
};

export default ProductsRoutes;

