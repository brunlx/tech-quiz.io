const PERGUNTAS_MEDIO = [
    {
        id: 1,
        tipo: "radio",
        texto: "Qual ferramenta é referência mundial para descobrir hosts e portas abertas em uma rede?",
        opcoes: ["Wireshark", "Nmap", "GIMP", "Notepad++"],
        respostaCorreta: 1,
        explicacao: "O Nmap (Network Mapper) faz varredura de portas, detecção de serviços e fingerprinting de sistemas."
    },
    {
        id: 2,
        tipo: "radio",
        texto: "Em pentest, qual distribuição Linux nasceu focada em auditoria e testes de intrusão?",
        opcoes: ["Ubuntu Desktop", "Kali Linux", "Chrome OS", "TempleOS"],
        respostaCorreta: 1,
        explicacao: "Kali reúne centenas de ferramentas de segurança ofensiva e forense, mantidas pela Offensive Security."
    },
    {
        id: 3,
        tipo: "radio",
        texto: "O comando Hydra é famoso principalmente por:",
        opcoes: [
            "Capturar pacotes Wi-Fi em modo monitor",
            "Ataques de força bruta em serviços de login",
            "Compilar kernels Linux",
            "Editar vídeos em 4K"
        ],
        respostaCorreta: 1,
        explicacao: "Hydra testa credenciais em protocolos como SSH, FTP, HTTP e RDP, automatizando tentativas de login."
    },
    {
        id: 4,
        tipo: "checkbox",
        texto: "Selecione protocolos da camada de aplicação (modelo OSI):",
        multipla: true,
        opcoes: ["HTTP", "TCP", "DNS", "Ethernet"],
        respostasCorretas: [0, 2],
        explicacao: "HTTP e DNS operam na camada 7. TCP é camada 4 (transporte); Ethernet é camada 2 (enlace)."
    },
    {
        id: 5,
        tipo: "radio",
        texto: "O que o Wireshark faz de forma mais direta?",
        opcoes: [
            "Analisa tráfego de rede capturado em tempo real ou em arquivos .pcap",
            "Quebra senhas WPA3 por padrão em segundos",
            "Formata discos NTFS",
            "Instala drivers de impressora"
        ],
        respostaCorreta: 0,
        explicacao: "Wireshark é um analisador de pacotes: inspeciona frames, protocolos e conversas entre hosts."
    },
    {
        id: 6,
        tipo: "radio",
        texto: "Qual endereço IP privado segue o padrão RFC 1918?",
        opcoes: ["8.8.8.8", "192.168.10.5", "1.1.1.1", "142.250.0.1"],
        respostaCorreta: 1,
        explicacao: "Faixas privadas incluem 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16 — usadas em LANs domésticas e corporativas."
    },
    {
        id: 7,
        tipo: "radio",
        texto: "Na mineração profissional de Bitcoin hoje, o hardware mais eficiente costuma ser:",
        opcoes: ["Memória RAM DDR5", "Placa de som integrada", "ASIC dedicado", "Leitor de cartão SD"],
        respostaCorreta: 2,
        explicacao: "ASICs (Application-Specific Integrated Circuits) são projetados só para o algoritmo SHA-256, com hashrate e eficiência superiores."
    },
    {
        id: 8,
        tipo: "radio",
        texto: "O que diferencia a Deep Web da Surface Web?",
        opcoes: [
            "A Deep Web não existe — é mito",
            "Conteúdo não indexado por buscadores comuns, mas acessível com login ou URL direta",
            "Só pode ser acessada com satélite",
            "É a mesma coisa que a Dark Web"
        ],
        respostaCorreta: 1,
        explicacao: "Intranets, e-mails e painéis logados fazem parte da Deep Web. Dark Web é uma parcela menor, com anonimato (ex.: Tor)."
    },
    {
        id: 9,
        tipo: "number",
        texto: "Em que ano a ARPANET enviou a primeira mensagem entre dois nós (marco da internet)?",
        anoCorreto: 1969,
        explicacao: "Em 29/10/1969, UCLA e SRI trocaram dados pelo IMP — evento considerado o nascimento da rede que virou a internet."
    },
    {
        id: 10,
        tipo: "radio",
        texto: "Qual porta TCP é padrão para HTTPS?",
        opcoes: ["21", "22", "80", "443"],
        respostaCorreta: 3,
        explicacao: "443 transporta HTTP sobre TLS. A porta 80 é HTTP sem criptografia; 22 é SSH; 21 é FTP."
    },
    {
        id: 11,
        tipo: "radio",
        texto: "O que é phishing?",
        opcoes: [
            "Técnica de pesca esportiva com IoT",
            "Engenharia social que imita sites ou e-mails para roubar credenciais",
            "Protocolo de roteamento entre datacenters",
            "Tipo de cabo óptico blindado"
        ],
        respostaCorreta: 1,
        explicacao: "Phishing engana a vítima para clicar em links falsos e entregar senhas, tokens ou dados bancários."
    },
    {
        id: 12,
        tipo: "radio",
        texto: "Em um ataque de negação de serviço (DoS), o objetivo principal é:",
        opcoes: [
            "Copiar o banco de dados em silêncio",
            "Sobrecarregar um serviço até ficar indisponível para usuários legítimos",
            "Atualizar drivers automaticamente",
            "Criptografar backups da vítima com sua chave"
        ],
        respostaCorreta: 1,
        explicacao: "DoS/DDoS focam em disponibilidade (pilares CIA), inundando servidores ou links até a queda do serviço."
    }
];
