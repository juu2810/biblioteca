
export class Exemplar {
    constructor(codigo, livro) {
        this.codigo = codigo;
        this.livro = livro;
        this.status = "Disponível";
    }

    emprestar() {
        if (this.status === "Emprestado") {
            console.log("Este exemplar já está emprestado.");
            return false;
        }

        this.status = "Emprestado";
        return true;
    }

    devolver() {
        this.status = "Disponível";
        console.log(`Exemplar ${this.codigo} está disponível novamente.`);
    }

    exibirDados() {
        return `
        Código: ${this.codigo}
        Livro: ${this.livro.titulo}
        Status: ${this.status}`;
    }
}
