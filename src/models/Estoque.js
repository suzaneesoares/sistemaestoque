export class Estoque{
    constructor(localizacao, quantidade, id_produto, id_estoque = null) {
        this.id_estoque = id_estoque;
        this.localizacao = localizacao;
        this.quantidade = quantidade;
        this.id_produto = id_produto;
    }

    verificarNivelCritico() {
        if (this.quantidade < 10) {
            return "⚠️ Atenção: Estoque baixo!";
        }
        return "✅ Estoque saudável.";
    }
}