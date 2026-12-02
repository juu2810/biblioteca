
import { Livro } from "../classes/livro.js";
import { Exemplar } from "../classes/exemplar.js";
import { Leitor } from "../classes/leitor.js";
import { Bibliotecario } from "../classes/bibliotecario.js";
import { Emprestimo } from "../classes/emprestimo.js";

export class Biblioteca {
    constructor(nome) {
        this.nome = nome;
        this.livros = [];
        this.usuarios = [];
        this.emprestimos = [];
    }

    // RF01 - Cadastro de livros
    cadastrarLivro(isbn, titulo, editora, genero, bibliotecario) {
        if (!(bibliotecario instanceof Bibliotecario)) {
            console.log("Apenas bibliotecários podem cadastrar livros.");
            return null;
        }

        if (this.livros.some(livro => livro.isbn === isbn)) {
            console.log("Este ISBN já está cadastrado.");
            return null;
        }

        const livro = new Livro(isbn, titulo, editora, genero);
        this.livros.push(livro);

        console.log(`Livro "${titulo}" cadastrado com sucesso!`);
        return livro;
    }

    // RF02 - Cadastro de exemplares
    cadastrarExemplar(codigo, isbn, bibliotecario) {
        if (!(bibliotecario instanceof Bibliotecario)) {
            console.log("Apenas bibliotecários podem cadastrar exemplares.");
            return null;
        }

        if (this.buscarExemplar(codigo)) {
            console.log("Este código de exemplar já está cadastrado.");
            return null;
        }

        const livro = this.livros.find(livro => livro.isbn === isbn);

        if (!livro) {
            console.log("Livro não encontrado.");
            return null;
        }

        const exemplar = new Exemplar(codigo, livro);

        livro.adicionarExemplar(exemplar);

        console.log("Exemplar cadastrado com sucesso!");
        return exemplar;
    }

    // RF03 e RF04 - Cadastro de usuários
    cadastrarUsuario(usuario) {
        if (
            !(usuario instanceof Leitor) &&
            !(usuario instanceof Bibliotecario)
        ) {
            console.log("Tipo de usuário inválido.");
            return false;
        }

        const existe = this.usuarios.some(
            u => u.identificador === usuario.identificador
        );

        if (existe) {
            console.log("Identificador já cadastrado.");
            return false;
        }

        this.usuarios.push(usuario);

        console.log(`${usuario.nome} cadastrado com sucesso!`);
        return true;
    }

    // Localizar exemplar pelo código
    buscarExemplar(codigo) {
        for (const livro of this.livros) {
            const exemplar = livro.exemplares.find(
                item => item.codigo === codigo
            );

            if (exemplar) {
                return exemplar;
            }
        }

        return null;
    }

    // RF05 e RF06 - Realizar empréstimo
    realizarEmprestimo(leitor, codigoExemplar) {
        if (!(leitor instanceof Leitor) ||
            !this.usuarios.includes(leitor)) {
            console.log("Leitor não cadastrado.");
            return null;
        }

        const exemplar = this.buscarExemplar(codigoExemplar);

        if (!exemplar) {
            console.log("Exemplar não encontrado.");
            return null;
        }

        if (!exemplar.emprestar()) {
            return null;
        }

        const emprestimo = new Emprestimo(leitor, exemplar);

        this.emprestimos.push(emprestimo);
        leitor.adicionarHistorico(emprestimo);

        console.log("Empréstimo realizado com sucesso!");

        return emprestimo;
    }

    // RF07 - Devolução
    devolverLivro(leitor, codigoExemplar) {
        const emprestimo = this.emprestimos.find(item =>
            item.leitor === leitor &&
            item.exemplar.codigo === codigoExemplar &&
            item.status === "Ativo"
        );

        if (!emprestimo) {
            console.log("Empréstimo ativo não encontrado para este leitor.");
            return false;
        }

        return emprestimo.devolver();
    }

    // RF08 - Renovação
    renovarEmprestimo(leitor, codigoExemplar) {
        const emprestimo = this.emprestimos.find(item =>
            item.leitor === leitor &&
            item.exemplar.codigo === codigoExemplar &&
            item.status === "Ativo"
        );

        if (!emprestimo) {
            console.log("Empréstimo ativo não encontrado.");
            return false;
        }

        return emprestimo.renovar();
    }

    // RF09 - Consultar histórico
    consultarHistorico(leitor) {
        if (!(leitor instanceof Leitor) ||
            !this.usuarios.includes(leitor)) {
            console.log("Leitor não cadastrado.");
            return;
        }

        leitor.consultarHistorico();
    }

    // RF10 - Consultar empréstimos dos usuários
    consultarEmprestimos(bibliotecario) {
        if (!(bibliotecario instanceof Bibliotecario) ||
            !this.usuarios.includes(bibliotecario)) {
            console.log("Apenas bibliotecários cadastrados podem consultar.");
            return;
        }

        console.log("\n===== EMPRÉSTIMOS DA BIBLIOTECA =====");

        if (this.emprestimos.length === 0) {
            console.log("Nenhum empréstimo registrado.");
            return;
        }

        this.emprestimos.forEach((emprestimo, index) => {
            console.log(`\nEmpréstimo ${index + 1}`);
            console.log(emprestimo.exibirDados());
        });
    }

    // Listar todos os livros
    listarLivros(bibliotecario) {
        if (!(bibliotecario instanceof Bibliotecario) ||
            !this.usuarios.includes(bibliotecario)) {
            console.log("Apenas bibliotecários cadastrados podem listar os livros.");
            return;
        }

        console.log("\n===== ACERVO DA BIBLIOTECA =====");

        this.livros.forEach(livro => {
            console.log(livro.exibirDados());
            livro.listarExemplares();
        });
    }
}
