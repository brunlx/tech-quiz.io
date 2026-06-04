const QuizStorage = {
    LEGACY_KEYS: {
        RANKING: "quiz_tech_ranking"
    },

    get(chave) {
        try {
            const dados = localStorage.getItem(chave);
            return dados ? JSON.parse(dados) : null;
        } catch (erro) {
            console.warn("Erro ao ler storage:", erro);
            return null;
        }
    },

    set(chave, dados) {
        try {
            localStorage.setItem(chave, JSON.stringify(dados));
            return true;
        } catch (erro) {
            console.warn("Erro ao salvar storage:", erro);
            return false;
        }
    },

    remove(chave) {
        try {
            localStorage.removeItem(chave);
        } catch (erro) {
            console.warn("Erro ao remover storage:", erro);
        }
    },

    normalizarListaRanking(dados) {
        if (Array.isArray(dados)) {
            return dados.filter((item) => item && typeof item.pontos === "number");
        }
        return [];
    },

    migrarRankingLegado() {
        const atual = this.get(QUIZ_CONFIG.STORAGE_KEYS.RANKING);
        if (this.normalizarListaRanking(atual).length > 0) {
            return this.normalizarListaRanking(atual);
        }

        const legado = this.get(this.LEGACY_KEYS.RANKING);
        const lista = this.normalizarListaRanking(legado);
        if (lista.length > 0) {
            this.set(QUIZ_CONFIG.STORAGE_KEYS.RANKING, lista);
        }
        return lista;
    },

    getRanking() {
        return this.migrarRankingLegado();
    },

    getUltimaPartida() {
        return this.get(QUIZ_CONFIG.STORAGE_KEYS.ULTIMA_PARTIDA);
    },

    sanitizarApelido(texto) {
        return String(texto || "")
            .trim()
            .replace(/\s+/g, " ")
            .slice(0, QUIZ_CONFIG.RANKING_GLOBAL.APELIDO_MAX);
    },

    getApelido() {
        const apelido = this.sanitizarApelido(this.get(QUIZ_CONFIG.STORAGE_KEYS.APELIDO));
        if (apelido.length < QUIZ_CONFIG.RANKING_GLOBAL.APELIDO_MIN) {
            return "";
        }
        return apelido;
    },

    salvarApelido(texto) {
        const apelido = this.sanitizarApelido(texto);
        if (apelido.length < QUIZ_CONFIG.RANKING_GLOBAL.APELIDO_MIN) {
            this.remove(QUIZ_CONFIG.STORAGE_KEYS.APELIDO);
            return "";
        }
        this.set(QUIZ_CONFIG.STORAGE_KEYS.APELIDO, apelido);
        return apelido;
    },

    salvarNivel(nivel) {
        this.set(QUIZ_CONFIG.STORAGE_KEYS.NIVEL, nivel);
    },

    carregarNivel() {
        return this.get(QUIZ_CONFIG.STORAGE_KEYS.NIVEL);
    },

    salvarProgresso(respostas, nivel, indiceAtual = 0) {
        this.set(QUIZ_CONFIG.STORAGE_KEYS.PROGRESS, {
            respostas,
            nivel,
            indiceAtual,
            timestamp: Date.now()
        });
    },

    carregarProgresso() {
        const dados = this.get(QUIZ_CONFIG.STORAGE_KEYS.PROGRESS);
        if (!dados) return null;

        const diasPassados = (Date.now() - dados.timestamp) / (1000 * 60 * 60 * 24);
        if (diasPassados > QUIZ_CONFIG.EXPIRATION_DAYS) {
            this.limparProgresso();
            return null;
        }

        if (!dados.nivel || !QUIZ_CONFIG.NIVEIS[dados.nivel]) {
            this.limparProgresso();
            return null;
        }

        if (!dados.respostas || Object.keys(dados.respostas).length === 0) {
            return null;
        }

        return dados;
    },

    limparProgresso() {
        this.remove(QUIZ_CONFIG.STORAGE_KEYS.PROGRESS);
    },

    criarEntradaRanking(pontos, tempo, nivel, totalPerguntas) {
        const meta = typeof QuestionBank !== "undefined" ? QuestionBank.getMeta(nivel) : null;
        const apelido = this.getApelido();
        return {
            id: Date.now(),
            pontos,
            total: totalPerguntas,
            tempo,
            nivel,
            nivelLabel: meta ? meta.label : nivel,
            apelido: apelido || null,
            data: new Date().toISOString()
        };
    },

    salvarRanking(pontos, tempo, nivel, totalPerguntas) {
        const entrada = this.criarEntradaRanking(pontos, tempo, nivel, totalPerguntas);
        const ranking = [...this.getRanking(), entrada];

        ranking.sort((a, b) => {
            if (b.pontos !== a.pontos) return b.pontos - a.pontos;
            return this.parseTempo(a.tempo) - this.parseTempo(b.tempo);
        });

        const top = ranking.slice(0, QUIZ_CONFIG.MAX_RANKING);
        const okRanking = this.set(QUIZ_CONFIG.STORAGE_KEYS.RANKING, top);
        const okUltima = this.set(QUIZ_CONFIG.STORAGE_KEYS.ULTIMA_PARTIDA, entrada);

        return {
            ok: okRanking && okUltima,
            entrada,
            ranking: top
        };
    },

    parseTempo(tempoStr) {
        const match = String(tempoStr).match(/(\d+)m\s*(\d+)s/);
        if (match) {
            return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
        }
        return Infinity;
    },

    formatarData(dataStr) {
        const data = new Date(dataStr);
        return data.toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
    }
};
