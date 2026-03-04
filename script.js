let compliments = [
    "Ты самая добрая!",
    "Ты невероятная!",
    "Ты вдохновляешь!",
    "Ты делаешь каждый день лучше!",
    "Ты прекрасна как весна!",
    "Твоя улыбка согревает сердце!",
    "Ты источник радости!",
    "С тобой мир становится ярче!",
    "Ты настоящее чудо!",
    "Ты делаешь этот мир прекраснее!"
];

function generate() {
    let name = document.getElementById("name").value.trim();
    let role = document.getElementById("role").value;
    let outputDiv = document.getElementById("output");
    
    // Проверка на пустое имя
    if (name === "") {
        name = "дорогая";
    }
    
    // Выбираем случайное поздравление
    let randomText = compliments[Math.floor(Math.random() * compliments.length)];
    
    // Формируем сообщение с учетом склонений
    let roleText = role;
    // Добавляем окончание для обращения
    if (role === "мама" || role === "бабушка") {
        roleText = role;
    }
    
    let message = `🌷 С 8 Марта, ${roleText} ${name}! 💐\n\n${randomText}`;
    
    // Плавное появление текста
    outputDiv.style.opacity = '0';
    setTimeout(() => {
        outputDiv.innerText = message;
        outputDiv.style.opacity = '1';
    }, 200);
    
    // Создаем конфетти
    createConfetti();
    
    // Добавляем дополнительный эффект - меняем фон кнопки
    let button = document.querySelector('button');
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'translateY(-2px)';
    }, 200);
}

function createConfetti() {
    // Удаляем старые конфетти
    let oldConfetti = document.querySelectorAll('.confetti');
    oldConfetti.forEach(c => c.remove());
    
    // Создаем новые
    for (let i = 0; i < 50; i++) {
        let conf = document.createElement("div");
        conf.className = "confetti";
        
        // Случайный размер
        let size = Math.random() * 15 + 5;
        conf.style.width = size + "px";
        conf.style.height = size + "px";
        
        // Случайная форма (иногда круглая)
        if (Math.random() > 0.5) {
            conf.style.borderRadius = "50%";
        }
        
        // Случайная позиция
        conf.style.left = Math.random() * 100 + "%";
        
        // Случайная задержка анимации
        conf.style.animationDelay = Math.random() * 2 + "s";
        
        // Случайная продолжительность
        conf.style.animationDuration = (Math.random() * 3 + 2) + "s";
        
        document.body.appendChild(conf);
        
        // Удаляем конфетти после анимации
        setTimeout(() => {
            conf.remove();
        }, 5000);
    }
}

// Добавляем обработчик для кнопки Enter в поле ввода
document.getElementById('name').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generate();
    }
});

// Автоматически создаем небольшое конфетти при загрузке страницы
window.addEventListener('load', function() {
    // Маленькое конфетти для приветствия
    setTimeout(() => {
        createConfetti();
    }, 500);
});