import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Card from '../../components/card/Card';
import produtoService from '../../services/produtoService';
import { URL_API } from '../../services/api';
import type { Produto } from '../../types/Produto';
import '../listaProdutos/ListaProdutos.css';
import './Busca.css';

type ProdutoBusca = Produto & {
  origem: 'colecao' | 'home';
};

export default function Busca() {
  const [parametros] = useSearchParams();
  const termoOriginal = (parametros.get('q') ?? '').trim();
  const busca = termoOriginal.toLowerCase();

  const [produtos, setProdutos] = useState<ProdutoBusca[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    let ativo = true;

    async function carregarTodosProdutos() {
      try {
        setCarregando(true);
        setErro('');

        const [dadosColecao, dadosHome] = await Promise.all([
          produtoService.listar(),
          produtoService.listarHome(),
        ]);

        if (ativo) {
          const colecaoFormatada: ProdutoBusca[] = dadosColecao
            .filter((p) => p.ativo)
            .map((p) => ({ ...p, origem: 'colecao' }));

          const homeFormatada: ProdutoBusca[] = dadosHome
            .filter((p) => p.ativo)
            .map((p) => ({ ...p, origem: 'home' }));

          setProdutos([...colecaoFormatada, ...homeFormatada]);
        }
      } catch {
        if (ativo) {
          setErro('Não foi possível carregar as jóias.');
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarTodosProdutos();

    return () => {
      ativo = false;
    };
  }, []);

  const produtosVisiveis = produtos.filter((produto) => {
    if (!busca) return true;
    const texto = `${produto.nome} ${produto.descricaoLonga ?? ''}`.toLowerCase();
    return texto.includes(busca);
  });

  return (
    <main>
      <div className="sessoes">
        <nav className="voltar_sessao">
          <Link to="/" className="link_inicio_busca">Início</Link>
        </nav>
      </div>

      <div className="cabecalho_busca">
        <h1>
          {termoOriginal ? (
            <>Busca: <span>"{termoOriginal}"</span></>
          ) : (
            'Todos os produtos'
          )}
        </h1>
        {!carregando && !erro && (
          <p className="contador_busca">
            {produtosVisiveis.length}{' '}
            {produtosVisiveis.length === 1 ? 'joia encontrada' : 'joias encontradas'}
          </p>
        )}
      </div>

      {carregando && <p className="mensagem_busca" role="status">Carregando jóias...</p>}
      {erro && <p className="mensagem_busca" role="alert">{erro}</p>}

      {!carregando && !erro && produtosVisiveis.length === 0 && (
        <p className="mensagem_busca">Nenhuma jóia encontrada para "{termoOriginal}".</p>
      )}

      <section className="produtos">
        {produtosVisiveis.map((produto) => (
          <Card
            key={`${produto.origem}-${produto.id}`}
            id={produto.id}
            imagem={`${URL_API}${produto.imagem}`}
            nome={produto.nome}
            precoPorKg={produto.precoPorKg}
            caminho={produto.origem === 'home' ? '/det-produtos-home' : undefined}
          />
        ))}
      </section>
    </main>
  );
}