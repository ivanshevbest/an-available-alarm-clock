// Элементы DOM
const timeDisplay = document.getElementById("time");
const alarmTimeInput = document.getElementById("alarmTime");
const setAlarmBtn = document.getElementById("setAlarmBtn");
const alarmsList = document.getElementById("alarmsList");
const alarmSound = document.getElementById("alarmSound");
const alarmControls = document.getElementById("alarmControls");
const stopAlarmBtn = document.getElementById("stopAlarmBtn");
const highContrastBtn = document.getElementById("highContrastBtn");

// Массив будильников
let alarms = [];

// Обновление времени
function updateTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;

  // Озвучка каждые 5 минут (опционально)
  if (minutes === "00" && seconds === "00" && +hours % 5 === 0) {
    speakTime(`Сейчас ${hours} часов ровно`);
  }

  // Проверка будильников
  const currentTime = `${hours}:${minutes}`;
  alarms.forEach((alarm) => {
    if (alarm.time === currentTime && !alarm.fired) {
      alarm.fired = true;
      triggerAlarm(alarm.time);
    }
  });
}

// Сработка будильника
function triggerAlarm(time) {
  speakTime(`Будильник.  Пора вставать. Сейчас ${time}`); // Озвучка
  alarmSound.play(); // Звук
  alarmControls.classList.remove("hidden"); // Показать кнопку стоп
}

// Остановка будильника
stopAlarmBtn.addEventListener("click", () => {
  alarmSound.pause();
  alarmSound.currentTime = 0;
  alarmControls.classList.add("hidden");
  speakTime("Будильник отключён");
});

// Установка будильника
setAlarmBtn.addEventListener("click", () => {
  const alarmTime = alarmTimeInput.value;
  if (!alarmTime) {
    alert("Выберите время!");
    return;
  }

  const now = new Date();
  const [h, m] = alarmTime.split(":");
  const alarmDate = new Date();
  alarmDate.setHours(h, m, 0);

  if (alarmDate < now) {
    alert("Нельзя установить будильник на прошедшее время!");
    return;
  }

  if (alarms.some(a => a.time === alarmTime)) {
    alert("Будильник на это время уже есть!");
    return;
  }

  alarms.push({ time: alarmTime, fired: false });
  updateAlarmsList();
  alarmTimeInput.value = "";
});

// Обновление списка будильников
function updateAlarmsList() {
  alarmsList.innerHTML = "";
  alarms.forEach((alarm, index) => {
    const el = document.createElement("div");
    el.className = "alarm-item";
    el.innerHTML = `
      <span>${alarm.time} ${alarm.fired ? '(сработал)' : '(ожидает)'}</span>
      <button data-index="${index}">Удалить</button>
    `;
    alarmsList.appendChild(el);
  });

  document.querySelectorAll(".alarm-item button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
      alarms.splice(index, 1);
      updateAlarmsList();
    });
  });
}

// Озвучка текста (для незрячих)
function speakTime(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ru-RU';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    speechSynthesis.speak(utterance);
  }
}

// Переключение режима слабовидящих
highContrastBtn.addEventListener("click", () => {
  document.body.classList.toggle("high-contrast");
  const isHighContrast = document.body.classList.contains("high-contrast");
  highContrastBtn.setAttribute("aria-pressed", isHighContrast);
  speakTime(isHighContrast ? "Включён режим высокой контрастности" : "Режим высокой контрастности выключен");
});

// Запуск
setInterval(updateTime, 1000);
updateTime();
//=======================================страница таймера====================
// Элементы управления

//=============================логика таймера===============================

// Инициализация элементов таймера
const timerContainer = document.getElementById('timerContainer');
const timerDisplay = document.getElementById('timerDisplay');
const timerInput = document.getElementById('timerInput');
const setTimerBtn = document.getElementById('setTimerBtn');
const startStopBtn = document.getElementById('startStopBtn');
const resetBtn = document.getElementById('resetBtn');
const backToAlarm = document.getElementById('backToAlarm');
const timerBtn = document.getElementById('timerBtn');

let timerInterval;
let timeLeft = 0;
let isRunning = false;

