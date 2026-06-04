const RankingCloud = {
    db: null,
    cache: null,
    cacheTime: 0,

    init() {
        if (!FIREBASE_ATIVO || typeof firebase === "undefined") {
            return false;
        }

        try {
            if (!firebase.apps.length) {
                firebase.initializeApp(FIREBASE_CONFIG);
            }
            this.db = firebase.database();
            return true;
        } catch (erro) {
            console.warn("Firebase não inicializado:", erro);
            return false;
        }
    },

    estaAtivo() {
        return Boolean(this.db);
    },

    async enviar(entrada) {
        if (!this.estaAtivo()) {
            return { ok: false, motivo: "nao_configurado" };
        }

        const apelido = QuizStorage.getApelido();
        if (!apelido) {
            return { ok: false, motivo: "sem_apelido" };
        }

        const payload = {
            apelido,
            pontos: entrada.pontos,
            total: entrada.total,
            tempo: entrada.tempo,
            tempoSegundos: QuizStorage.parseTempo(entrada.tempo),
            nivel: entrada.nivel,
            nivelLabel: entrada.nivelLabel || entrada.nivel,
            data: entrada.data
        };

        try {
            await this.db.ref("rankings").push(payload);
            this.cache = null;
            return { ok: true };
        } catch (erro) {
            console.warn("Erro ao enviar ranking global:", erro);
            return { ok: false, motivo: "erro_rede" };
        }
    },

    async buscarTop(limite) {
        const max = limite || QUIZ_CONFIG.RANKING_GLOBAL.MAX_EXIBIR;

        if (!this.estaAtivo()) {
            return [];
        }

        if (this.cache && Date.now() - this.cacheTime < QUIZ_CONFIG.RANKING_GLOBAL.CACHE_MS) {
            return this.cache;
        }

        try {
            const snapshot = await this.db.ref("rankings")
                .orderByChild("pontos")
                .limitToLast(max)
                .once("value");

            const lista = [];
            snapshot.forEach((child) => {
                lista.push({ id: child.key, ...child.val() });
            });

            lista.sort((a, b) => {
                if (b.pontos !== a.pontos) return b.pontos - a.pontos;
                return (a.tempoSegundos || 0) - (b.tempoSegundos || 0);
            });

            this.cache = lista;
            this.cacheTime = Date.now();
            return lista;
        } catch (erro) {
            console.warn("Erro ao buscar ranking global:", erro);
            return [];
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    RankingCloud.init();
});
