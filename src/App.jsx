import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ItemListContainer from './containers/ItemListContainer';
import ItemDetailContainer from './containers/ItemDetailContainer';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Catálogo principal */}
        <Route path="/" element={<ItemListContainer greeting="Catálogo completo" />} />

        {/* Catálogo filtrado por categoría */}
        <Route path="/categoria/:catId" element={<ItemListContainer />} />

        {/* Detalle de producto */}
        <Route path="/item/:id" element={<ItemDetailContainer />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}





