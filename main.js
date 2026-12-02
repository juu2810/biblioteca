
import { Biblioteca } from "./gerenciamento/biblioteca.js";
import { Leitor } from "./classes/leitor.js";
import { Bibliotecario } from "./classes/bibliotecario.js";

// Criando a biblioteca
const biblioteca = new Biblioteca("Biblioteca Escolar");

// Criando o bibliotecário
const bibliotecario = new Bibliotecario(
    1,
    "Carlos Silva",
    "carlos@email.com",
    "FUNC001"
);

// Cadastrando o bibliotecário
biblioteca.cadastrarUsuario(bibliotecario);

// Criando leitores
const leitor1 = new Leitor(
    2,
    "Julia",
    "julia@email.com",
    "MAT001"
);

const leitor2 = new Leitor(
    3,
    "Mariana",
    "mariana@email.com",
    "MAT002"
);

// Cadastrando leitores
biblioteca.cadastrarUsuario(leitor1);
biblioteca.cadastrarUsuario(leitor2);

// RF01 - Cadastrando livros
const livro1 = biblioteca.cadastrarLivro(
    "9788532530783",
    "O Pequeno Príncipe",
    "HarperCollins",
    "Fantasia",
    bibliotecario
);

const livro2 = biblioteca.cadastrarLivro(
    "9786555521234",
    "Harry Potter",
    "Rocco",
    "Fantasia",
    bibliotecario
);

const livro3 = biblioteca.cadastrarLivro(
    "9788535902772",
    "Dom Casmurro",
    "Companhia das Letras",
    "Romance",
    bibliotecario
);

// RF02 - Cadastrando exemplares
biblioteca.cadastrarExemplar("EX001", livro1.isbn, bibliotecario);
biblioteca.cadastrarExemplar("EX002", livro1.isbn, bibliotecario);

biblioteca.cadastrarExemplar("EX003", livro2.isbn, bibliotecario);
biblioteca.cadastrarExemplar("EX004", livro2.isbn, bibliotecario);

biblioteca.cadastrarExemplar("EX005", livro3.isbn, bibliotecario);

// RF05 e RF06 - Realizando empréstimo
console.log("\n===== REALIZANDO EMPRÉSTIMO =====");

biblioteca.realizarEmprestimo(leitor1, "EX001");

// Verificando disponibilidade
console.log("\nStatus do exemplar EX001:");

console.log(biblioteca.buscarExemplar("EX001").status);

// Tentando emprestar o mesmo exemplar novamente
console.log("\n===== TESTANDO DISPONIBILIDADE =====");

biblioteca.realizarEmprestimo(leitor2, "EX001");

// RF08 - Renovando empréstimo
console.log("\n===== RENOVAÇÃO =====");

biblioteca.renovarEmprestimo(leitor1, "EX001");

// RF09 - Consultando histórico
console.log("\n===== HISTÓRICO DO LEITOR =====");

biblioteca.consultarHistorico(leitor1);

// RF07 - Devolvendo livro
console.log("\n===== DEVOLUÇÃO =====");

biblioteca.devolverLivro(leitor1, "EX001");

// Verificando novo status
console.log("\nStatus após devolução:");

console.log(biblioteca.buscarExemplar("EX001").status);

// RF05 - Novo empréstimo após devolução
console.log("\n===== NOVO EMPRÉSTIMO =====");

biblioteca.realizarEmprestimo(leitor2, "EX001");

// RF10 - Bibliotecário consultando empréstimos
console.log("\n===== CONSULTA DO BIBLIOTECÁRIO =====");

biblioteca.consultarEmprestimos(bibliotecario);

// Listando todos os livros e exemplares
console.log("\n===== ACERVO COMPLETO =====");

biblioteca.listarLivros(bibliotecario);

// Exibindo os dados dos usuários
console.log("\n===== DADOS DOS USUÁRIOS =====");

console.log(leitor1.exibirDados());
console.log(leitor2.exibirDados());
console.log(bibliotecario.exibirDados());

console.log("\n===== SISTEMA FINALIZADO =====");
