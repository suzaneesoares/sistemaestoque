import { Produto } from '@/src/models/Produto';

export class ProdutoService{
    constructor(repository) { this.repository = repository; }

    async cadastrar(nome, descricao, preco, url) {
        if (!nome || preco <= 0) throw new Error("Dados inválidos para o produto.");
        return await this.repository.salvar(new Produto(nome, descricao, Number(preco), url));
    }

    async listar() { return await this.repository.listarTodos(); }

    async atualizar(id, nome, descricao, preco, url) {
        if (!nome || preco <= 0) throw new Error("Dados inválidos para atualizar o produto.");
        const produtoAtualizado = new Produto(nome, descricao, Number(preco), url, id);
        return await this.repository.atualizar(id, produtoAtualizado);
    }

    async excluir(id) { return await this.repository.excluir(id); }
}