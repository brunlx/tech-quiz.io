const Game = {
    nivel: null,
    perguntas: [],

    init() {
        this.nivel = QuestionBank.getNivelFromParam() || QuizStorage.carregarNivel();

        if (!this.nivel || !QuestionBank.isNivelValido(this.nivel)) {
            window.location.href = QUIZ_CONFIG.PAGINA_INICIAL;
            return;
        }

        this.perguntas = QuestionBank.getPerguntas(this.nivel);
        QuizStorage.salvarNivel(this.nivel);

        UI.cacheElementos();
        UI.aplicarTemaNivel(this.nivel);
        UI.renderizarQuiz(this.perguntas, this.nivel);
        this.configurarEventListeners();
        this.verificarProgressoSalvo();
    },

    configurarEventListeners() {
        const el = UI.elementos;

        el.btnAnterior.addEventListener("click", () => {
            UI.mostrarPergunta(UI.estado.indiceAtual - 1);
        });

        el.btnProxima.addEventListener("click", () => {
            UI.mostrarPergunta(UI.estado.indiceAtual + 1);
        });

        el.btnFinalizar.addEventListener("click", () => this.finalizarQuiz());
        el.btnVoltar.addEventListener("click", () => {
            window.location.href = QUIZ_CONFIG.PAGINA_INICIAL;
        });
        el.btnFecharModal.addEventListener("click", () => UI.fecharModal(el.modalResultado));
        el.btnReiniciar.addEventListener("click", () => this.reiniciarQuiz());
        el.btnContinuar.addEventListener("click", () => this.continuarProgresso());
        el.btnNovoQuiz.addEventListener("click", () => this.iniciarNovoQuiz());

        const aoResponder = () => {
            this.salvarProgressoAtual();
            UI.atualizarProgresso(this.perguntas);
        };

        el.quizList.addEventListener("change", (event) => {
            if (event.target.matches("input, select, textarea")) {
                aoResponder();
            }
        });

        el.modalResultado.addEventListener("click", (e) => {
            if (e.target === e.currentTarget) UI.fecharModal(el.modalResultado);
        });

        el.modalContinuar.addEventListener("click", (e) => {
            if (e.target === e.currentTarget) UI.fecharModalContinuar();
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                UI.fecharModal(el.modalResultado);
                UI.fecharModalContinuar();
            }
            if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
            if (e.key === "ArrowRight" && UI.estado.indiceAtual < this.perguntas.length - 1) {
                UI.mostrarPergunta(UI.estado.indiceAtual + 1);
            }
            if (e.key === "ArrowLeft" && UI.estado.indiceAtual > 0) {
                UI.mostrarPergunta(UI.estado.indiceAtual - 1);
            }
        });
    },

    verificarProgressoSalvo() {
        const salvo = QuizStorage.carregarProgresso();
        if (salvo && salvo.nivel === this.nivel) {
            UI.exibirModalContinuar(QuestionBank.getMeta(this.nivel));
        } else {
            Timer.iniciar(UI.elementos.timerDisplay);
        }
    },

    salvarProgressoAtual() {
        const respostas = Scoring.coletarRespostasFormulario(this.perguntas);
        QuizStorage.salvarProgresso(respostas, this.nivel, UI.estado.indiceAtual);
    },

    continuarProgresso() {
        const salvo = QuizStorage.carregarProgresso();
        if (salvo && salvo.nivel === this.nivel) {
            UI.carregarRespostasSalvas(salvo.respostas, salvo.indiceAtual || 0);
            UI.fecharModalContinuar();
            const elapsed = Date.now() - salvo.timestamp;
            Timer.iniciar(UI.elementos.timerDisplay, Math.max(0, elapsed));
        } else {
            UI.fecharModalContinuar();
            Timer.iniciar(UI.elementos.timerDisplay);
        }
    },

    iniciarNovoQuiz() {
        QuizStorage.limparProgresso();
        UI.fecharModalContinuar();
        UI.resetarFormulario();
        Timer.iniciar(UI.elementos.timerDisplay);
    },

    async finalizarQuiz() {
        const tempoGasto = Timer.parar();
        const { pontos, detalhes } = Scoring.calcularResultado(this.perguntas);
        const total = this.perguntas.length;

        const salvamento = QuizStorage.salvarRanking(pontos, tempoGasto, this.nivel, total);
        QuizStorage.limparProgresso();

        let cloud = { ok: false, motivo: "nao_configurado" };
        if (RankingCloud.estaAtivo()) {
            cloud = await RankingCloud.enviar(salvamento.entrada);
        }

        await UI.exibirResultado({
            pontos,
            detalhes,
            tempoGasto,
            nivel: this.nivel,
            total,
            salvamento,
            cloud
        });
    },

    reiniciarQuiz() {
        UI.fecharModal(UI.elementos.modalResultado);
        UI.resetarFormulario();
        Timer.resetar();
        Timer.iniciar(UI.elementos.timerDisplay);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
};

document.addEventListener("DOMContentLoaded", () => Game.init());
