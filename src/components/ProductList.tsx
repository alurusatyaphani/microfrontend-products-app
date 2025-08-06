import React from 'react';
import { useNavigate } from 'react-router-dom';
// const ProductList = () => {
//   return <div>🛍️ Product List from Products App</div>;
// };

// export default ProductList;

const ProductList = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h3>Products List</h3>
      <button onClick={() => navigate('/1')}>Go to Product 1</button>
    </div>
  );
};

export default ProductList;

