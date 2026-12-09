import imgBanner from '../../assets/img/banner.svg'
import './Home.css'
import colarprata from '../../assets/img/Produtos/colarprata.jpg'
import brincosazul from '../../assets/img/Produtos/brincosprata.jpg'
import colarpontodeluz from '../../assets/img/Produtos/colarlongodeprata.jpg'
import colarflocos from '../../assets/img/Produtos/colarflocodeneve.jpg'
import aneldecoracao from '../../assets/img/Produtos/aneldecoraçaocravejado.jpg'
import { Link } from 'react-router-dom'

export default function Home() {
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
                        Promoções <span>da Dália!</span>
                    </h2>
                    <hr />
                </div>
                {/* ------------------produtos----------------------- */}
                <div className="container_produtos">
                    <div className="produtos_home">
                        <a href="#">
                            <img src={colarprata} alt="colar de prata" />
                        </a>
                        <h3>Colar pérola lunar</h3>
                        <span className="preco_antigo">R$ 189,99</span>
                        <span className="preco_novo">R$ 119,99</span>
                    </div>
                    <div className="produtos_home">
                        <a href="#">
                            <img
                                src={brincosazul}
                                alt="brincos de perola azul"
                            />
                        </a>
                        <h3>Brincos pérola azul</h3>
                        <span className="preco_antigo">R$ 99,99</span>
                        <span className="preco_novo">R$ 69,99</span>
                    </div>
                    <div className="produtos_home">
                        <a href="#">
                            <img src={colarpontodeluz} alt="colar ponto de luz" />
                        </a>
                        <h3>Colar ponto de luz</h3>
                        <span className="preco_antigo">R$ 119,99</span>
                        <span className="preco_novo">R$ 79,99</span>
                    </div>
                    <div className="produtos_home">
                        <a href="#">
                            <img
                                src={colarflocos}
                                alt="colar flocos de neve"
                            />
                        </a>
                        <h3>Colar flocos de neve</h3>
                        <span className="preco_antigo">R$ 149,99</span>
                        <span className="preco_novo">R$ 119,99</span>
                    </div>
                    <div className="produtos_home">
                        <a href="#">
                            <img
                                src={aneldecoracao}
                                alt="anel coração cravejado"
                            />
                        </a>
                        <h3>Anel coração cravejado</h3>
                        <span className="preco_antigo">R$ 119,99</span>
                        <span className="preco_novo">R$ 89,99</span>
                    </div>
                </div>
            </section>
        </main>

    )
}