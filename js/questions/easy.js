const PERGUNTAS_FACIL = [
    {
        id: 1,
        tipo: "radio",
        texto: "Qual componente é o “cérebro” do computador, responsável por executar instruções?",
        opcoes: ["Placa de vídeo", "Processador (CPU)", "Memória RAM", "SSD"],
        respostaCorreta: 1,
        explicacao: "A CPU busca, decodifica e executa instruções dos programas. GPU e RAM ajudam, mas quem “roda” o algoritmo é o processador."
    },
    {
        id: 2,
        tipo: "radio",
        texto: "Entre estes dispositivos de armazenamento, qual costuma ser o mais rápido no uso cotidiano?",
        opcoes: ["Disquete", "DVD-ROM", "HD mecânico (HDD)", "SSD"],
        respostaCorreta: 3,
        explicacao: "SSDs usam memória flash, sem partes móveis, e entregam leitura/gravação bem mais rápida que HDDs e mídias ópticas antigas."
    },
    {
        id: 3,
        tipo: "radio",
        texto: "Qual linguagem estrutura o conteúdo desta página no navegador?",
        opcoes: ["Python", "HTML", "SQL", "C++"],
        respostaCorreta: 1,
        explicacao: "HTML (HyperText Markup Language) define títulos, parágrafos, links e a estrutura visual básica de sites."
    },
    {
        id: 4,
        tipo: "checkbox",
        texto: "Marque apenas o que são sistemas de banco de dados:",
        multipla: true,
        opcoes: ["MySQL", "JavaScript", "PostgreSQL", "Photoshop"],
        respostasCorretas: [0, 2],
        explicacao: "MySQL e PostgreSQL são SGBDs. JavaScript é linguagem de programação; Photoshop é software de edição de imagem."
    },
    {
        id: 5,
        tipo: "radio",
        texto: "Em qual base numérica cada dígito pode ser apenas 0 ou 1?",
        opcoes: ["Decimal", "Hexadecimal", "Binária", "Octal"],
        respostaCorreta: 2,
        explicacao: "O binário é a linguagem nativa do hardware: transistores ligados (1) ou desligados (0)."
    },
    {
        id: 6,
        tipo: "radio",
        texto: "Qual sistema operacional está presente na maioria dos smartphones do mundo?",
        opcoes: ["Windows", "macOS", "Android", "FreeBSD"],
        respostaCorreta: 2,
        explicacao: "Android domina o mercado mobile global, rodando em bilhões de aparelhos de diferentes fabricantes."
    },
    {
        id: 7,
        tipo: "radio",
        texto: "O que significa a sigla CPU?",
        opcoes: [
            "Central Processing Unit",
            "Computer Power Utility",
            "Core Program Upload",
            "Cached Processing User"
        ],
        respostaCorreta: 0,
        explicacao: "CPU = Central Processing Unit, ou Unidade Central de Processamento em português."
    },
    {
        id: 8,
        tipo: "radio",
        texto: "Qual peça da foto abaixo processa imagens e também pode acelerar alguns cálculos paralelos?",
        imagem: "./img/radeon-gpu.webp",
        imagemAlt: "Placa de vídeo com cooler e conectores",
        opcoes: ["Placa-mãe", "Placa de vídeo (GPU)", "Fonte de alimentação", "Cooler do processador"],
        respostaCorreta: 1,
        explicacao: "A GPU (Graphics Processing Unit) renderiza gráficos e, em muitos cenários, executa cargas paralelas intensivas."
    },
    {
        id: 9,
        tipo: "radio",
        texto: "Para abrir um site no navegador, você costuma digitar um endereço que começa com:",
        opcoes: ["ftp://", "https://", "ssh://", "smtp://"],
        respostaCorreta: 1,
        explicacao: "HTTPS é o protocolo web seguro padrão para páginas na internet moderna."
    },
    {
        id: 10,
        tipo: "number",
        texto: "Quantos símbolos distintos existem no sistema hexadecimal (incluindo letras)?",
        anoCorreto: 16,
        explicacao: "Hexadecimal usa 0–9 e A–F, totalizando 16 símbolos — o dobro do que cabe em um único dígito binário (nibble)."
    },
    {
        id: 11,
        tipo: "radio",
        texto: "Qual destes é um exemplo de software livre muito usado como sistema operacional em servidores?",
        opcoes: ["MS-DOS 6.22", "Linux", "Windows 95", "Mac OS 9"],
        respostaCorreta: 1,
        explicacao: "Distribuições Linux (Debian, Ubuntu Server, etc.) são amplamente adotadas em datacenters e nuvem."
    },
    {
        id: 12,
        tipo: "radio",
        texto: "A memória RAM serve principalmente para:",
        opcoes: [
            "Guardar arquivos para sempre, mesmo desligado o PC",
            "Armazenar dados temporários enquanto o sistema está ligado",
            "Converter sinal de rede em Wi-Fi",
            "Imprimir documentos em rede"
        ],
        respostaCorreta: 1,
        explicacao: "RAM é volátil: guarda programas e dados em uso com acesso rápido, mas perde o conteúdo ao desligar."
    }
];
