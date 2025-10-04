// Seleccionar elementos del DOM
const images = document.querySelectorAll('.carousel-image');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

// Variable para rastrear la imagen actual
let currentIndex = 0;

console.log('Total de imágenes:', images.length);
console.log('Índice actual:', currentIndex);

// Función para mostrar una imagen específica
function showImage(index) {
    // Ocultar todas las imágenes (remover clase 'active')
    images.forEach(image => {
        image.classList.remove('active');
    });
    
    // Mostrar la imagen en el índice especificado
    images[index].classList.add('active');

    // NUEVO: Actualizar indicadores
    indicators.forEach(indicator => {
        indicator.classList.remove('active');
    });
    indicators[index].classList.add('active');    
    
    console.log('Mostrando imagen:', index);
}

// Event listener para el botón siguiente
nextButton.addEventListener('click', function() {
    console.log('Click en siguiente');
    
    // Si está reproduciéndose, pausar
    if (isPlaying) {
        togglePlayPause();
    }

    // Incrementar el índice
    currentIndex++;
    
    // Si llegamos al final, volver al inicio
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    
    // Mostrar la nueva imagen
    showImage(currentIndex);
});

// Event listener para el botón anterior
prevButton.addEventListener('click', function() {
    console.log('Click en anterior');
    
    // Si está reproduciéndose, pausar
    if (isPlaying) {
        togglePlayPause();
    }

    // Decrementar el índice
    currentIndex--;
    
    // Si estamos antes del inicio, ir al final
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    
    // Mostrar la nueva imagen
    showImage(currentIndex);
});

const indicators = document.querySelectorAll('.indicator');

// Event listeners para los indicadores
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', function() {
        console.log('Click en indicador:', index);
        // Si está reproduciéndose, pausar
        if (isPlaying) {
            togglePlayPause();
        }
        currentIndex = index;
        showImage(currentIndex);
    });
});

const playPauseBtn = document.getElementById('playPauseBtn');
const timerDisplay = document.getElementById('timer');
const resetBtn = document.getElementById('resetBtn');
const randomBtn = document.getElementById('randomBtn');

let intervalId = null;
let isPlaying = false;
let seconds = 0;

// Función para avanzar automáticamente
function autoAdvance() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    showImage(currentIndex);
    
    // Incrementar contador de segundos
    seconds++;
    timerDisplay.textContent = seconds + 's';
}

// Función para iniciar/pausar la presentación
function togglePlayPause() {
    if (isPlaying) {
        // PAUSAR
        clearInterval(intervalId);
        intervalId = null;
        playPauseBtn.textContent = '▶️ Iniciar';
        isPlaying = false;
        console.log('Presentación pausada');
    } else {
        // INICIAR
        intervalId = setInterval(autoAdvance, 3000);
        playPauseBtn.textContent = '⏸️ Pausar';
        isPlaying = true;
        seconds = 0;
        console.log('Presentación iniciada');
    }
}

// Event listener del botón
playPauseBtn.addEventListener('click', togglePlayPause);

resetBtn.addEventListener('click', function() {
    if (isPlaying) {
        togglePlayPause(); // Pausar
    }
    currentIndex = 0; // Volver a la primera
    showImage(currentIndex);

    // Reiniciar temporizador
    seconds = 0;
    timerDisplay.textContent = '0s';
});
//Evento para el boton de random
randomBtn.addEventListener('click', function() {
    if (isPlaying) {
        togglePlayPause();
    }
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * images.length);
    } while (randomIndex === currentIndex);

    currentIndex = randomIndex;
    showImage(currentIndex);
});
//Navegacion por teclas
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowRight') {
        if (isPlaying) togglePlayPause();
        nextButton.click();
    } else if (event.key === 'ArrowLeft') {
        if (isPlaying) togglePlayPause();
        prevButton.click();
    } else if (event.key === ' ') { // Barra espaciadora
        event.preventDefault(); // Evita scroll
        togglePlayPause();
    }
});
