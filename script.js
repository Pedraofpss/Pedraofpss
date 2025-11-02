// Variáveis globais do YouTube Player
let youtubePlayer;
let isPlayerReady = false;

// Função chamada quando a API do YouTube está pronta
function onYouTubeIframeAPIReady() {
    youtubePlayer = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'WVZ6r-ld52k',
        playerVars: {
            autoplay: 1,
            loop: 1,
            playlist: 'WVZ6r-ld52k',
            controls: 0,
            showinfo: 0,
            rel: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            mute: 1,
            start: 0,
            enablejsapi: 1,
            origin: window.location.origin
        },
        events: {
            onReady: onPlayerReady,
            onStateChange: onPlayerStateChange
        }
    });
}

// Função chamada quando o player está pronto
function onPlayerReady(event) {
    isPlayerReady = true;
    youtubePlayer.playVideo();
    
    setTimeout(() => {
        youtubePlayer.unMute();
        youtubePlayer.setVolume(30);
        startReelAnimation();
        updateSongTitle('Valorant Music');
    }, 1000);
    
    setTimeout(() => {
        if (youtubePlayer.isMuted()) {
            youtubePlayer.unMute();
        }
    }, 2000);
}

// Função chamada quando o estado do player muda
function onPlayerStateChange(event) {
    const musicIcon = document.querySelector('#music-toggle i');
    
    if (event.data === YT.PlayerState.PLAYING) {
        musicIcon.className = 'fas fa-pause';
        startReelAnimation();
    } else if (event.data === YT.PlayerState.PAUSED) {
        musicIcon.className = 'fas fa-play';
        stopReelAnimation();
    }
}

