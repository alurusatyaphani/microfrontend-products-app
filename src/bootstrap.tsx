// import React from 'react';
// import { createRoot } from 'react-dom/client';
// import App from './App';

// const mount = (el: HTMLElement) => {
//   const root = createRoot(el);
//   root.render(<App />);
// };

// export { mount };

// products-app/src/bootstrap.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import ProductsRoutes from './routes';

export const mount = (el: HTMLElement, { initialPath = '/' } = {}) => {
  const root = ReactDOM.createRoot(el);

  root.render(
    <MemoryRouter initialEntries={[initialPath]}>
      <ProductsRoutes />
    </MemoryRouter>
  );
};






