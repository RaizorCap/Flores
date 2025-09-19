
// Mensajes de amor personalizados
const loveMessages = [
    "Anahí, tu pelo es como seda dorada que brilla bajo el sol, cada mechón es perfecto y me hipnotiza cuando lo mueves 💛✨",

    "Tus ojos café son como dos universos llenos de calidez y ternura, me pierdo en ellos y encuentro mi hogar 🤎💫",

    "Tu sonrisa encantadora es mi lugar favorito en el mundo, iluminas todo a tu alrededor y haces que mi corazón baile de felicidad 😊💖",

    "Tus labios suaves son como pétalos de rosa, perfectos y delicados, y cuando sonríes el mundo se vuelve más hermoso 🌹💋",

    "Tu piel suave es como la seda más fina, cada caricia es un regalo del cielo y me hace sentir el hombre más afortunado 🌸✨",

    "Tu carita linda es una obra de arte perfecta, cada rasgo es hermoso y cuando me miras siento que toco las estrellas ⭐😍",

    "Tus abrazos de amor son mi refugio perfecto, en tus brazos encuentro paz, calidez y todo el amor del universo 🤗💕",

    "Anahí, tienes un corazón encantador que late con tanta bondad y amor, eres la persona más especial que existe 💝👑",

    "Te amo con cada fibra de mi ser, eres mi sol, mi luna, mis estrellas y mi infinito. Eres simplemente perfecta 🌟💞",

    "Eres mi sueño hecho realidad, mi mejor regalo, mi amor eterno. Este 21 de septiembre quiero que sepas que eres TODO para mí 🌻👸"
];

// Contador de flores abiertas
let flowersOpened = 0;

// Crear efectos de fondo
function createBackgroundEffects() {
    const bgEffects = document.getElementById('bgEffects');

    // Crear partículas flotantes
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 3 + 5) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';

        bgEffects.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 8000);
    }, 800);

    // Crear corazones flotantes
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.textContent = ['💛', '💖', '✨', '🌟', '🦋'][Math.floor(Math.random() * 5)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 2 + 8) + 's';

        bgEffects.appendChild(heart);

        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 10000);
    }, 1200);
}

// Abrir campo de flores
function openFlowerField() {
    const invitationCard = document.getElementById('invitationCard');
    const flowerField = document.getElementById('flowerField');

    // Animar salida de la invitación
    invitationCard.style.animation = 'cardEntrance 1s ease-in reverse';

    setTimeout(() => {
        invitationCard.style.display = 'none';
        flowerField.classList.add('field-active');
        createSparkles();
        createFloatingElements();

        // Vibración si está disponible
        if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100]);
        }
    }, 1000);
}