// Функция форматирования времени
function formatTime(time) {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Обновление отображения таймера
function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
}

// Функция запуска/остановки таймера
function startStopTimer() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        startStopBtn.textContent = 'Старт';
    } else {
        if (timeLeft > 0) {
            timerInterval = setInterval(() => {
                if (timeLeft > 0) {
                    timeLeft--;
                    updateDisplay();
                } else {
                    clearInterval(timerInterval);
                    isRunning = false;
                    startStopBtn.textContent = 'Старт';
                    alert('Таймер закончен!');
                }
            }, 1000);
            isRunning = true;
            startStopBtn.textContent = 'Стоп';
        }
    }
}

// Функция сброса таймера
function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 0;
    isRunning = false;
    updateDisplay();
    startStopBtn.textContent = 'Старт';
}

// Функция установки времени
function setCustomTime() {
    const inputValue = timerInput.value;
    if (/^\d{1,2}:\d{2}:\d{2}$/.test(inputValue)) {
        const [hours, minutes, seconds] = inputValue.split(':').map(Number);
        timeLeft = hours * 3600 + minutes * 60 + seconds;
        updateDisplay();
    } else {
        alert('Неверный формат времени! Используйте ЧЧ:ММ:СС');
    }
}

// Переключение между режимами
function switchView(view) {
    if (view === 'timer') {
        document.querySelector('.container').style.display = 'none';
        timerContainer.style.display = 'block';
    } else {
        timerContainer.style.display = 'none';
        document.querySelector('.container').style.display = 'block';
    }
}

// Обработчики событий
timerBtn.addEventListener('click', () => {
    switchView('timer');
});

backToAlarm.addEventListener('click', () => {
    switchView('');
});

startStopBtn.addEventListener('click', startStopTimer);
resetBtn.addEventListener('click', resetTimer);
setTimerBtn.addEventListener('click', setCustomTime);

// Инициализация отображения
updateDisplay();

// Добавляем ARIA-атрибуты для доступности
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.gradient-text');
    if (header) {
        header.setAttribute('role', 'heading');
        header.setAttribute('aria-level', '1');
        header.setAttribute('aria-atomic', 'true');
    }
});

// Отслеживаем изменение режима контрастности
document.body.addEventListener('classchange', () => {
    const isHighContrast = document.body.classList.contains('high-contrast');
    const header = document.querySelector('.gradient-text');
    
    if (header) {
        if (isHighContrast) {
            // Дополнительные настройки для контрастного режима
            header.style.textShadow = '2px 2px 4px rgba(0,0,0,0.5)';
        } else {
            header.style.textShadow = '';
        }
    }
});
//===================================================Озвучка таймера===============================
// Функция озвучивания текста
function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ru-RU';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        speechSynthesis.speak(utterance);
    }
}

// Функция установки таймера с озвучкой
function setTimer(hours, minutes, seconds) {
    const totalSeconds = hours * 3600 + minutes * 60 + seconds;
    speakText(`Установлен таймер на ${hours} часов, ${minutes} минут и ${seconds} секунд`);
    return totalSeconds;
}

// Функция оповещения о завершении
function timerFinished() {
    document.getElementById('timer-sound').play();
    speakText('Таймер завершён!');
}

// Модифицируем функцию запуска таймера
function startTimer() {
    if (!isRunning) {
        interval = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            if (timeLeft <= 0) {
                clearInterval(interval);
                isRunning = false;
                btnStart.style.display = 'none';
                btnPause.style.display = 'none';
                btnReset.style.display = 'block';
                timerFinished();
            }
        }, 1000);
        isRunning = true;
        btnStart.style.display = 'none';
        btnPause.style.display = 'block';
    }
}

// При установке таймера добавляем озвучку
btnSetTimer.addEventListener('click', () => {
    const hours = parseInt(document.getElementById('hours-select').value, 10);
    const minutes = parseInt(document.getElementById('minutes-select').value, 10);
    const seconds = parseInt(document.getElementById('seconds-select').value, 10);
    
    timeLeft = setTimer(hours, minutes, seconds);
    startTimer();
});

