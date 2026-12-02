
export class Usuario {
    constructor(identificador, nome, email) {
        this.identificador = identificador;
        this.nome = nome;
        this.email = email;
    }

    exibirDados() {
        return `
        Identificador: ${this.identificador}
        Nome: ${this.nome}
        E-mail: ${this.email}`;
    }
}
