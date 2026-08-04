export class Produto{
    constructor(nome, descricao, preco, url, id = null) {
        this.id = id;
        this.nome = nome;
        this.descricao = descricao;
        this.preco = preco;
        this.url = url;
    }

    formatarPrecoParaReal() {
        return `R$ ${this.preco.toFixed(2).replace('.', ',')}`;
    }
}