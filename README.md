# Northstar — Product Explorer

A responsive React + Vite product catalogue built for the Product Explorer assignment.

## Features
- Product data loaded from DummyJSON API
- Responsive navigation with Home, Products and search
- Debounced title search (500 ms)
- Category filtering, including All
- Sort by featured, price and title
- Loading, error, retry and empty states
- `useEffect` fetch lifecycle with `AbortController` cleanup
- `useMemo` for categories and filtered/sorted product results

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. In the terminal run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy (Netlify)
1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Connect GitHub and select this repository.
4. Set build command to `npm run build`.
5. Set publish directory to `dist`.
6. Deploy. Share the resulting public URL for your live demo.

## Assignment notes
- API: `https://dummyjson.com/products?limit=0`
- Debounce hook: `src/hooks/useDebounce.js`
- Fetch lifecycle and optimization: `src/pages/Products.jsx`
