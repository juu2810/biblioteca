
export class Emprestimo {
    constructor(leitor, exemplar) {
        this.leitor = leitor;
        this.exemplar = exemplar;

        this.dataEmprestimo = new Date();
        this.dataDevolucao = new Date();

        // Prazo inicial de 7 dias
        this.dataDevolucao.setDate(
            this.dataDevolucao.getDate() + 7
        );

        this.status = "Ativo";
    }

    renovar() {
        if (this.status !== "Ativo") {
            console.log("Não é possível renovar um empréstimo encerrado.");
            return false;
        }

        // Acrescenta mais 7 dias ao prazo atual
        this.dataDevolucao.setDate(
            this.dataDevolucao.getDate() + 7
        );

        console.log("Empréstimo renovado com sucesso!");
        console.log(
            "Nova data de devolução:",
            this.dataDevolucao.toLocaleDateString("pt-BR")
        );

        return true;
    }

    devolver() {
        if (this.status !== "Ativo") {
            console.log("Este empréstimo já foi encerrado.");
            return false;
        }

        this.status = "Devolvido";
        this.exemplar.devolver();

        console.log("Devolução realizada com sucesso!");
        return true;
    }

    exibirDados() {
        return `
        Livro: ${this.exemplar.livro.titulo}
        Código do exemplar: ${this.exemplar.codigo}
        Leitor: ${this.leitor.nome}
        Data do empréstimo: ${this.dataEmprestimo.toLocaleDateString("pt-BR")}
        Data prevista de devolução: ${this.dataDevolucao.toLocaleDateString("pt-BR")}
        Status: ${this.status}`;
    }
}
