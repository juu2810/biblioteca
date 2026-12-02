
import { Usuario } from "./usuario.js";

export class Leitor extends Usuario {
    constructor(identificador, nome, email, matricula) {
        super(identificador, nome, email);

        this.matricula = matricula;
        this.historico = [];
    }

    adicionarHistorico(emprestimo) {
        this.historico.push(emprestimo);
    }

    consultarHistorico() {
        if (this.historico.length === 0) {
            console.log("Este leitor ainda não possui empréstimos.");
            return;
        }

        console.log(`\nHistórico de ${this.nome}:`);

        this.historico.forEach((emprestimo, index) => {
            console.log(`\nEmpréstimo ${index + 1}:`);
            console.log(emprestimo.exibirDados());
        });
    }

    exibirDados() {
        return `
        ${super.exibirDados()}
        Matrícula: ${this.matricula}`;
    }
}
