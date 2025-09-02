# Micro Frontend Products App

This repository demonstrates a micro frontend architecture with a React container and an Angular micro frontend.

## Projects

- `container`: React-based shell that loads remote micro frontends using Module Federation.
- `angular-mfe`: Angular micro frontend exposed via Module Federation.
- `products-app`: existing React micro frontend for products.

## Running (requires dependencies)

Each project has its own `package.json` with scripts for development and build. Install dependencies and run the start scripts:

```bash
cd container && npm install && npm start
# In a separate terminal
cd angular-mfe && npm install && npm start
# Optionally start products-app if needed
cd .. && npm start
```

## Notes

The container expects the Angular micro frontend to be served from `http://localhost:4201/remoteEntry.js`.
