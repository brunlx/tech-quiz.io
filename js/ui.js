const UI = {
    elementos: {},
    estado: {
        perguntas: [],
        nivel: null,
        indiceAtual: 0
    },

    cacheElementos() {
        this.elementos = {
            body: document.body,
            quizList: document.getElementById("quiz-list"),
            progressoAtual: document.getElementById("progresso-atual"),
            progressoTotal: document.getElementById("progresso-total"),
            barraProgresso: document.getElementById("barra-progresso"),
            nivelBadge: document.getElementById("nivel-badge"),
            timerDisplay: document.getElementById("timer-display"),
            btnAnterior: document.getElementById("btn-anterior"),
            btnProxima: document.getElementById("btn-proxima"),
            btnFinalizar: document.getElementById("btn-finalizar"),
            btnVoltar: document.getElementById("btn-voltar"),
            modalResultado: document.getElementById("modal-resultado-overlay"),
            modalContinuar: document.getElementById("modal-continuar-overlay"),
            modalConteudo: document.getElementById("result-content"),
            btnFecharModal: document.getElementById("btn-fechar-modal"),
            btnReiniciar: document.getElementById("btn-reiniciar"),
            btnContinuar: document.getElementById("btn-continuar"),
            btnNovoQuiz: document.getElementById("btn-novo-quiz"),
            tituloQuiz: document.getElementById("quiz-titulo")
        };
    },

    aplicarTemaNivel(nivel) {
        const meta = QuestionBank.getMeta(nivel);
        this.elementos.body.classList.remove("nivel-facil", "nivel-medio", "nivel-dificil");
        this.elementos.body.classList.add(`nivel-${nivel}`);

        if (this.elementos.nivelBadge && meta) {
            this.elementos.nivelBadge.textContent = `${meta.emoji} ${meta.label}`;
            this.elementos.nivelBadge.dataset.nivel = nivel;
        }

        if (this.elementos.tituloQuiz && meta) {
            this.elementos.tituloQuiz.textContent = `Modo ${meta.label}`;
        }
    },

    renderizarQuiz(perguntas, nivel) {
        this.estado.perguntas = perguntas;
        this.estado.nivel = nivel;
        this.estado.indiceAtual = 0;

        const container = this.elementos.quizList;
        container.innerHTML = "";

        perguntas.forEach((pergunta, indice) => {
            const itemEl = document.createElement("article");
            itemEl.classList.add("quiz-item");
            itemEl.id = `quiz-item-${indice}`;
            itemEl.dataset.indice = String(indice);
            itemEl.setAttribute("role", "group");
            itemEl.setAttribute("aria-labelledby", `quiz-item-titulo-${indice}`);

            let html = `
                <header class="quiz-item__cabecalho">
                    <span class="quiz-item__numero">Pergunta ${indice + 1}</span>
                </header>
                <h2 class="quiz-item__titulo" id="quiz-item-titulo-${indice}">
                    ${this.escapeHtml(pergunta.texto)}
                </h2>`;

            if (pergunta.imagem) {
                html += `<img src="${this.escapeHtml(pergunta.imagem)}" alt="${this.escapeHtml(pergunta.imagemAlt || "")}" class="quiz-item__imagem" loading="lazy" decoding="async">`;
            }

            if (pergunta.codigo) {
                html += `<pre class="quiz-item__codigo"><code>${this.escapeHtml(pergunta.codigo)}</code></pre>`;
            }

            if (pergunta.multipla) {
                html += `<p class="quiz-item__multipla">Mais de uma alternativa está correta — marque todas.</p>`;
            }

            html += this.renderizarOpcoes(pergunta, indice);
            itemEl.innerHTML = html;
            container.appendChild(itemEl);
        });

        this.elementos.progressoTotal.textContent = perguntas.length;
        this.mostrarPergunta(0);
        this.atualizarProgresso(perguntas);
    },

    renderizarOpcoes(pergunta, indice) {
        if (pergunta.tipo === "radio" || pergunta.tipo === "checkbox") {
            return this.renderizarListaOpcoes(pergunta, indice, pergunta.tipo);
        }
        if (pergunta.tipo === "number") {
            return `
                <div class="quiz-item__campo-numero">
                    <label for="pergunta-${indice}-input" class="visually-hidden">Sua resposta numérica</label>
                    <input type="number" class="quiz-item__numero" name="pergunta-${indice}"
                        id="pergunta-${indice}-input" min="0" max="9999" placeholder="Digite um número"
                        aria-labelledby="quiz-item-titulo-${indice}">
                </div>`;
        }
        return "";
    },

    renderizarListaOpcoes(pergunta, indice, tipo) {
        let html = `<ul class="quiz-item__opcoes" role="${tipo === "radio" ? "radiogroup" : "group"}">`;
        pergunta.opcoes.forEach((opcao, i) => {
            html += `
                <li class="quiz-item__opcao">
                    <input type="${tipo}" name="pergunta-${indice}" id="pergunta-${indice}-${i}"
                        value="${i}" aria-labelledby="quiz-item-titulo-${indice} label-${indice}-${i}">
                    <label for="pergunta-${indice}-${i}" id="label-${indice}-${i}">${this.escapeHtml(opcao)}</label>
                </li>`;
        });
        html += `</ul>`;
        return html;
    },

    mostrarPergunta(indice) {
        const total = this.estado.perguntas.length;
        const indiceSeguro = Math.max(0, Math.min(indice, total - 1));
        this.estado.indiceAtual = indiceSeguro;

        document.querySelectorAll(".quiz-item").forEach((el, i) => {
            el.classList.toggle("quiz-item--ativa", i === indiceSeguro);
            el.hidden = i !== indiceSeguro;
        });

        const el = this.elementos;
        if (el.btnAnterior) {
            el.btnAnterior.disabled = indiceSeguro === 0;
        }
        if (el.btnProxima) {
            el.btnProxima.hidden = indiceSeguro >= total - 1;
        }
        if (el.btnFinalizar) {
            el.btnFinalizar.hidden = indiceSeguro < total - 1;
        }

        this.atualizarProgresso(this.estado.perguntas);
    },

    perguntaAtualRespondida(pergunta, indice) {
        const resposta = Scoring.obterRespostaUsuario(pergunta, indice);
        if (pergunta.tipo === "checkbox") {
            return resposta.valor && resposta.valor.length > 0;
        }
        return resposta.valor !== null && resposta.valor !== undefined
            && !(typeof resposta.valor === "number" && Number.isNaN(resposta.valor));
    },

    contarRespondidas(perguntas) {
        let respondidas = 0;
        perguntas.forEach((pergunta, indice) => {
            if (this.perguntaAtualRespondida(pergunta, indice)) respondidas++;
        });
        return respondidas;
    },

    atualizarProgresso(perguntas) {
        const respondidas = this.contarRespondidas(perguntas);
        const total = perguntas.length;
        const percentual = total > 0 ? Math.round((respondidas / total) * 100) : 0;

        this.elementos.progressoAtual.textContent = respondidas;
        if (this.elementos.barraProgresso) {
            this.elementos.barraProgresso.style.width = `${percentual}%`;
            this.elementos.barraProgresso.setAttribute("aria-valuenow", String(percentual));
        }
    },

    abrirModal(modalEl) {
        modalEl.classList.add("modal-overlay--ativo");
        modalEl.setAttribute("aria-hidden", "false");
    },

    fecharModal(modalEl) {
        modalEl.classList.remove("modal-overlay--ativo");
        modalEl.setAttribute("aria-hidden", "true");
    },

    async exibirResultado(resultado) {
        const { pontos, detalhes, tempoGasto, nivel, total, salvamento, cloud } = resultado;
        const meta = QuestionBank.getMeta(nivel);
        const mensagem = this.getMensagem(pontos, total);

        let html = `
            <div class="result__resumo">
                <div class="result__pontuacao">${pontos} / ${total}</div>
                <div class="result__mensagem">${mensagem}</div>
                <div class="result__meta">
                    <span class="result__nivel">${meta ? meta.emoji + " " + meta.label : nivel}</span>
                    <span class="result__timer">⏱ ${tempoGasto}</span>
                </div>
            </div>
            <div class="result__detalhes">
                <h3>Revisão das respostas</h3>`;

        detalhes.forEach((detalhe, indice) => {
            const classe = detalhe.acertou ? "result__item--correto" : "result__item--errado";
            const icone = detalhe.acertou ? "✓" : "✗";
            html += `
                <div class="result__item ${classe}">
                    <p class="result__item-pergunta">${icone} ${indice + 1}. ${this.escapeHtml(detalhe.pergunta)}</p>
                    <p class="result__item-resposta">Sua resposta: <strong>${this.escapeHtml(detalhe.respostaUsuario)}</strong></p>`;
            if (!detalhe.acertou) {
                html += `<p class="result__item-resposta">Correto: <strong>${this.escapeHtml(detalhe.respostaCorreta)}</strong></p>`;
            }
            html += `<p class="result__item-explicacao">${detalhe.explicacao}</p></div>`;
        });

        html += `</div>${this.montarAvisosRanking(salvamento, cloud)}`;
        html += `<div id="ranking-slot">${this.htmlCarregandoRanking()}</div>`;

        this.elementos.modalConteudo.innerHTML = html;
        this.abrirModal(this.elementos.modalResultado);
        this.elementos.btnFecharModal.focus();

        await this.preencherRankingSlot("ranking-slot", {
            totalPadrao: total,
            entradaDestaque: salvamento ? salvamento.entrada : null,
            usarGlobal: true
        });
    },

    montarAvisosRanking(salvamento, cloud) {
        const avisos = [];

        if (salvamento && salvamento.ok) {
            avisos.push(`<p class="ranking__sucesso">✓ Partida salva neste dispositivo.</p>`);
        } else if (salvamento && !salvamento.ok) {
            avisos.push(`<p class="ranking__aviso">Não foi possível salvar localmente neste navegador.</p>`);
        }

        if (!RankingCloud.estaAtivo()) {
            avisos.push(`<p class="ranking__aviso ranking__aviso--info">Ranking global: configure o Firebase em <code>js/firebase-config.js</code> para publicar no GitHub Pages.</p>`);
            return avisos.join("");
        }

        if (cloud && cloud.ok) {
            avisos.push(`<p class="ranking__sucesso">✓ Enviado ao ranking global — todos os jogadores veem!</p>`);
        } else if (cloud && cloud.motivo === "sem_apelido") {
            avisos.push(`<p class="ranking__aviso">Defina um apelido na página inicial para entrar no ranking global.</p>`);
        } else if (cloud && cloud.motivo === "erro_rede") {
            avisos.push(`<p class="ranking__aviso">Não foi possível enviar ao ranking global (conexão). Tente de novo mais tarde.</p>`);
        }

        return avisos.join("");
    },

    htmlCarregandoRanking() {
        return `<p class="ranking__carregando">Carregando ranking global…</p>`;
    },

    async preencherRankingSlot(elementoId, opcoes = {}) {
        const slot = document.getElementById(elementoId);
        if (!slot) return;

        const {
            totalPadrao = 12,
            entradaDestaque = null,
            destaqueUltima = false,
            usarGlobal = true
        } = opcoes;

        let rankingLista = [];
        let tituloTop = `Top ${QUIZ_CONFIG.MAX_RANKING} (neste aparelho)`;

        if (usarGlobal && RankingCloud.estaAtivo()) {
            rankingLista = await RankingCloud.buscarTop();
            tituloTop = `Ranking global — top ${QUIZ_CONFIG.RANKING_GLOBAL.MAX_EXIBIR}`;
        }

        if (rankingLista.length === 0 && !usarGlobal) {
            rankingLista = QuizStorage.getRanking();
        }

        if (rankingLista.length === 0 && usarGlobal && RankingCloud.estaAtivo()) {
            slot.innerHTML = this.renderizarBlocoRanking({
                totalPadrao,
                entradaDestaque,
                destaqueUltima,
                rankingLista: [],
                tituloTop,
                somenteGlobal: true
            });
            return;
        }

        if (rankingLista.length === 0) {
            rankingLista = QuizStorage.getRanking();
            tituloTop = `Top ${QUIZ_CONFIG.MAX_RANKING} (neste aparelho)`;
        }

        slot.innerHTML = this.renderizarBlocoRanking({
            totalPadrao,
            entradaDestaque,
            destaqueUltima,
            rankingLista,
            tituloTop,
            somenteGlobal: usarGlobal && RankingCloud.estaAtivo()
        });
    },

    renderizarItemRanking(item, indice, totalPadrao, destaque = false) {
        const total = item.total || totalPadrao || 12;
        const classe = destaque ? "ranking__item ranking__item--destaque" : "ranking__item";
        const posicao = indice !== null ? `<span class="ranking__pos">#${indice + 1}</span>` : "";
        const data = item.data ? `<span class="ranking__data">${QuizStorage.formatarData(item.data)}</span>` : "";
        const apelido = item.apelido
            ? `<span class="ranking__apelido">${this.escapeHtml(item.apelido)}</span>`
            : "";

        return `
            <li class="${classe}">
                ${posicao}
                <span class="ranking__info">
                    ${apelido}
                    <span class="ranking__pontos">${item.pontos}/${total} · ${item.nivelLabel || item.nivel || "—"}</span>
                </span>
                <span class="ranking__tempo">${item.tempo}</span>
                ${data}
            </li>`;
    },

    renderizarBlocoRanking(opcoes = {}) {
        const {
            totalPadrao = 12,
            entradaDestaque = null,
            rankingLista = null,
            destaqueUltima = false,
            tituloTop = `Top ${QUIZ_CONFIG.MAX_RANKING}`,
            somenteGlobal = false
        } = opcoes;

        const ultima = entradaDestaque || (destaqueUltima ? QuizStorage.getUltimaPartida() : null);
        const ranking = rankingLista !== null ? rankingLista : QuizStorage.getRanking();

        if (!ultima && ranking.length === 0) {
            const msg = somenteGlobal
                ? "Ninguém entrou no ranking global ainda. Seja o primeiro!"
                : "Nenhuma pontuação ainda. Jogue uma partida para aparecer aqui!";
            return `<div class="ranking__titulo">Ranking</div><p class="ranking__vazio">${msg}</p>`;
        }

        let html = "";

        if (ultima) {
            html += `
                <div class="ranking__titulo">Sua última partida</div>
                <ul class="ranking__lista">${this.renderizarItemRanking(ultima, null, totalPadrao, true)}</ul>`;
        }

        if (ranking.length > 0) {
            html += `<div class="ranking__titulo ranking__titulo--secundario">${tituloTop}</div><ul class="ranking__lista">`;
            ranking.forEach((item, indice) => {
                html += this.renderizarItemRanking(item, indice, totalPadrao);
            });
            html += `</ul>`;
        }

        return html;
    },

    exibirModalContinuar(metaNivel) {
        const texto = document.getElementById("modal-continuar-texto");
        if (texto && metaNivel) {
            texto.textContent = `Encontramos um quiz ${metaNivel.label} em andamento. Quer retomar de onde parou?`;
        }
        this.abrirModal(this.elementos.modalContinuar);
    },

    fecharModalContinuar() {
        this.fecharModal(this.elementos.modalContinuar);
    },

    carregarRespostasSalvas(respostas, indiceAtual = 0) {
        Object.entries(respostas).forEach(([indice, resposta]) => {
            if (resposta.tipo === "radio") {
                const input = document.querySelector(
                    `input[name="pergunta-${indice}"][value="${resposta.valor}"]`
                );
                if (input) input.checked = true;
            } else if (resposta.tipo === "checkbox") {
                resposta.valores.forEach((valor) => {
                    const input = document.querySelector(
                        `input[name="pergunta-${indice}"][value="${valor}"]`
                    );
                    if (input) input.checked = true;
                });
            } else if (resposta.tipo === "number") {
                const input = document.getElementById(`pergunta-${indice}-input`);
                if (input) input.value = resposta.valor;
            }
        });
        this.mostrarPergunta(indiceAtual);
        this.atualizarProgresso(this.estado.perguntas);
    },

    resetarFormulario() {
        document.getElementById("quiz-form").reset();
        this.mostrarPergunta(0);
        this.atualizarProgresso(this.estado.perguntas);
    },

    getMensagem(pontos, total) {
        const percentual = (pontos / total) * 100;
        if (percentual === 100) return "Perfeito! Você dominou este nível.";
        if (percentual >= 80) return "Excelente desempenho — quase lá no topo!";
        if (percentual >= 60) return "Bom trabalho! Vale revisar os erros.";
        if (percentual >= 40) return "Razoável — um reforço e você sobe de nível.";
        return "Continue estudando e tente outro modo quando se sentir pronto.";
    },

    escapeHtml(texto) {
        const div = document.createElement("div");
        div.textContent = texto;
        return div.innerHTML;
    }
};
