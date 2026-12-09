import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom'
import produtoService from '../../services/produtoService'
import { URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto'
import './Detproduto.css'



export default function Detproduto() {
    const { id } = useParams()
    const produtoId = Number(id)
    const [produto, setProduto] = useState<Produto | null>(null);
    const [erro, setErro] = useState('');

    useEffect(() => {
        if (!Number.isInteger(produtoId) || produtoId < 1) return;
        let ativo = true;

        produtoService.buscar(produtoId)
            .then((item) => {
                if (ativo) setProduto(item);
            })
            .catch(() => {
                if (ativo) setErro('Produto não encontrado ou API indisponivel');
            });

        return () => {
            ativo = false;
        };
    },

        [produtoId]);

    if (!Number.isInteger(produtoId) || produtoId < 1) {
        return (
            <main className="container">
                <p>Produto inválido</p>
            </main>
        );
    }
    if (!produto) {
        return (
            <main className="container">
                <p role="status"> {erro || 'Carregando produto...'}</p>
            </main>
        );
    }

   return (
    <main>
        <section className="secao_produto">
            <div className="container_produto header_container">
                <div className="produto_imagem">
                    <img src={`${URL_API}${produto.imagem}`} alt={produto.nome} />
                </div>

                <div className="txt_produtos">
                    <span className="categorias">{produto.categoriasIds}</span>
                    <h1>{produto.nome}</h1>
                    <p>{produto.descricaoLonga}</p>

                    <div className="encomendas">
                        <button>Encomende agora</button>
                        <span>
                            {produto.precoPorKg.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL',
                            })}
                        </span>
                    </div>
                </div>-
            </div>

            <div className="sessoes">
                <nav className="voltar_sessao">
                    <Link to="/">Início &gt;</Link>
                    <Link to="/colecao-dourado">Dourado Clássico &gt;</Link>
                    <a className="link_atual">{produto.nome}</a>
                </nav>
            </div>
        </section>
    </main>
)
}
