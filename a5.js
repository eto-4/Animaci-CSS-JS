// Lletres iluminades
document.querySelectorAll('.letter p').forEach(p => {
    const text = p.textContent;
    p.innerHTML = [...text].map(char =>
        char === ' ' ? ' ' : `<span class="char">${char}</span>`
    ).join('');
    
    p.addEventListener('mouseenter', function() {
        const chars = this.querySelectorAll('.char');
        chars.forEach((char, i) => {
            setTimeout(() => {
                char.classList.add('glow');
                setTimeout(() => {
                    char.classList.remove('glow');
                }, 300);
            }, i * 50);
        });
    });
});


// Cors de petal:
function heart() {
    let heart = document.createElement('div');
    
    const isSpecial = Math.random() < 0.1;
    
    heart.setAttribute('class', isSpecial ? 'heart heart-special' : 'heart');
    document.body.appendChild(heart);
    heart.style.left = Math.random() * innerWidth + 'px';
    
    let size = Math.random() * 12;
    let duration = Math.random() * 3;
    
    heart.style.fontSize = 15 + size + 'px';
    heart.style.animationDuration = 2 + duration + 's';
    
    if (isSpecial) {
        heart.style.animationDuration = (6 + duration) + 's';
        heart.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const computedStyle = window.getComputedStyle(this);
            const transform = computedStyle.transform;

            const matrix = new DOMMatrix(transform);
            const currentY = matrix.m42;
            const currentRotation = Math.atan2(matrix.b, matrix.a) * (180 / Math.PI);

            this.style.setProperty('--current-y', `${currentY}px`);
            this.style.setProperty('--current-rotation', `${currentRotation}deg`);

            this.classList.add('explode');
            setTimeout(() => {
                if (document.body.contains(this)) {
                    document.body.removeChild(this);
                }
            }, 500);
        });
    } else {
        heart.style.animationDuration = (2 + duration) + 's';
    }

    setTimeout(function() {
        if (document.body.contains(heart)) {
            document.body.removeChild(heart);
        }
    }, 5000);
}
setInterval(function() {
    heart()
}, 290)

let lastInteraction = Date.now();

document.addEventListener('mousemove', () => lastInteraction = Date.now());
document.addEventListener('click', () => lastInteraction = Date.now());

setInterval(() => {
    if (Date.now() - lastInteraction > 10000) {
        document.querySelector('.envelope').classList.add('shake');
        setTimeout(() => {
            document.querySelector('.envelope').classList.remove('shake');
        }, 500);
    }
}, 5000);

// Slide up Once
window.addEventListener('load', () => {
    setTimeout(() => {
        const envelope = document.querySelector('.envelope');
        envelope.style.transition = 'transform 1.5s ease-out';
        envelope.style.transform = 'rotate(-15deg) translateY(0)';
    }, 500);
});