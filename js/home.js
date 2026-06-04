const Home = {
    init() {
        this.renderizarNiveis();
        this.configurarApelido();
        this.configurarEventListeners();
        this.atualizarStatusFirebase();
    },

    configurarApelido() {
        const input = document.getElementById("apelido-input");
        if (!input) return;

        input.value = QuizStorage.get(QUIZ_CONFIG.STORAGE_KEYS.APELIDO) || "";
        input.maxLength = QUIZ_CONFIG.RANKING_GLOBAL.APELIDO_MAX;

        const salvar = () => {
            QuizStorage.salvarApelido(input.value);
            this.atualizarStatusFirebase();
        };

        input.addEventListener("change", salvar);
        input.addEventListener("blur", salvar);
    },

    atualizarStatusFirebase() {
        const status = document.getElementById("firebase-status");
        if (!status) return;

        if (!RankingCloud.estaAtivo()) {
            status.textContent = "Ranking global: configure o Firebase para ativar (veja js/firebase-config.example.js).";
            status.className = "firebase-status firebase-status--off";
            return;
        }

        const apelido = QuizStorage.getApelido();
        if (apelido) {
            status.textContent = `Ranking global ativo. Você joga como “${apelido}”.`;
            status.className = "firebase-status firebase-status--on";
        } else {
            status.textContent = "Ranking global ativo — digite um apelido (mín. 2 letras) para aparecer na lista.";
            status.className = "firebase-status firebase-status--warn";
        }
    },

    renderizarNiveis() {
        const container = document.getElementById("nivel-opcoes");
        if (!container) return;

        container.innerHTML = "";

        Object.values(QUIZ_CONFIG.NIVEIS).forEach((nivel) => {
            const card = document.createElement("button");
            card.type = "button";
            card.className = `nivel-card nivel-card--${nivel.id}`;
            card.dataset.nivel = nivel.id;
            card.innerHTML = `
                <span class="nivel-card__emoji" aria-hidden="true">${nivel.emoji}</span>
                <span class="nivel-card__label">${nivel.label}</span>
                <span class="nivel-card__desc">${nivel.descricao}</span>
                <span class="nivel-card__cta">Jogar neste nível</span>`;
            card.addEventListener("click", () => this.iniciarJogo(nivel.id));
            container.appendChild(card);
        });
    },

    iniciarJogo(nivel) {
        QuizStorage.salvarNivel(nivel);
        const url = `${QUIZ_CONFIG.PAGINA_JOGO}?nivel=${encodeURIComponent(nivel)}`;
        window.location.href = url;
    },

    configurarEventListeners() {
        document.getElementById("btn-ranking").addEventListener("click", () => this.abrirRanking());
        document.getElementById("btn-fechar-ranking").addEventListener("click", () => this.fecharRanking());

        const modalOverlay = document.getElementById("modal-ranking-overlay");
        modalOverlay.addEventListener("click", (e) => {
            if (e.target === e.currentTarget) this.fecharRanking();
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") this.fecharRanking();
        });
    },

    async abrirRanking() {
        const lista = document.getElementById("ranking-lista");
        lista.innerHTML = UI.htmlCarregandoRanking();

        const modalOverlay = document.getElementById("modal-ranking-overlay");
        modalOverlay.classList.add("modal-overlay--ativo");
        modalOverlay.setAttribute("aria-hidden", "false");
        document.getElementById("btn-fechar-ranking").focus();

        await UI.preencherRankingSlot("ranking-lista", {
            destaqueUltima: true,
            usarGlobal: true
        });
    },

    fecharRanking() {
        const modalOverlay = document.getElementById("modal-ranking-overlay");
        modalOverlay.classList.remove("modal-overlay--ativo");
        modalOverlay.setAttribute("aria-hidden", "true");
    }
};

document.addEventListener("DOMContentLoaded", () => Home.init());
