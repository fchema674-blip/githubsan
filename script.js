// ===== VARIABLES GLOBALES =====
let isPlaying = false;
let typedTextElement;
let backgroundMusic;
let musicToggle;
let musicIcon;
let enterBtn;
let mainContent;
let introSection;

// Mensaje romántico personalizado para el efecto mecanografiado
const romanticMessage = `Mi amor eterno,

Desde que llegaste a mi vida, todo cambió para mejor. 
Cada día a tu lado es un regalo que valoro infinitamente. 
Tu sonrisa ilumina mis días más oscuros, 
tu abrazo es mi refugio seguro, 
y tu amor es la fuerza que me impulsa a ser mejor.

En estos cuatro años juntos, hemos construido un mundo 
lleno de recuerdos inolvidables, risas compartidas 
y sueños cumplidos. Eres mi compañera de vida, 
mi confidente, mi mejor amiga y el amor de mi existencia.

Gracias por amarme como me amas, 
por creer en mí incluso cuando yo dudo, 
y por hacer de cada día una aventura increíble.

Te amo más de lo que las palabras pueden expresar, 
hasta el infinito y más allá.

Feliz San Valentín, mi vida...`;

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    initializeParticles();
    initializeHearts();
    initializeEventListeners();
    setupIntersectionObserver();
});

// ===== INICIALIZAR ELEMENTOS =====
function initializeElements() {
    typedTextElement = document.getElementById('typedText');
    backgroundMusic = document.getElementById('backgroundMusic');
    musicToggle = document.getElementById('musicToggle');
    musicIcon = document.getElementById('musicIcon');
    enterBtn = document.getElementById('enterBtn');
    mainContent = document.getElementById('mainContent');
    introSection = document.getElementById('intro');
    
    // Inicializar video
    initializeVideo();
}

// ===== INICIALIZAR VIDEO =====
function initializeVideo() {
    const video = document.querySelector('.main-video');
    if (video) {
        // Eventos para diagnóstico
        video.addEventListener('loadstart', () => console.log('Video: Cargando...'));
        video.addEventListener('canplay', () => console.log('Video: Puede reproducirse'));
        video.addEventListener('play', () => console.log('Video: Reproduciendo'));
        video.addEventListener('error', (e) => console.log('Video: Error', e));
        
        // Intentar reproducción automática
        setTimeout(() => {
            video.play().then(() => {
                console.log('Video: Autoplay exitoso');
            }).catch(error => {
                console.log('Video: Autoplay bloqueado - requiere interacción');
                // Mostrar mensaje para el usuario
                showVideoMessage();
            });
        }, 1000);
    }
}

// ===== MENSAJE PARA VIDEO =====
function showVideoMessage() {
    const video = document.querySelector('.main-video');
    if (video) {
        const overlay = video.parentElement.querySelector('.video-overlay');
        if (overlay) {
            const message = document.createElement('div');
            message.innerHTML = '<p style="color: #ffd700; font-size: 0.9rem; margin-top: 10px;">💡 Haz clic en el video para reproducir</p>';
            overlay.appendChild(message);
        }
    }
}

// ===== INICIALIZAR PARTÍCULAS =====
function initializeParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer, i);
    }
}

function createParticle(container, index) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Tamaño aleatorio
    const size = Math.random() * 4 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    // Posición inicial aleatoria
    particle.style.left = Math.random() * 100 + '%';
    
    // Retraso aleatorio para la animación
    particle.style.animationDelay = Math.random() * 8 + 's';
    
    // Duración aleatoria de la animación
    particle.style.animationDuration = (Math.random() * 3 + 5) + 's';
    
    container.appendChild(particle);
}

// ===== INICIALIZAR CORAZONES =====
function initializeHearts() {
    const heartsContainer = document.getElementById('hearts');
    const heartCount = 15;
    
    for (let i = 0; i < heartCount; i++) {
        createHeart(heartsContainer, i);
    }
}

function createHeart(container, index) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤';
    
    // Posición aleatoria
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    
    // Tamaño aleatorio
    const size = Math.random() * 20 + 15;
    heart.style.fontSize = size + 'px';
    
    // Retraso aleatorio
    heart.style.animationDelay = Math.random() * 6 + 's';
    
    // Duración aleatoria
    heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
    
    container.appendChild(heart);
}

