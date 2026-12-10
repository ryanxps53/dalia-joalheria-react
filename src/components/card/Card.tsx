import './Card.css'
import { Link } from 'react-router-dom'

type CardProps = {
    id: number;
    imagem: string;
    nome: string;
    precoPorKg: number;
    caminho?: string;
};

export default function Card({
    id,
    imagem,
    nome,
    precoPorKg,
    caminho = '/det-produtos',
}: CardProps) {
    const preco = precoPorKg.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    });

    return (
        <article className="produto">
           <Link to={`${caminho}/${id}`}>
                <img src={imagem} alt={nome} />
                <h3>{nome}</h3>
                <hr />
                <p>{preco}</p>
            </Link>
        </article>
    )


}

