const Scoring = {
    obterRespostaUsuario(pergunta, indice) {
        if (pergunta.tipo === "radio") {
            const selecionado = document.querySelector(`input[name="pergunta-${indice}"]:checked`);
            if (!selecionado) {
                return { valor: null, texto: "Não respondida" };
            }
            const valor = parseInt(selecionado.value, 10);
            return { valor, texto: pergunta.opcoes[valor] };
        }

        if (pergunta.tipo === "checkbox") {
            const selecionados = Array.from(
                document.querySelectorAll(`input[name="pergunta-${indice}"]:checked`)
            ).map((el) => parseInt(el.value, 10));

            const texto = selecionados.length > 0
                ? selecionados.map((i) => pergunta.opcoes[i]).join(", ")
                : "Nenhuma selecionada";

            return { valor: selecionados, texto };
        }

        if (pergunta.tipo === "number") {
            const input = document.getElementById(`pergunta-${indice}-input`);
            const valor = input && input.value !== "" ? parseInt(input.value, 10) : null;
            return {
                valor,
                texto: valor !== null && !Number.isNaN(valor) ? String(valor) : "Não informada"
            };
        }

        return { valor: null, texto: "Não respondida" };
    },

    obterRespostaCorreta(pergunta) {
        if (pergunta.tipo === "radio") {
            return pergunta.opcoes[pergunta.respostaCorreta];
        }
        if (pergunta.tipo === "checkbox") {
            return pergunta.respostasCorretas.map((i) => pergunta.opcoes[i]).join(", ");
        }
        if (pergunta.tipo === "number") {
            return String(pergunta.anoCorreto);
        }
        return "";
    },

    verificarAcerto(pergunta, respostaUsuario) {
        if (pergunta.tipo === "radio") {
            return respostaUsuario.valor === pergunta.respostaCorreta;
        }
        if (pergunta.tipo === "checkbox") {
            const corretas = [...pergunta.respostasCorretas].sort((a, b) => a - b);
            const usuario = [...(respostaUsuario.valor || [])].sort((a, b) => a - b);
            return JSON.stringify(corretas) === JSON.stringify(usuario);
        }
        if (pergunta.tipo === "number") {
            return respostaUsuario.valor === pergunta.anoCorreto;
        }
        return false;
    },

    coletarRespostasFormulario(perguntas) {
        const respostas = {};

        perguntas.forEach((pergunta, indice) => {
            const dados = this.obterRespostaUsuario(pergunta, indice);
            if (pergunta.tipo === "radio" && dados.valor !== null) {
                respostas[indice] = { tipo: "radio", valor: String(dados.valor) };
            } else if (pergunta.tipo === "checkbox" && dados.valor && dados.valor.length > 0) {
                respostas[indice] = {
                    tipo: "checkbox",
                    valores: dados.valor.map(String)
                };
            } else if (pergunta.tipo === "number" && dados.valor !== null) {
                respostas[indice] = { tipo: "number", valor: dados.valor };
            }
        });

        return respostas;
    },

    calcularResultado(perguntas) {
        let pontos = 0;
        const detalhes = [];

        perguntas.forEach((pergunta, indice) => {
            const respostaUsuario = this.obterRespostaUsuario(pergunta, indice);
            const acertou = this.verificarAcerto(pergunta, respostaUsuario);
            if (acertou) pontos++;

            detalhes.push({
                pergunta: pergunta.texto,
                acertou,
                respostaUsuario: respostaUsuario.texto,
                respostaCorreta: this.obterRespostaCorreta(pergunta),
                explicacao: pergunta.explicacao
            });
        });

        return { pontos, detalhes };
    }
};
