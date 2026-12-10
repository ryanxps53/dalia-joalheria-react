import { useEffect, useState } from 'react';
import Card from '../../components/card/Card';
import produtoService from '../../services/produtoService';
import { URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto';
import banner from '../../assets/img/colar-dourado.svg'
import './ListaProdutos.css'
import { Link } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';


export default function ListaProdutos() {
        const [parametros] = useSearchParams();
        const busca = (parametros.get('q') ?? '').trim().toLowerCase();
        const categoria = Number(parametros.get('categoria'));
        const [produtos, setProdutos] = useState<Produto[]>([]);
        const [carregando, setCarregando] = useState(true);
        const [erro, setErro] = useState('');


        useEffect(() => {
            let ativo = true;

            produtoService.listar()
                .then((dados) => {
                    if (ativo) {
                        setProdutos(dados.filter((produto) => produto.ativo));
                    }
                })
                .catch(() => {
                    if (ativo) {
                        setErro('Não foi possível carregar as jóias.');
                    }
                })
                .finally(() => {
                    if (ativo) {
                        setCarregando(false)
                    }
                });

            return () => {
                ativo = false;
            };
        }, []);

        const produtosVisiveis = produtos.filter((produto) => {
            const texto = `${produto.nome}`.toLowerCase();
            const combinaBusca = !busca || texto.includes(busca);
            const combinaCategoria = !categoria || produto.categoriaIds.includes(categoria);
            return combinaBusca && combinaCategoria;
        });



        return (
            <main>
                <div className="banner">
                    <img src={banner} alt="COLEÇÃO DOURADO CLÁSSICO" />
                    <div className="container_banner">
                        <div className="txt_banner">
                            <span>coleção</span>
                            <h1>Dourado Clássico</h1>
                            <p>
                                O brilho atemporal do dourado em peças que traduzem elegância,
                                feminilidade e sofisticação.
                            </p>
                        </div>
                    </div>
                </div>

                               <div className="sessoes">
                    <nav className="voltar_sessao">
                        <Link to="/">Início &gt; </Link>
                        <Link to="." className="link_atual">Dourado Clássico</Link>
                    </nav>
                </div>

                <nav className="abas">
                    <Link to="." className={!categoria ? 'atual' : ''}>Todos</Link>
                    <Link to="?categoria=1" className={categoria === 1 ? 'atual' : ''}>Colares</Link>
                    <Link to="?categoria=2" className={categoria === 2 ? 'atual' : ''}>Brincos</Link>
                    <Link to="?categoria=3" className={categoria === 3 ? 'atual' : ''}>Anéis</Link>
                    <Link to="?categoria=4" className={categoria === 4 ? 'atual' : ''}>Pulseiras</Link>
                </nav>

                {carregando && <p role="status">Carregando jóias...</p>}
                {erro && <p role="alert">{erro}</p>}
                {busca && <p className="filtro_ativo">Busca: <strong>{busca}</strong></p>}
                {!carregando && !erro && produtosVisiveis.length === 0 && (
                    <p>Nenhuma jóia encontrada.</p>
                )}

                <section className="produtos">
                    {produtosVisiveis.map((produto) => (
                        <Card
                            key={produto.id}
                            id={produto.id}
                            imagem={`${URL_API}${produto.imagem}`}
                            nome={produto.nome}
                            precoPorKg={produto.precoPorKg}
                        />
                    ))}
                </section>
            </main>



        );
    }