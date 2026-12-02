
export class Livro {
    constructor(isbn, titulo, editora, genero) {
        this.isbn = isbn;
        this.titulo = titulo;
        this.editora = editora;
        this.genero = genero;
        this.exemplares = [];
    }

    adicionarExemplar(exemplar) {
        this.exemplares.push(exemplar);
        console.log(`Exemplar ${exemplar.codigo} adicionado ao livro ${this.titulo}.`);
    }

    listarExemplares() {
        console.log(`\nExemplares do livro: ${this.titulo}`);

        this.exemplares.forEach(exemplar => {
            console.log(
                `Código: ${exemplar.codigo} | Status: ${exemplar.status}`
            );
        });
    }

    exibirDados() {
        return `
        ISBN: ${this.isbn}
        Título: ${this.titulo}
        Editora: ${this.editora}
        Gênero: ${this.genero}
        Quantidade de exemplares: ${this.exemplares.length}`;
    }
}
