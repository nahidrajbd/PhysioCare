import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import CategoryPage from './pages/CategoryPage';
import ProductPage from './pages/ProductPage';
import WhyChooseUs from './pages/WhyChooseUs';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import Disclaimer from './pages/Disclaimer';
import ShippingInfo from './pages/ShippingInfo';
import ReturnPolicy from './pages/ReturnPolicy';
import Sitemap from './pages/Sitemap';
import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { categories } from './data/categories';

// /products/<slug> is shared: the slug is either a category or one
// product. Category slugs and product slugs never collide.
function ProductOrCategory() {
  const { slug } = useParams();
  if (categories.some((category) => category.slug === slug)) {
    return <CategoryPage />;
  }
  return <ProductPage />;
}

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Shared content used by both the browser app and the build time
// server render (src/entry-server.jsx), so prerendered pages carry
// the same content the visitor sees.
export function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductOrCategory />} />
          <Route path="/why-choose-us" element={<WhyChooseUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/shipping-info" element={<ShippingInfo />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/sitemap" element={<Sitemap />} />
        </Routes>
      </Layout>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
