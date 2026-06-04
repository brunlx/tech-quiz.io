const PERGUNTAS_DIFICIL = [
    {
        id: 1,
        tipo: "radio",
        texto: "No Metasploit Framework, o que é um “módulo exploit”?",
        opcoes: [
            "Script que abusa de uma vulnerabilidade para obter acesso ou execução",
            "Antivírus corporativo da Rapid7",
            "Driver de impressora PostScript",
            "Formato de planilha .xlsx"
        ],
        respostaCorreta: 0,
        explicacao: "Exploits encapsulam o vetor de ataque; payloads entregam o código após a exploração bem-sucedida."
    },
    {
        id: 2,
        tipo: "radio",
        texto: "Analise o comando abaixo. Ele está sintaticamente adequado para força bruta HTTP POST?",
        codigo: 'hydra -l admin -P senhas.txt 192.168.1.100 http-post-form "/login.php:user=^USER^&pass=^PASS^:Login Failed"',
        opcoes: ["Sim, a sintaxe está correta", "Não — falta o módulo ssh", "Não — ^USER^ não existe no Hydra", "Não — IP deve ser escrito em hexadecimal"],
        respostaCorreta: 0,
        explicacao: "-l define usuário único, -P lista de senhas, e http-post-form usa ^USER^/^PASS^ com string de falha para detectar erro de login."
    },
    {
        id: 3,
        tipo: "checkbox",
        texto: "Quais técnicas estão ligadas a movimentação lateral em redes comprometidas?",
        multipla: true,
        opcoes: ["Pass-the-Hash", "Crop de imagem no Canva", "Pass-the-Ticket (Kerberos)", "Desfragmentação de disco"],
        respostasCorretas: [0, 2],
        explicacao: "PtH e PtT reutilizam credenciais ou tickets sem precisar da senha em texto claro, comuns em ataques pós-exploração."
    },
    {
        id: 4,
        tipo: "radio",
        texto: "O que o banner grabbing em reconhecimento tenta obter?",
        opcoes: [
            "Versões e metadados expostos por serviços (SSH, HTTP, SMTP…)",
            "Fotos de perfil do LinkedIn da equipe de TI",
            "Licença do Windows Paint",
            "Mapa estelar da Via Láctea"
        ],
        respostaCorreta: 0,
        explicacao: "Banners revelam software e versões, ajudando a correlacionar CVEs e vetores de exploração."
    },
    {
        id: 5,
        tipo: "radio",
        texto: "Em SQL injection clássica, o atacante geralmente manipula:",
        opcoes: [
            "Entradas que o servidor concatena em consultas SQL sem sanitização",
            "A voltagem da fonte ATX",
            "O refresh rate do monitor",
            "O codec de áudio do Discord"
        ],
        respostaCorreta: 0,
        explicacao: "Payloads como ' OR 1=1-- alteram a lógica da query. Mitigação: prepared statements e validação rigorosa."
    },
    {
        id: 6,
        tipo: "radio",
        texto: "Qual registro DNS aponta um nome de host para um endereço IPv4?",
        opcoes: ["MX", "CNAME", "A", "TXT"],
        respostaCorreta: 2,
        explicacao: "Registro A mapeia hostname → IPv4. AAAA é para IPv6; MX para e-mail; CNAME é alias para outro nome."
    },
    {
        id: 7,
        tipo: "radio",
        texto: "O que caracteriza um ataque MITM (Man-in-the-Middle)?",
        opcoes: [
            "O atacante intercepta ou altera a comunicação entre duas partes que acreditam falar diretamente",
            "O servidor reinicia sozinho à meia-noite",
            "Dois firewalls brigam por DHCP",
            "O usuário esquece a senha do Wi-Fi"
        ],
        respostaCorreta: 0,
        explicacao: "MITM combina com ARP spoofing, rogue AP ou certificados falsos — por isso HTTPS e pinning são críticos."
    },
    {
        id: 8,
        tipo: "radio",
        texto: "No modelo CIA de segurança da informação, ransomware bem-sucedido compromete principalmente:",
        opcoes: ["Confidencialidade apenas", "Integridade apenas", "Disponibilidade e, muitas vezes, confidencialidade dos dados", "Nenhum dos pilares"],
        respostaCorreta: 2,
        explicacao: "Arquivos criptografados ficam indisponíveis; vazamentos duplos (double extortion) expõem dados roubados."
    },
    {
        id: 9,
        tipo: "radio",
        texto: "Qual ferramenta do ecossistema Kali é voltada a auditoria de redes Wi-Fi (captura e análise de frames)?",
        opcoes: ["Aircrack-ng", "Gparted", "LibreOffice", "Blender"],
        respostaCorreta: 0,
        explicacao: "Aircrack-ng trabalha com monitor mode, captura de handshakes WPA e testes de chaves — sempre em ambiente autorizado."
    },
    {
        id: 10,
        tipo: "radio",
        texto: "O que significa CVE em vulnerabilidades?",
        opcoes: [
            "Common Vulnerabilities and Exposures",
            "Central Virtual Ethernet",
            "Certified Virus Emulator",
            "Cached Volume Encryption"
        ],
        respostaCorreta: 0,
        explicacao: "CVE é um identificador público padronizado (ex.: CVE-2024-XXXX) para correlacionar falhas e patches."
    },
    {
        id: 11,
        tipo: "radio",
        texto: "Em pentest, qual documento formaliza o que pode (e não pode) ser testado?",
        opcoes: [
            "Termo de escopo / autorização por escrito (Rules of Engagement)",
            "Receita de bolo de chocolate",
            "Manual do teclado mecânico",
            "Política de férias da escola"
        ],
        respostaCorreta: 0,
        explicacao: "Sem autorização explícita, o mesmo conhecimento vira crime (Art. 154-A do Código Penal brasileiro, por exemplo)."
    },
    {
        id: 12,
        tipo: "radio",
        texto: "Subredes: qual máscara corresponde a /24 em notação decimal?",
        opcoes: ["255.255.0.0", "255.255.255.0", "255.0.0.0", "255.255.255.255"],
        respostaCorreta: 1,
        explicacao: "/24 reserva 8 bits para hosts (256 endereços, 254 utilizáveis em redes típicas). É a máscara mais comum em LANs."
    }
];