// ===== INICIALIZAR EVENT LISTENERS =====
function initializeEventListeners() {
    // Botón de entrada
    enterBtn.addEventListener('click', enterMainContent);
    
    // Control de música
    musicToggle.addEventListener('click', toggleMusic);
    
    // Evitar que la música se reproduzca automáticamente en algunos navegadores
    document.addEventListener('click', function() {
        if (backgroundMusic && backgroundMusic.paused && !isPlaying) {
            // Intentar reproducir música después de la primera interacción del usuario
            backgroundMusic.volume = 0.3;
        }
    }, { once: true });
}

// ===== ENTRAR AL CONTENIDO PRINCIPAL =====
function enterMainContent() {
    // Ocultar sección intro
    introSection.style.opacity = '0';
    introSection.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        introSection.classList.add('hidden');
        mainContent.classList.remove('hidden');
        
        // Mostrar contenido principal con animación
        setTimeout(() => {
            mainContent.classList.add('visible');
            
            // Iniciar efecto mecanografiado
            startTypingEffect();
            
            // Iniciar música
            setTimeout(() => {
                playMusic();
            }, 1000);
            
            // Intentar reproducir video después de entrar
            const video = document.querySelector('.main-video');
            if (video) {
                setTimeout(() => {
                    video.play().catch(error => {
                        console.log('Video requiere interacción del usuario');
                    });
                }, 1500);
            }
        }, 100);
    }, 500);
}

// ===== EFECTO MECANOGRAFIADO =====
function startTypingEffect() {
    if (!typedTextElement) return;
    
    const text = romanticMessage;
    let charIndex = 0;
    
    // Limpiar el contenido existente
    typedTextElement.innerHTML = '';
    
    // Crear función para escribir caracteres
    function typeChar() {
        if (charIndex < text.length) {
            const char = text.charAt(charIndex);
            
            // Manejar saltos de línea
            if (char === '\n') {
                typedTextElement.innerHTML += '<br>';
            } else {
                typedTextElement.innerHTML += char;
            }
            
            charIndex++;
            
            // Velocidad de escritura variable
            const delay = Math.random() * 50 + 30;
            setTimeout(typeChar, delay);
        }
    }
    
    // Iniciar el efecto
    setTimeout(typeChar, 500);
}

// ===== CONTROL DE MÚSICA =====
function playMusic() {
    if (backgroundMusic) {
        // Intentar reproducir tu archivo descarga.mp3
        backgroundMusic.play().then(() => {
            isPlaying = true;
            musicToggle.classList.add('playing');
            musicIcon.className = 'fas fa-pause';
            console.log('Música descarga.mp3 reproduciéndose');
        }).catch(error => {
            console.log('No se pudo reproducir música automáticamente:', error);
            console.log('Haz clic en el botón de música para reproducir manualmente');
        });
    }
}

function toggleMusic() {
    if (!backgroundMusic) return;
    
    if (isPlaying) {
        backgroundMusic.pause();
        isPlaying = false;
        musicToggle.classList.remove('playing');
        musicIcon.className = 'fas fa-music';
    } else {
        // Intentar reproducir tu archivo descarga.mp3
        backgroundMusic.play().then(() => {
            isPlaying = true;
            musicToggle.classList.add('playing');
            musicIcon.className = 'fas fa-pause';
            console.log('Música descarga.mp3 reproduciéndose manualmente');
        }).catch(error => {
            console.log('Error al reproducir música:', error);
        });
    }
}

// ===== OBSERVADOR DE INTERSECCIÓN =====
function setupIntersectionObserver() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animación escalonada para múltiples elementos
                const delay = entry.target.dataset.delay || 0;
                entry.target.style.transitionDelay = delay + 'ms';
            }
        });
    }, options);
    
    // Observar elementos con clase animate-entrance
    const animatedElements = document.querySelectorAll('.animate-entrance');
    animatedElements.forEach((element, index) => {
        element.dataset.delay = index * 100;
        observer.observe(element);
    });
}

