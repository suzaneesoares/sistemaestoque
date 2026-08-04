import prisma from '@/src/lib/prisma';
import { Produto } from '@/src/models/Produto';

export class ProdutoRepository{
    async salvar(obj) {
        return await prisma.produto.create({
            data: { nome: obj.nome, descricao: obj.descricao, preco: obj.preco, url: obj.url }
        });
    }

    async listarTodos() {
        // CORREÇÃO: Incluindo os estoques na busca de produtos
        const dados = await prisma.produto.findMany({
            include: { estoques: true }
        });

        return dados.map(d => {
            const produto = new Produto(d.nome, d.descricao, d.preco, d.url, d.id);

            // Atrelando o estoque ao produto se existir
            if (d.estoques && d.estoques.length > 0) {
                produto.estoque = d.estoques[0];
            }

            return produto;
        });
    }

    async atualizar(id, obj) {
        return await prisma.produto.update({
            where: { id: Number(id) },
            data: { nome: obj.nome, descricao: obj.descricao, preco: obj.preco, url: obj.url }
        });
    }

    async excluir(id) {
        return await prisma.produto.delete({
            where: { id: Number(id) }
        });
    }
}