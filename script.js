const inputIds = [
    "notification",
    "explanation",
    "evidence",
    "impartiality",
    "deadlines",
    "familiarization"
];

const calculateBtn = document.getElementById("calculateBtn");
const resultBlock = document.getElementById("result");

calculateBtn.addEventListener("click", function () {

    const values = inputIds.map(function (id) {
        return Number(document.getElementById(id).value);
    });

    // Перевірка введених значень
    const invalid = values.some(function (value) {
        return !Number.isFinite(value) || value < 0 || value > 100;
    });

    if (invalid) {
        resultBlock.innerHTML =
            "<h3>Помилка</h3><p>Введіть значення від 0 до 100.</p>";
        return;
    }

    // Розрахунок середнього арифметичного
    const total = values.reduce(function (sum, value) {
        return sum + value;
    }, 0);

    const index = total / values.length;

    // Визначення умовного рівня оцінювання
    let level;

    if (index >= 80) {
        level = "Високий";
    } else if (index >= 50) {
        level = "Середній";
    } else {
        level = "Низький";
    }

    // Виведення результату
    resultBlock.innerHTML = `
        <h3>Результат оцінювання</h3>
        <p>Індекс дотримання прав: <strong>${index.toFixed(1)}%</strong></p>
        <p>Умовний рівень: <strong>${level}</strong></p>
    `;
});
// ТРИ СЦЕНАРІЇ ЕКСПЕРИМЕНТУ
const scenarios = [
    {
        name: "Сценарій 1: Низький рівень",
        values: [30, 40, 20, 35, 45, 25]
    },
    {
        name: "Сценарій 2: Середній рівень",
        values: [60, 65, 55, 60, 70, 60]
    },
    {
        name: "Сценарій 3: Високий рівень",
        values: [90, 90, 85, 90, 95, 90]
    }
];

const indicatorNames = [
    "Повідомлення",
    "Пояснення",
    "Подання доказів",
    "Неупередженість",
    "Строки",
    "Ознайомлення"
];

const scenarioColors = [
    "#d97757",
    "#e5ad45",
    "#32866e"
];

// РОЗРАХУНОК ІНДЕКСУ
function getScenarioIndex(values) {
    const sum = values.reduce((total, value) => total + value, 0);
    return sum / values.length;
}

// КНОПКА ПОРІВНЯННЯ
document.getElementById("compareBtn").addEventListener("click", function () {

    const results = scenarios.map(scenario => ({
        name: scenario.name,
        values: scenario.values,
        index: getScenarioIndex(scenario.values)
    }));

    const resultsBlock = document.getElementById("scenarioResults");

    resultsBlock.innerHTML = `
        <h3>Результати порівняння</h3>
        ${results.map(item => `
            <p>
                <strong>${item.name}</strong> —
                ${item.index.toFixed(1)}%
            </p>
        `).join("")}
    `;

    drawScenarioChart(results);
    drawIndicatorsChart();
});

// ПЕРШИЙ ГРАФІК: ЗАГАЛЬНІ ІНДЕКСИ
function drawScenarioChart(results) {
    const canvas = document.getElementById("scenarioChart");
    const ctx = canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const left = 165;
    const right = 45;
    const chartWidth = width - left - right;

    ctx.font = "13px Arial";
    ctx.textAlign = "right";

    for (let i = 0; i <= 100; i += 20) {
        const x = left + chartWidth * i / 100;

        ctx.strokeStyle = "#dddddd";
        ctx.beginPath();
        ctx.moveTo(x, 45);
        ctx.lineTo(x, 285);
        ctx.stroke();

        ctx.fillStyle = "#333333";
        ctx.textAlign = "center";
        ctx.fillText(i + "%", x, 310);
    }

    results.forEach((item, index) => {
        const y = 75 + index * 75;
        const barWidth = chartWidth * item.index / 100;

        ctx.fillStyle = "#222222";
        ctx.textAlign = "right";
        ctx.fillText("Сценарій " + (index + 1), left - 10, y + 22);

        ctx.fillStyle = scenarioColors[index];
        ctx.fillRect(left, y, barWidth, 30);

        ctx.fillStyle = "#222222";
        ctx.textAlign = "left";
        ctx.fillText(item.index.toFixed(1) + "%", left + barWidth + 8, y + 22);
    });
}

// ДРУГИЙ ГРАФІК: ОКРЕМІ ПОКАЗНИКИ
function drawIndicatorsChart() {
    const canvas = document.getElementById("indicatorsChart");
    const ctx = canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const left = 55;
    const right = 20;
    const top = 85;
    const bottom = 100;

    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;

    // Сітка графіка
    for (let i = 0; i <= 100; i += 20) {
        const y = top + chartHeight * (100 - i) / 100;

        ctx.strokeStyle = "#dddddd";
        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(width - right, y);
        ctx.stroke();

        ctx.fillStyle = "#333333";
        ctx.textAlign = "right";
        ctx.font = "12px Arial";
        ctx.fillText(i, left - 10, y + 4);
    }

    // Легенда
    const legend = [
        "Низький",
        "Середній",
        "Високий"
    ];

    legend.forEach((name, index) => {
        const x = 70 + index * 180;

        ctx.fillStyle = scenarioColors[index];
        ctx.fillRect(x, 25, 15, 15);

        ctx.fillStyle = "#222222";
        ctx.textAlign = "left";
        ctx.fillText(name, x + 22, 38);
    });

    // Стовпчики показників
    const groupWidth = chartWidth / 6;
    const barWidth = 16;

    indicatorNames.forEach((name, indicatorIndex) => {
        const center = left + groupWidth * (indicatorIndex + 0.5);

        scenarios.forEach((scenario, scenarioIndex) => {
            const value = scenario.values[indicatorIndex];

            const barHeight = chartHeight * value / 100;

            const x = center - 28 + scenarioIndex * 21;
            const y = top + chartHeight - barHeight;

            ctx.fillStyle = scenarioColors[scenarioIndex];
            ctx.fillRect(x, y, barWidth, barHeight);
        });

        ctx.fillStyle = "#222222";
        ctx.textAlign = "center";
        ctx.font = "11px Arial";

        ctx.fillText(
            name,
            center,
            height - 65,
            groupWidth - 5
        );
    });
}