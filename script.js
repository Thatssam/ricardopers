const workoutsData = {
    A: {
        subtitle: "Peito, Ombro e Tríceps",
        exercises: [
            { name: "Supino Reto Halteres", sets: "4x 10-12", rest: "60s", done: false },
            { name: "Supino Inclinado Máquina", sets: "3x 12", rest: "60s", done: false },
            { name: "Crucifixo na Polia", sets: "3x 15", rest: "45s", done: false },
            { name: "Elevação Lateral", sets: "4x 12-15", rest: "45s", done: false },
            { name: "Tríceps Corda", sets: "4x 12", rest: "45s", done: false }
        ]
    },
    B: {
        subtitle: "Costas e Bíceps",
        exercises: [
            { name: "Puxada Alta Aberta", sets: "4x 10-12", rest: "60s", done: false },
            { name: "Remada Curvada", sets: "4x 10", rest: "60s", done: false },
            { name: "Remada Baixa", sets: "3x 12", rest: "60s", done: false },
            { name: "Rosca Direta Barra W", sets: "3x 12", rest: "45s", done: false }
        ]
    },
    C: {
        subtitle: "Pernas Completo",
        exercises: [
            { name: "Agachamento Livre", sets: "4x 8-10", rest: "90s", done: false },
            { name: "Leg Press 45°", sets: "4x 12", rest: "60s", done: false },
            { name: "Cadeira Extensora", sets: "3x 15", rest: "45s", done: false },
            { name: "Mesa Flexora", sets: "4x 12", rest: "60s", done: false }
        ]
    }
};

let currentWorkout = 'A';
let timerInterval;
let timeLeft = 60;

function switchScreen(screenId, navElement) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + screenId).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    if (navElement) {
        navElement.classList.add('active');
    } else {
        const idx = screenId === 'home' ? 0 : screenId === 'workouts' ? 1 : 2;
        document.querySelectorAll('.nav-item')[idx].classList.add('active');
    }
}

function loadWorkout(type, btnElement) {
    currentWorkout = type;
    if (btnElement) {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btnElement.classList.add('active');
    }
    renderExercises();
}

function renderExercises() {
    const workout = workoutsData[currentWorkout];
    document.getElementById('workout-subtitle').innerText = workout.subtitle;
    
    const list = document.getElementById('exercise-list');
    list.innerHTML = '';
    let completed = 0;

    workout.exercises.forEach((ex, index) => {
        if (ex.done) completed++;
        const item = document.createElement('div');
        item.className = `exercise-item ${ex.done ? 'done' : ''}`;
        item.innerHTML = `
            <div class="exercise-thumb" onclick="alert('Vídeo: ${ex.name}')">
                <i class="ph-fill ph-play-circle"></i>
            </div>
            <div class="exercise-info">
                <h4>${ex.name}</h4>
                <div class="exercise-meta">
                    <span>🔁 ${ex.sets}</span>
                    <span>⏱️ ${ex.rest}</span>
                </div>
            </div>
            <button class="check-btn" onclick="toggleExercise(${index})">
                <i class="ph-bold ph-check"></i>
            </button>
        `;
        list.appendChild(item);
    });

    const percent = Math.round((completed / workout.exercises.length) * 100);
    document.getElementById('progress-fill').style.width = percent + '%';
    document.getElementById('progress-text').innerText = `${percent}% concluído`;
}

function toggleExercise(index) {
    workoutsData[currentWorkout].exercises[index].done = !workoutsData[currentWorkout].exercises[index].done;
    renderExercises();
}

function updateTimerDisplay() {
    const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const secs = String(timeLeft % 60).padStart(2, '0');
    document.getElementById('timer-display').innerText = `${mins}:${secs}`;
}

function startTimer(seconds) {
    clearInterval(timerInterval);
    timeLeft = seconds;
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("⏰ Descanso finalizado!");
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 60;
    updateTimerDisplay();
}

renderExercises();
