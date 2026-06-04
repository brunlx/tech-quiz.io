/**
 * COPIE este arquivo para firebase-config.js e preencha com os dados do Firebase.
 *
 * Passo a passo (grátis):
 * 1. https://console.firebase.google.com → Criar projeto
 * 2. Build → Realtime Database → Criar banco (modo produção)
 * 3. Aba "Regras" → cole o conteúdo de database.rules.json deste repositório
 * 4. Configurações do projeto → Seus apps → Web (</>) → copie o firebaseConfig
 * 5. Em Authentication → Settings → Authorized domains → adicione SEU-USUARIO.github.io
 * 6. (Opcional) Google Cloud → Credentials → restrinja a API key ao seu domínio .github.io
 */
const FIREBASE_CONFIG = {
    apiKey: "COLOQUE_SUA_API_KEY",
    authDomain: "seu-projeto.firebaseapp.com",
    databaseURL: "https://seu-projeto-default-rtdb.firebaseio.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:abcdef"
};

const FIREBASE_ATIVO = Boolean(
    FIREBASE_CONFIG.apiKey
    && FIREBASE_CONFIG.databaseURL
    && !FIREBASE_CONFIG.apiKey.includes("COLOQUE_SUA")
);
