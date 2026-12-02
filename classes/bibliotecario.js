
import { Usuario } from "./usuario.js";

export class Bibliotecario extends Usuario {
    constructor(identificador, nome, email, registroFuncional) {
        super(identificador, nome, email);

        this.registroFuncional = registroFuncional;
    }

    exibirDados() {
        return `
        ${super.exibirDados()}
        Registro funcional: ${this.registroFuncional}`;
    }
}
