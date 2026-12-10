import { api } from './api';
import type { Produto } from '../types/Produto';

const produtoService = {
    async listar(): Promise<Produto[]>{
        const resposta = await api.get<Produto[]>('/produtos')
        return resposta.data
    },

    async buscar (id: number): Promise<Produto>{
        const resposta = await api.get<Produto>(`/Produtos/${id}`);
        return resposta.data
    },

    async listarHome(): Promise<Produto[]>{
        const resposta = await api.get<Produto[]>('/produtosHome')
        return resposta.data
    },

    async buscarHome (id: number): Promise<Produto>{
        const resposta = await api.get<Produto>(`/produtosHome/${id}`);
        return resposta.data
    }
};

export default produtoService;