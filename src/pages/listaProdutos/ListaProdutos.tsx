import { use, useEffect, useState } from 'react';
import Card from '../../components/card/Card';
import produtoService from '../../services/produtoService';
import { URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto';
import banner from '../../assets/img/colar-dourado.svg'
import './ListaProdutos.css'
import { Link } from 'react-router-dom';

export default function ListaProdutos() {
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
                    setCarregando(false);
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

            {/*--------------produtos------------------- */}
            <div className="sessoes">
                <nav className="voltar_sessao">
                    <Link to={"/#"}>Início &gt; </Link>
                    <Link to={"#"} className="link_atual">
                        Dourado Clássico{" "}
                    </Link>
                </nav>
            </div>
            <nav className="abas">
                <a href="" className="atual">
                    Todos
                </a>
                <a href="">Colares</a>
                <a href="">Brincos</a>
                <a href="">Anéis</a>
                <a href="">Pulseiras</a>
            </nav>
            {carregando && <p role="status">Carregando jóias...</p>}
            {erro && <p role="alert">{erro}</p>}
            {!carregando && !erro && produtos.length === 0 && (<p>Nenhuma jóia dísponivel no momento.</p>
            )}
            <section className="produtos">

                {produtos.map((produto) => (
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