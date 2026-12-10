import { Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Home from './pages/home/Home';
import ListaProdutos from './pages/listaProdutos/ListaProdutos';
import Detproduto from './pages/detProduto/DetProduto';
import Busca from './pages/busca/Busca'


export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/colecao-dourado" element={<ListaProdutos />} />
        <Route path="/produtos" element={<Busca />} />
        <Route path="/det-produtos/:id" element={<Detproduto />} />
        <Route path="/det-produtos-home/:id" element={<Detproduto origem="home" />} />

      </Routes>
      <Footer />
    </>
  )
}