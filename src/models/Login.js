export class Login{
    constructor(name, username, password, id = null) {
        this.id = id;
        this.name = name;
        this.username = username;
        this.password = password;
    }

    validarSenha(senhaDigitada) {
        return this.password === senhaDigitada;
    }
}