import prisma from '@/src/lib/prisma';
import { Login } from '@/src/models/Login';

export class LoginRepository{
    async buscarPorUsername(username) {
        const dado = await prisma.login.findFirst({ where: { username } });
        if (!dado) return null;
        return new Login(dado.name, dado.username, dado.password, dado.id);
    }

    async listarTodos() {
        const dados = await prisma.login.findMany();
        // Não retornamos a senha por segurança ao listar
        return dados.map(d => new Login(d.name, d.username, undefined, d.id));
    }

    async salvar(obj) {
        return await prisma.login.create({
            data: { name: obj.name, username: obj.username, password: obj.password }
        });
    }

    async atualizar(id, obj) {
        return await prisma.login.update({
            where: { id: Number(id) },
            data: { name: obj.name, username: obj.username, password: obj.password }
        });
    }

    async excluir(id) {
        return await prisma.login.delete({
            where: { id: Number(id) }
        });
    }
}