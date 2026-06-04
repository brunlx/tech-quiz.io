const FIREBASE_CONFIG = {
    apiKey: "AIzaSyDV-9MfO4jZa9Euz7LQeQhmgj_rruUmFYI",
    authDomain: "tech-quiz-ranking.firebaseapp.com",
    databaseURL: "https://tech-quiz-ranking-default-rtdb.firebaseio.com",
    projectId: "tech-quiz-ranking",
    storageBucket: "tech-quiz-ranking.firebasestorage.app",
    messagingSenderId: "1041968441959",
    appId: "1:1041968441959:web:526e9da98daa8d181a82c2"
};

const FIREBASE_ATIVO = Boolean(
    FIREBASE_CONFIG.apiKey
    && FIREBASE_CONFIG.databaseURL
    && !FIREBASE_CONFIG.apiKey.includes("COLOQUE_SUA")
);
