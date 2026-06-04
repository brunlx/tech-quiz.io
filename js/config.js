const QUIZ_CONFIG = {
    STORAGE_KEYS: {
        PROGRESS: "quiz_tech_progresso_v2",
        RANKING: "quiz_tech_ranking_v2",
        ULTIMA_PARTIDA: "quiz_tech_ultima_partida",
        APELIDO: "quiz_tech_apelido",
        NIVEL: "quiz_tech_nivel"
    },
    EXPIRATION_DAYS: 7,
    MAX_RANKING: 10,
    RANKING_GLOBAL: {
        MAX_EXIBIR: 50,
        CACHE_MS: 30000,
        APELIDO_MIN: 2,
        APELIDO_MAX: 16
    },
    PAGINA_INICIAL: "index.html",
    PAGINA_JOGO: "Jogo.html",
    NIVEIS: {
        facil: {
            id: "facil",
            label: "Fácil",
            descricao: "Conceitos básicos de hardware, software e internet.",
            emoji: "🌱"
        },
        medio: {
            id: "medio",
            label: "Médio",
            descricao: "Redes, segurança e ferramentas do dia a dia.",
            emoji: "⚡"
        },
        dificil: {
            id: "dificil",
            label: "Difícil",
            descricao: "Pentest, protocolos e cenários avançados.",
            emoji: "🔥"
        }
    }
};
