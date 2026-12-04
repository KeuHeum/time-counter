// Original Source: https://kmkblog.tistory.com/292?category=1065511

let canvas, ctx;
let W, H;
let mp = 150; // Max Particles
let particles = [];
let angle = 0;
let confettiActive = true;
let reactivationTimerHandler;
let animationHandler;

// Objects
let particleColors = {
    colorOptions: ["DodgerBlue", "OliveDrab", "Gold", "pink", 
                   "SlateBlue", "lightblue", "Violet", "PaleGreen",
                   "SteelBlue", "SandyBrown", "Chocolate", "Crimson"],
    colorIndex: 0,
    colorThreshold: 10,
    getColor: function () {
        this.colorIndex = (this.colorIndex + 1) % this.colorThreshold
        return this.colorOptions[this.colorIndex];
    }
}

function RandomFromTo(from, to) {
    return Math.floor(Math.random() * (to - from + 1) + from);
}

function confettiParticle(color) {
    this.x = Math.random() * W; // x-coordinate
    this.y = (Math.random() * H) - H; //y-coordinate
    this.r = RandomFromTo(10, 15); //radius;
    this.d = (Math.random() * mp) + 10; //density;
    this.color = color;
    this.tilt = Math.floor(Math.random() * 10) - 10;
    this.tiltAngleIncremental = (Math.random() * 0.07) + .05;
    this.tiltAngle = 0;

    this.draw = function () {
        ctx.beginPath();
        ctx.lineWidth = this.r / 2;
        ctx.strokeStyle = this.color;
        ctx.moveTo(this.x + this.tilt + (this.r / 4), this.y);
        ctx.lineTo(this.x + this.tilt, this.y + this.tilt + (this.r / 4));
        ctx.stroke();
    }
}

function InitializeConfetti() {
    particles = [];
    for (let i = 0; i < mp; i++) {
        let particleColor = particleColors.getColor();
        particles.push(new confettiParticle(particleColor));
    }
}

function Draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < mp; i++) {
        particles[i].draw();
    }
    Update();
}

function Update() {
    let remainingFlakes = 0;
    let particle;
    angle += 0.01;

    for (let i = 0; i < mp; i++) {
        particle = particles[i];

        if (!confettiActive && particle.y < -15) {
            particle.y = H + 100;
            continue;
        }

        stepParticle(particle, i);

        if (particle.y <= H) {
            remainingFlakes++;
        }
        CheckForReposition(particle, i);
    }

    if (remainingFlakes === 0) {
        ClearConfetti();
    }
}

function CheckForReposition(particle, index) {
    if ((particle.x > W + 20 || particle.x < -20 || particle.y > H) && confettiActive) {
        if (index % 5 > 0 || index % 2 == 0) //66.67% of the flakes
        {
            repositionParticle(particle, Math.random() * W, -10, Math.floor(Math.random() * 10) - 20);
        } else {
            if (Math.sin(angle) > 0) {
                //Enter from the left
                repositionParticle(particle, -20, Math.random() * H, Math.floor(Math.random() * 10) - 20);
            } else {
                //Enter from the right
                repositionParticle(particle, W + 20, Math.random() * H, Math.floor(Math.random() * 10) - 20);
            }
        }
    }
}

function stepParticle(particle, particleIndex) {
    particle.tiltAngle += particle.tiltAngleIncremental;
    particle.y += (Math.cos(angle + particle.d) + 3 + particle.r / 2) / 2;
    particle.x += Math.sin(angle);
    particle.tilt = (Math.sin(particle.tiltAngle - (particleIndex / 3))) * 15;
}

function repositionParticle(particle, xCoordinate, yCoordinate, tilt) {
    particle.x = xCoordinate;
    particle.y = yCoordinate;
    particle.tilt = tilt;
}


// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('confetti');
    ctx = canvas.getContext('2d');

    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
});

window.addEventListener('resize', function(){
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
});

// Control Confetti
function StartConfetti() {
    confettiActive = true;
    ClearConfetti();
    InitializeConfetti();

    (function animloop() {
        animationHandler = requestAnimationFrame(animloop);
        return Draw();
    })();
}

function DeactivateConfetti() {
    confettiActive = false;
}

function ClearConfetti() {
    if (animationHandler) {
        cancelAnimationFrame(animationHandler);
    }
    if (ctx == undefined) return;
    ctx.clearRect(0, 0, W, H);
}
