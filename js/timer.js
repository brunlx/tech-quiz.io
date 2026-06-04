const Timer = {
    inicio: null,
    intervalo: null,
    displayEl: null,

    iniciar(displayEl, elapsedMs = 0) {
        this.displayEl = displayEl || this.displayEl;
        this.inicio = Date.now() - elapsedMs;
        this.atualizarTitulo();
        this.intervalo = setInterval(() => this.atualizarTitulo(), 1000);
    },

    atualizarTitulo() {
        const texto = this.formatarDecorrido();
        document.title = `Quiz — ${texto}`;
        if (this.displayEl) {
            this.displayEl.textContent = texto;
        }
    },

    formatarDecorrido() {
        const decorrido = Math.floor((Date.now() - this.inicio) / 1000);
        const min = Math.floor(decorrido / 60);
        const seg = decorrido % 60;
        return `${String(min).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;
    },

    parar() {
        clearInterval(this.intervalo);
        const decorrido = Math.floor((Date.now() - this.inicio) / 1000);
        const min = Math.floor(decorrido / 60);
        const seg = decorrido % 60;
        return `${min}m ${seg}s`;
    },

    resetar() {
        clearInterval(this.intervalo);
        this.inicio = null;
        this.intervalo = null;
        document.title = "Quiz de Tecnologia";
        if (this.displayEl) {
            this.displayEl.textContent = "00:00";
        }
    }
};
