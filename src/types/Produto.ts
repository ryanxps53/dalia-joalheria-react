export type Produto = {
    id: number;
    nome: string;
    descricaoLonga: string;
    precoPorKg: number;
    ativo: boolean;
    imagem: string;
    categoriasIds: number []
};