const translations = {
    "zh-TW": { greeting: "你好，世界", subText: "願溫暖與你同在", btnText: "傳送溫暖", icon: "🌏" },
    "en": { greeting: "Hello World", subText: "May warmth be with you", btnText: "Send Love", icon: "🌍" },
    "ja": { greeting: "こんにちは、世界", subText: "温もりがあなたと共に", btnText: "愛を送る", icon: "🗾" },
    "fr": { greeting: "Bonjour le monde", subText: "Que la chaleur soit avec vous", btnText: "Envoyer de l'amour", icon: "🌍" },
    "es": { greeting: "Hola Mundo", subText: "Que la calidez esté contigo", btnText: "Enviar amor", icon: "🌎" }
};

// 用於粒子的圖案庫
const particleIcons = ['❤️', '✨', '🌸', '🌈', '🍀', '🦋', '🎵', '☀️', '🍬'];

const langSelector = document.getElementById('lang-selector');
const greetingEl = document.getElementById('greeting');
const subTextEl = document.getElementById('sub-text');
const btnTextEl = document.getElementById('btn-text');
const btn = document.getElementById('interact-btn');
const iconEl = document.getElementById('main-icon');

function updateLanguage(lang) {
    const data = translations[lang];
    
    // 觸發文字淡出
    greetingEl.style.opacity = 0;
    subTextEl.style.opacity = 0;
    
    // 觸發圖示 POP 動畫
    iconEl.classList.remove('pop-anim'); // 重置動畫
    void iconEl.offsetWidth; // 強制重繪 (Reflow)
    
    setTimeout(() => {
        greetingEl.textContent = data.greeting;
        subTextEl.textContent = data.subText;
        btnTextEl.textContent = data.btnText;
        iconEl.textContent = data.icon;
        
        // 淡入與動畫
        greetingEl.style.opacity = 1;
        subTextEl.style.opacity = 1;
        iconEl.classList.add('pop-anim');
    }, 200);
}

langSelector.addEventListener('change', (e) => updateLanguage(e.target.value));

// 互動：點擊產生圖案雨
btn.addEventListener('click', (e) => {
    createParticles(e.clientX, e.clientY);
    
    // 按鈕回饋
    btn.style.transform = "scale(0.9)";
    setTimeout(() => btn.style.transform = "scale(1)", 100);
});

function createParticles(x, y) {
    const particleCount = 20; // 粒子數量

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        document.body.appendChild(particle);

        // 隨機選取一個圖案
        const randomIcon = particleIcons[Math.floor(Math.random() * particleIcons.length)];
        particle.textContent = randomIcon;

        // 隨機位置與大小變化
        const destinationX = (Math.random() - 0.5) * 300;
        const destinationY = (Math.random() - 1) * 300; // 往上噴發
        const rotation = Math.random() * 360;
        const scale = 0.5 + Math.random();

        // 設定初始位置
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        
        // 使用 Web Animations API
        const animation = particle.animate([
            { transform: `translate(0, 0) rotate(0deg) scale(0.5)`, opacity: 1 },
            { transform: `translate(${destinationX}px, ${destinationY}px) rotate(${rotation}deg) scale(${scale})`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 800,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)', // 物理拋物線感覺
            fill: 'forwards'
        });

        animation.onfinish = () => particle.remove();
    }
}

// 初始化
updateLanguage('zh-TW');