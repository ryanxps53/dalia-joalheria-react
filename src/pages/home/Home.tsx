import imgBanner from '../../assets/img/banner.svg'
import './Home.css'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Card from '../../components/card/Card'
import { URL_API } from '../../services/api'
import type { Produto } from '../../types/Produto'

export default function Home() {
    const [produtosHome, setProdutosHome] = useState<Produto[]>([]);

    useEffect(() => {
        fetch(`${URL_API}/produtosHome`)
            .then((resposta) => resposta.json())
            .then((dados) => setProdutosHome(dados));
    }, []);



    return (
        <main>
            <section className="banner_home">
                <img src={imgBanner} alt="Joias douradas da Dália em destaque" />
                <div className="texto_banner">
                    <h1>
                        Detalhes que fazem você <span className="destaque">brilhar.</span>
                    </h1>
                    <p>
                        Joias que realçam sua beleza e tornam cada momento ainda mais especial.
                        Brilhe com elegância e personalidade.
                    </p>
                    <Link to={"colecao-dourado"} className="botao_colecao">
                        Dourado Clássico
                    </Link>
                </div>
            </section>
            <section className="novidades">
                <div className="container_txtnovidades">
                    <h2>
                        {" "}
                        Promoções da Dália!
                    </h2>
                    <hr />
                </div>
                {/* ------------------produtos----------------------- */}


                <section className="produtos_home">
                    {produtosHome.map((produto) => (
                        <Card
                            key={produto.id}
                            id={produto.id}
                            imagem={`${URL_API}${produto.imagem}`}
                            nome={produto.nome}
                            caminho="/det-produtos-home"
                            precoPorKg={produto.precoPorKg}
                        />
                    ))}
                </section>





            </section>


        </main >

    )
}