import { Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Home from './pages/home/Home';
import ListaProdutos from './pages/listaProdutos/ListaProdutos';
import Detproduto from './pages/detProduto/DetProduto';


export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/colecao-dourado" element={<ListaProdutos />} />
        <Route path= "/det-produtos/:id" element={<Detproduto />} />
      </Routes>
      <Footer />
    </>
  )
}