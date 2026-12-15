// Функция: "Приветствие для посетителей"
function showWelcomeMessage() {
    alert("Добро пожаловать на страницу нашей команды!");
}

// Показ функции после загрузки странички
window.onload = showWelcomeMessage;

// Показываем навыки из карточки
function showSkills() {
    const items = document.querySelectorAll("#skills li");
    const skills = Array.from(items, item => item.textContent);

    alert("Навыки участника: " + skills.join(", "));
}

document.getElementById("show-skills").addEventListener("click", showSkills);
