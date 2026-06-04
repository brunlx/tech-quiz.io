const QuestionBank = {
    getNivelFromParam() {
        const params = new URLSearchParams(window.location.search);
        const nivel = (params.get("nivel") || "").toLowerCase();
        return QUIZ_CONFIG.NIVEIS[nivel] ? nivel : null;
    },

    getMeta(nivel) {
        return QUIZ_CONFIG.NIVEIS[nivel] || null;
    },

    getPerguntas(nivel) {
        switch (nivel) {
            case "facil":
                return PERGUNTAS_FACIL;
            case "medio":
                return PERGUNTAS_MEDIO;
            case "dificil":
                return PERGUNTAS_DIFICIL;
            default:
                return [];
        }
    },

    isNivelValido(nivel) {
        return Boolean(QUIZ_CONFIG.NIVEIS[nivel]);
    }
};