// ===== EFECTO 3D EN TARJETAS DE FOTOS =====
function setupPhotoCardEffects() {
    const photoCards = document.querySelectorAll('.photo-card');
    
    photoCards.forEach(card => {
        card.addEventListener('mousemove', handle3DEffect);
        card.addEventListener('mouseleave', reset3DEffect);
    });
}

function handle3DEffect(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
}

function reset3DEffect(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
}

// ===== INICIALIZAR EFECTOS 3D =====
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(setupPhotoCardEffects, 1000);
});

// ===== CREAR MÁS CORAZONES DINÁMICAMENTE =====
function createFloatingHeart() {
    const heartsContainer = document.getElementById('hearts');
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤';
    
    // Posición aleatoria en la parte inferior
    heart.style.left = Math.random() * 100 + '%';
    heart.style.bottom = '-50px';
    
    // Tamaño aleatorio
    const size = Math.random() * 25 + 15;
    heart.style.fontSize = size + 'px';
    
    // Animación de flotación hacia arriba
    heart.style.animation = `floatUp ${Math.random() * 3 + 4}s linear`;
    
    heartsContainer.appendChild(heart);
    
    // Eliminar el corazón después de la animación
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// ===== GENERAR CORAZONES PERIÓDICAMENTE =====
setInterval(createFloatingHeart, 3000);

// ===== EFECTO PARALLAX EN SCROLL =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.particles-container, .hearts-container');
    
    parallaxElements.forEach(element => {
        const speed = element.classList.contains('particles-container') ? 0.5 : 0.3;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== CONTROL DE VOLUMEN CON RUEDA DEL RATÓN =====
document.addEventListener('wheel', function(e) {
    if (e.ctrlKey && backgroundMusic) {
        e.preventDefault();
        
        if (e.deltaY < 0) {
            // Aumentar volumen
            backgroundMusic.volume = Math.min(1, backgroundMusic.volume + 0.1);
        } else {
            // Disminuir volumen
            backgroundMusic.volume = Math.max(0, backgroundMusic.volume - 0.1);
        }
        
        // Mostrar indicador de volumen (opcional)
        showVolumeIndicator(backgroundMusic.volume);
    }
});

function showVolumeIndicator(volume) {
    // Crear indicador de volumen si no existe
    let indicator = document.getElementById('volumeIndicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.id = 'volumeIndicator';
        indicator.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: gold;
            padding: 20px;
            border-radius: 10px;
            font-size: 18px;
            z-index: 10000;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(indicator);
    }
    
    indicator.textContent = `Volumen: ${Math.round(volume * 100)}%`;
    indicator.style.opacity = '1';
    
    setTimeout(() => {
        indicator.style.opacity = '0';
    }, 1500);
}

// ===== PREVENIR MENÚ CONTEXTUAL EN IMÁGENES =====
document.addEventListener('contextmenu', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

// ===== ANIMACIÓN DE TÍTULO CON BRILLO =====
function addTitleGlowEffect() {
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        mainTitle.addEventListener('mouseover', function() {
            this.style.textShadow = '0 0 50px gold, 0 0 100px gold, 0 0 150px #dc143c';
        });
        
        mainTitle.addEventListener('mouseout', function() {
            this.style.textShadow = '0 0 30px gold';
        });
    }
}

document.addEventListener('DOMContentLoaded', addTitleGlowEffect);

// ===== DETECCIÓN DE DISPOSITIVO MÓVIL =====
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// ===== AJUSTES PARA MÓVILES =====
if (isMobileDevice()) {
    // Reducir cantidad de partículas en móviles
    document.addEventListener('DOMContentLoaded', function() {
        const particles = document.querySelectorAll('.particle');
        const hearts = document.querySelectorAll('.heart');
        
        // Ocultar algunas partículas para mejorar rendimiento
        particles.forEach((particle, index) => {
            if (index > 20) particle.style.display = 'none';
        });
        
        hearts.forEach((heart, index) => {
            if (index > 8) heart.style.display = 'none';
        });
    });
}

// ===== ESTATS DE RENDIMIENTO =====
console.log('%c❤️ San Valentín - Página Romántica ❤️', 'color: #dc143c; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cCreado con amor para el amor de mi vida 🌹', 'color: #ffd700; font-size: 14px;');