// Player de Fita K7
document.addEventListener('DOMContentLoaded', function() {
    
    // Modal Setup
    const setupBtn = document.getElementById('setup-btn');
    const setupModal = document.getElementById('setup-modal');
    const closeModal = document.querySelector('.close-modal');
    
    if (setupBtn && setupModal && closeModal) {
        setupBtn.addEventListener('click', function(e) {
            e.preventDefault();
            setupModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        closeModal.addEventListener('click', function() {
            setupModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        window.addEventListener('click', function(e) {
            if (e.target === setupModal) {
                setupModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
        
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && setupModal.classList.contains('active')) {
                setupModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    const musicToggle = document.getElementById('music-toggle');
    const stopBtn = document.querySelector('.stop');
    const musicIcon = musicToggle.querySelector('i');
    const leftReel = document.querySelector('.left-reel');
    const rightReel = document.querySelector('.right-reel');
    const songTitle = document.querySelector('.song-title');
    
    // Simular carregamento da música do YouTube
    // Nota: Para usar a música real do YouTube, você precisará converter o vídeo para MP3
    // e hospedar o arquivo ou usar uma API de streaming
    
    // Funções para animar os rolos da fita
    window.startReelAnimation = () => {
        leftReel.classList.add('spinning');
        rightReel.classList.add('spinning');
    };
    
    window.stopReelAnimation = () => {
        leftReel.classList.remove('spinning');
        rightReel.classList.remove('spinning');
    };
    
    // Função para atualizar título da música
    window.updateSongTitle = (title) => {
        if (songTitle) {
            songTitle.textContent = title;
        }
    };
    
    // Função para garantir que o YouTube player funcione
    const ensureYouTubePlay = () => {
        if (isPlayerReady && youtubePlayer) {
            youtubePlayer.playVideo();
            startReelAnimation();
        }
    };
    
    // Tentar tocar imediatamente quando DOM carregar
    setTimeout(ensureYouTubePlay, 500);
    setTimeout(ensureYouTubePlay, 1500);
    setTimeout(ensureYouTubePlay, 3000);
    
    // Tentar tocar em QUALQUER interação do usuário
    ['click', 'touchstart', 'keydown', 'mousemove', 'scroll', 'mouseenter'].forEach(event => {
        document.addEventListener(event, ensureYouTubePlay, { once: true });
    });
    
    // Forçar reprodução quando a janela ganhar foco
    window.addEventListener('focus', ensureYouTubePlay);
    
    // Tentar quando a página estiver totalmente carregada
    window.addEventListener('load', () => {
        setTimeout(ensureYouTubePlay, 100);
        setTimeout(ensureYouTubePlay, 500);
    });
    
    // Sistema de monitoramento contínuo (primeiros 10 segundos)
    let attempts = 0;
    const maxAttempts = 20;
    const autoplayInterval = setInterval(() => {
        attempts++;
        
        if (isPlayerReady && youtubePlayer) {
            const state = youtubePlayer.getPlayerState();
            
            // Se não estiver tocando, tentar tocar
            if (state !== YT.PlayerState.PLAYING) {
                youtubePlayer.playVideo();
            } else {
                // Se conseguiu tocar, parar o monitoramento
                clearInterval(autoplayInterval);
            }
        }
        
        // Parar após 10 segundos
        if (attempts >= maxAttempts) {
            clearInterval(autoplayInterval);
        }
    }, 500);
    
    // Controle do botão play/pause
    musicToggle.addEventListener('click', function() {
        if (!isPlayerReady || !youtubePlayer) return;
        
        const playerState = youtubePlayer.getPlayerState();
        
        if (playerState === YT.PlayerState.PLAYING) {
            youtubePlayer.pauseVideo();
            updateSongTitle('Paused');
        } else {
            youtubePlayer.playVideo();
            updateSongTitle('Valorant Music');
        }
    });
    
    // Controle do botão stop
    stopBtn.addEventListener('click', function() {
        if (!isPlayerReady || !youtubePlayer) return;
        
        youtubePlayer.pauseVideo();
        youtubePlayer.seekTo(0);
        musicIcon.className = 'fas fa-play';
        stopReelAnimation();
        updateSongTitle('Stopped');
    });
    
    // Smooth scroll para navegação
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Animação do carrossel
    const carousel = document.querySelector('.carousel');
    const slides = document.querySelectorAll('.slide');
    
    if (carousel && slides.length > 0) {
        // Duplicar slides para efeito infinito
        slides.forEach(slide => {
            const clone = slide.cloneNode(true);
            carousel.appendChild(clone);
        });
    }
    
    // Efeito de hover nos cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animação de entrada dos elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Aplicar animação de entrada a elementos específicos
    const animatedElements = document.querySelectorAll('.stat-card, .slide, .social-btn');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Efeito de partículas no fundo (opcional)
    createParticles();
});

// Função para criar efeito de partículas
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    document.body.appendChild(particlesContainer);
    
    // Criar partículas
    for (let i = 0; i < 50; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: #FFD700;
        border-radius: 50%;
        opacity: 0.5;
        animation: float ${Math.random() * 10 + 5}s linear infinite;
    `;
    
    // Posição inicial aleatória
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    container.appendChild(particle);
    
    // Remover e recriar partícula após animação
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            createParticle(container);
        }
    }, (Math.random() * 10 + 5) * 1000);
}

// Adicionar CSS para animação das partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.5;
        }
        90% {
            opacity: 0.5;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .particles-container {
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Função para detectar se o usuário está em dispositivo móvel
function isMobile() {
    return window.innerWidth <= 768;
}

// Ajustar velocidade do carrossel em dispositivos móveis
if (isMobile()) {
    const carousel = document.querySelector('.carousel');
    if (carousel) {
        carousel.style.animationDuration = '25s';
    }
}

// Adicionar efeito de loading
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Easter egg - Konami Code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.length === konamiSequence.length && 
        konamiCode.every((code, index) => code === konamiSequence[index])) {
        
        // Easter egg ativado!
        document.body.style.filter = 'hue-rotate(180deg)';
        
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000);
        
        konamiCode = [];
    }
});