# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Folder Structure

📦src
 ┣ 📂app
 ┃ ┗ 📜store.js
 ┣ 📂assets
 ┃ ┣ 📜hero.png
 ┃ ┣ 📜react.svg
 ┃ ┗ 📜vite.svg
 ┣ 📂components
 ┃ ┣ 📜CartItem.jsx
 ┃ ┣ 📜Loader.jsx
 ┃ ┣ 📜Navbar.jsx
 ┃ ┗ 📜ProductCard.jsx
 ┣ 📂context
 ┃ ┗ 📜ThemeContext.jsx
 ┣ 📂features
 ┃ ┣ 📂auth
 ┃ ┃ ┗ 📜authSlice.js
 ┃ ┣ 📂cart
 ┃ ┃ ┗ 📜cartSlice.js
 ┃ ┗ 📂products
 ┃ ┃ ┗ 📜productSlice.js
 ┣ 📂pages
 ┃ ┣ 📜Auth.jsx
 ┃ ┣ 📜Cart.jsx
 ┃ ┣ 📜Home.jsx
 ┃ ┗ 📜ProductDetails.jsx
 ┣ 📜App.css
 ┣ 📜App.jsx
 ┣ 📜index.css
 ┗ 📜main.jsx

## Vercel Link

https://react-cart-app-green.vercel.app/