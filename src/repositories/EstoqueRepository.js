import prisma from '@/src/lib/prisma';
import { Estoque } from '@/src/models/Estoque';

export class EstoqueRepository{
    async salvar(obj) {
        return await prisma.estoque.create({
            data: { localizacao: obj.localizacao, quantidade: obj.quantidade, id_produto: obj.id_produto }
        });
    }

    async listarTodos() {
        const dados = await prisma.estoque.findMany({ include: { produto: true } });
        return dados.map(d => new Estoque(d.localizacao, d.quantidade, d.id_produto, d.id_estoque));
    }

    async atualizar(id, obj) {
        return await prisma.estoque.update({
            where: { id_estoque: Number(id) },
            data: { localizacao: obj.localizacao, quantidade: obj.quantidade, id_produto: obj.id_produto }
        });
    }

    async excluir(id) {
        return await prisma.estoque.delete({
            where: { id_estoque: Number(id) }
        });
    }
}