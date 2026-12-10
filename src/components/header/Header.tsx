import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/img/logo_dalia.png'
import perfil from '../../assets/img/perfil.png'
import whatsapp from '../../assets/img/whatsapp3.png'

import './Header.css';

export default function Header() {

    const [termo, setTermo] = useState('');
    const navigate = useNavigate();

    function pesquisar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault();
        const busca = termo.trim();
        navigate(busca ? `/produtos?q=${encodeURIComponent(busca)}` : '/produtos');
    }


    return (
        <header>
            <div className="header_container">
                <Link to="/" aria-label="voltar ao inicio">
                    <img src={logo} alt="logo dalia" className="logo dalia" />
                </Link>



                <form className="box_busca" onSubmit={pesquisar} role="search">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                        {/*!Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.*/}
                        <path d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z" />
                    </svg>

                    <input type="text"
                        placeholder="Buscar joias"
                        value={termo}
                        onChange={(evento) => setTermo(evento.target.value)}

                    />
                </form>
                <nav className="header_txt2">
                    <button>
                        <img src={perfil} alt="usuario" />
                    </button>



                    <a
                        href={`https://wa.me/5511951405949?text=${encodeURIComponent(
                            "Olá! Gostaria de conhecer a loja."
                        )}`}
                        target="_blank"
                    >
                        <img src={whatsapp} className="icone_whatsapp" alt="whatsapp" />
                    </a>



                </nav>
            </div>
        </header>

    )
}