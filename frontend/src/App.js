import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductsPage } from './pages/ProductsPage/ProductsPage';
import { AllSalesPage } from './components/AllSalesPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { CategoryProductsPage } from './components/CategoryProductsPage';
import { Product } from './pages/Product';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/categories" element={<CatalogPage />} />
            <Route path="/products" element={<ProductsPage />} /> {/* ← ДОБАВЬ ЭТУ СТРОКУ */}
            <Route path="/sales" element={<AllSalesPage />} />
            <Route path="*" element={<NotFoundPage />} />
            <Route path="/category/:categoryId" element={<CategoryProductsPage />} />
            <Route path="/category/:categoryId" element={<CategoryProductsPage />} />
            <Route path="/product/:productId" element={<Product />} />
          </Routes>
        </Layout>
      </Router>
    </Provider>
  );
}

export default App;