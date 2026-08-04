import { Estoque } from '@/src/models/Estoque';

export class EstoqueService{
    constructor(repository) { this.repository = repository; }

    async cadastrar(localizacao, quantidade, id_produto) {
        if (quantidade < 0) throw new Error("A quantidade não pode ser negativa.");
        if (!id_produto) throw new Error("O estoque deve estar vinculado a um produto.");
        return await this.repository.salvar(new Estoque(localizacao, Number(quantidade), Number(id_produto)));
    }

    async listar() { return await this.repository.listarTodos(); }

    async atualizar(id, localizacao, quantidade, id_produto) {
        if (quantidade < 0) throw new Error("A quantidade não pode ser negativa.");
        const estoqueAtualizado = new Estoque(localizacao, Number(quantidade), Number(id_produto), id);
        return await this.repository.atualizar(id, estoqueAtualizado);
    }

    async excluir(id) { return await this.repository.excluir(id); }
}