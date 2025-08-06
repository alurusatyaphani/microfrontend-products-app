import { useParams } from 'react-router-dom';
import React from 'react';

const ProductDetail = () => {
  const { id } = useParams();
  return <div>Product ID: {id}</div>;
};

export default ProductDetail;