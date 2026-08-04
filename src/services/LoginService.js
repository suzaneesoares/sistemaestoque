import { Login } from '@/src/models/Login';

export class LoginService{
    constructor(repository) { this.repository = repository; }

    async autenticar(username, password) {
        const usuario = await this.repository.buscarPorUsername(username);
        if (!usuario || !usuario.validarSenha(password)) {
            throw new Error("Usuário ou senha incorretos.");
        }
        return { name: usuario.name, username: usuario.username };
    }

    async listar() { return await this.repository.listarTodos(); }

    async cadastrar(dados) {
        if (!dados.username || !dados.password) throw new Error("Username e senha são obrigatórios.");
        const novoUsuario = new Login(dados.name, dados.username, dados.password);
        return await this.repository.salvar(novoUsuario);
    }

    async atualizar(id, dados) {
        const usuarioAtualizado = new Login(dados.name, dados.username, dados.password, id);
        return await this.repository.atualizar(id, usuarioAtualizado);
    }

    async excluir(id) { return await this.repository.excluir(id); }
}