// Mostrar mensaje de amor
function showMessage(index) {
    // Remover mensaje anterior si existe
    const existingMessage = document.querySelector('.love-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Incrementar contador de flores abiertas
    flowersOpened++;

    const message = document.createElement('div');
    message.className = 'love-message';
    message.innerHTML = `
                <button class="close-message" onclick="this.parentElement.remove()">×</button>
                ${loveMessages[index]}
            `;

    // Posicionar el mensaje
    const flower = document.querySelectorAll('.flower')[index];
    const rect = flower.getBoundingClientRect();

    let left = rect.left + rect.width / 2 - 160;
    let top = rect.top - 150;

    // Ajustar si se sale de pantalla
    if (left < 10) left = 10;
    if (left + 320 > window.innerWidth - 10) left = window.innerWidth - 330;
    if (top < 10) top = rect.bottom + 20;

    message.style.left = left + 'px';
    message.style.top = top + 'px';

    document.body.appendChild(message);

    setTimeout(() => {
        message.classList.add('show');

        // Vibración suave
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    }, 100);

    // Crear partículas alrededor del mensaje
    createMessageParticles(left + 160, top + 75);

    // Auto-remover después de 6 segundos
    setTimeout(() => {
        if (message.parentElement) {
            message.style.animation = 'messageFloat 0.5s ease-out reverse';
            setTimeout(() => {
                if (message.parentNode) {
                    message.remove();
                }
            }, 500);
        }
    }, 6000);

    // Verificar si todas las flores han sido abiertas
    if (flowersOpened === 10) {
        setTimeout(() => {
            showFinalMessage();
        }, 3000);
    }
}

// Mostrar mensaje final especial
function showFinalMessage() {
    const finalMessage = document.createElement('div');
    finalMessage.className = 'final-message';
    finalMessage.innerHTML = `
                <div class="final-message-title">💕 Mi corazón late por ti 💕</div>
                <div class="final-message-text">
                    Anahí, después de abrir todas estas flores y revelarte mis sentimientos más profundos, 
                    quiero invitarte a que pensemos juntos en algo muy especial...<br><br>
                    ¿Te gustaría que planeemos algo hermoso que nos acerque mucho más 
                    y nos permita ser pareja muy pronto? 💖<br><br>
                    Mi corazón ya tiene la respuesta, solo espero que el tuyo también... ✨
                </div>
                <button class="final-close-button" onclick="this.parentElement.remove()">
                    Con todo mi amor 💛
                </button>
            `;

    document.body.appendChild(finalMessage);

    setTimeout(() => {
        finalMessage.classList.add('show');

        // Vibración especial
        if (navigator.vibrate) {
            navigator.vibrate([200, 100, 200, 100, 400]);
        }

        // Crear efectos especiales alrededor del mensaje final
        createFinalMessageEffects();
    }, 500);
}

// Crear efectos especiales para el mensaje final
function createFinalMessageEffects() {
    const colors = ['#FFD700', '#FF6B9D', '#4ECDC4', '#9B59B6', '#FFA500'];
    const center = {
        x: window.innerWidth / 2,
        y: window.innerHeight / 2
    };

    // Crear explosión de corazones
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'absolute';
            heart.style.fontSize = '2rem';
            heart.style.left = center.x + 'px';
            heart.style.top = center.y + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '250';
            heart.textContent = ['💖', '💕', '💝', '💗', '💓', '💞'][Math.floor(Math.random() * 6)];
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];

            document.body.appendChild(heart);

            const angle = (i / 20) * Math.PI * 2;
            const distance = 100 + Math.random() * 100;
            const endX = center.x + Math.cos(angle) * distance;
            const endY = center.y + Math.sin(angle) * distance;

            const startTime = performance.now();

            function animateHeart(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / 2000, 1);

                if (progress < 1) {
                    const currentX = center.x + (endX - center.x) * progress;
                    const currentY = center.y + (endY - center.y) * progress;
                    const scale = Math.sin(progress * Math.PI) * 1.5;
                    const opacity = Math.sin(progress * Math.PI);

                    heart.style.left = currentX + 'px';
                    heart.style.top = currentY + 'px';
                    heart.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${progress * 360}deg)`;
                    heart.style.opacity = opacity;

                    requestAnimationFrame(animateHeart);
                } else {
                    if (heart.parentNode) {
                        heart.remove();
                    }
                }
            }

            requestAnimationFrame(animateHeart);
        }, i * 100);
    }

    // Crear lluvia de pétalos dorados
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const petal = document.createElement('div');
            petal.style.position = 'absolute';
            petal.style.width = '12px';
            petal.style.height = '16px';
            petal.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
            petal.style.borderRadius = '50% 50% 50% 50% / 60% 60% 40% 40%';
            petal.style.left = Math.random() * window.innerWidth + 'px';
            petal.style.top = '-20px';
            petal.style.pointerEvents = 'none';
            petal.style.zIndex = '250';
            petal.style.boxShadow = '0 0 8px rgba(255, 215, 0, 0.6)';

            document.body.appendChild(petal);

            const startTime = performance.now();
            const duration = Math.random() * 2000 + 3000;
            const startX = parseFloat(petal.style.left);

            function animatePetal(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = elapsed / duration;

                if (progress < 1 && petal.parentNode) {
                    const y = progress * (window.innerHeight + 50);
                    const x = startX + Math.sin(progress * Math.PI * 4) * 30;
                    const rotation = progress * 360;
                    const opacity = Math.sin(progress * Math.PI) * 0.8;

                    petal.style.top = y + 'px';
                    petal.style.left = x + 'px';
                    petal.style.transform = `rotate(${rotation}deg)`;
                    petal.style.opacity = opacity;

                    requestAnimationFrame(animatePetal);
                } else {
                    if (petal.parentNode) {
                        petal.remove();
                    }
                }
            }

            requestAnimationFrame(animatePetal);
        }, i * 200);
    }
}

// Crear partículas alrededor del mensaje
function createMessageParticles(centerX, centerY) {
    const colors = ['#FFD700', '#FF6B9D', '#4ECDC4', '#9B59B6'];

    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '300';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;

        const angle = (i / 8) * Math.PI * 2;
        const distance = 40 + Math.random() * 20;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;

        document.body.appendChild(particle);

        const startTime = performance.now();

        function animateParticle(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / 1500, 1);

            if (progress < 1) {
                const currentX = centerX + (endX - centerX) * progress;
                const currentY = centerY + (endY - centerY) * progress;
                const scale = Math.sin(progress * Math.PI);
                const opacity = 1 - progress;

                particle.style.left = currentX + 'px';
                particle.style.top = currentY + 'px';
                particle.style.transform = `translate(-50%, -50%) scale(${scale})`;
                particle.style.opacity = opacity;

                requestAnimationFrame(animateParticle);
            } else {
                if (particle.parentNode) {
                    particle.remove();
                }
            }
        }

        requestAnimationFrame(animateParticle);
    }
}

// Crear efectos de brillo
function createSparkles() {
    setInterval(() => {
        for (let i = 0; i < 2; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.boxShadow = '0 0 10px #FFD700';

            const field = document.getElementById('flowerField');
            if (field) {
                field.appendChild(sparkle);
            }

            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.remove();
                }
            }, 3000);
        }
    }, 500);
}

// Crear elementos flotantes en el campo
function createFloatingElements() {
    const field = document.getElementById('flowerField');
    if (!field) return;

    const elements = ['🦋', '✨', '🌟', '💫'];

    setInterval(() => {
        const element = document.createElement('div');
        element.style.position = 'absolute';
        element.style.fontSize = '1.5rem';
        element.style.left = Math.random() * 100 + '%';
        element.style.top = '100%';
        element.style.pointerEvents = 'none';
        element.style.zIndex = '50';
        element.textContent = elements[Math.floor(Math.random() * elements.length)];
        element.style.opacity = '0.8';

        field.appendChild(element);

        const startTime = performance.now();
        const duration = Math.random() * 2000 + 4000;

        function animateElement(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = elapsed / duration;

            if (progress < 1 && element.parentNode) {
                const y = window.innerHeight - (progress * (window.innerHeight + 50));
                const x = parseFloat(element.style.left) + Math.sin(progress * Math.PI * 2) * 20;
                const rotation = progress * 360;
                const opacity = Math.sin(progress * Math.PI) * 0.8;

                element.style.top = y + 'px';
                element.style.left = x + '%';
                element.style.transform = `rotate(${rotation}deg)`;
                element.style.opacity = opacity;

                requestAnimationFrame(animateElement);
            } else {
                if (element.parentNode) {
                    element.remove();
                }
            }
        }

        requestAnimationFrame(animateElement);
    }, 2000);
}

// Efectos para flores
document.addEventListener('DOMContentLoaded', function () {
    const flowers = document.querySelectorAll('.flower');

    flowers.forEach((flower, index) => {
        flower.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.2) rotate(-5deg)';
            this.style.filter = 'brightness(1.3) saturate(1.2)';

            const rect = this.getBoundingClientRect();
            createMiniExplosion(rect.left + rect.width / 2, rect.top + rect.height / 2);

            if (navigator.vibrate) {
                navigator.vibrate(20);
            }
        });

        flower.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.filter = 'brightness(1) saturate(1)';
        });
    });

    createBackgroundEffects();
});

// Crear mini explosión
function createMiniExplosion(x, y) {
    const colors = ['#FFD700', '#FFA500', '#FF6B9D'];

    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '200';
        particle.style.boxShadow = `0 0 8px ${particle.style.background}`;

        document.body.appendChild(particle);

        const angle = (i / 5) * Math.PI * 2;
        const distance = 15 + Math.random() * 10;
        const endX = x + Math.cos(angle) * distance;
        const endY = y + Math.sin(angle) * distance;

        const startTime = performance.now();

        function animateMini(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / 400, 1);

            if (progress < 1) {
                const currentX = x + (endX - x) * progress;
                const currentY = y + (endY - y) * progress;
                const scale = 1 - progress;
                const opacity = 1 - progress;

                particle.style.left = currentX + 'px';
                particle.style.top = currentY + 'px';
                particle.style.transform = `translate(-50%, -50%) scale(${scale})`;
                particle.style.opacity = opacity;

                requestAnimationFrame(animateMini);
            } else {
                if (particle.parentNode) {
                    particle.remove();
                }
            }
        }

        requestAnimationFrame(animateMini);
    }
}

// Efectos de teclado
document.addEventListener('keydown', function (e) {
    if (e.code === 'Space' && document.getElementById('invitationCard').style.display !== 'none') {
        e.preventDefault();
        openFlowerField();
    }

    if (e.code.startsWith('Digit') && document.querySelector('.field-active')) {
        const num = parseInt(e.code.replace('Digit', ''));
        if (num >= 1 && num <= 10) {
            showMessage(num - 1);
        }
    }
});

// Prevenir zoom en dispositivos móviles
document.addEventListener('gesturestart', function (e) {
    e.preventDefault();
});

document.addEventListener('gesturechange', function (e) {
    e.preventDefault();
});

// Efectos táctiles
document.addEventListener('touchstart', function (e) {
    if (e.touches.length === 1) {
        const touch = e.touches[0];
        createTouchEffect(touch.clientX, touch.clientY);
    }
});

function createTouchEffect(x, y) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '50px';
    ripple.style.height = '50px';
    ripple.style.background = 'radial-gradient(circle, rgba(255, 215, 0, 0.4), transparent)';
    ripple.style.borderRadius = '50%';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    ripple.style.pointerEvents = 'none';
    ripple.style.zIndex = '1000';

    document.body.appendChild(ripple);

    const startTime = performance.now();

    function animateRipple(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / 500, 1);

        if (progress < 1) {
            const scale = progress * 2;
            const opacity = 0.4 * (1 - progress);

            ripple.style.transform = `translate(-50%, -50%) scale(${scale})`;
            ripple.style.opacity = opacity;

            requestAnimationFrame(animateRipple);
        } else {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }
    }

    requestAnimationFrame(animateRipple);
}

// Limpiar elementos periódicamente
setInterval(() => {
    const particles = document.querySelectorAll('.floating-particle, .heart-particle, .sparkle');
    particles.forEach(particle => {
        if (!particle.parentNode) return;
        const rect = particle.getBoundingClientRect();
        if (rect.top < -100 || rect.top > window.innerHeight + 100) {
            particle.remove();
        }
    });
}, 5000);
