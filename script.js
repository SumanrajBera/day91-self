const canvas = document.querySelector("canvas")

canvas.width = innerWidth
canvas.height = innerHeight

const ctx = canvas.getContext("2d")

const colors = ['#2185C5', '#7ECEFD', '#FFF6E5', '#FF7F66']

let mouseState = false

let particles;

class Particle {
    constructor(x, y, rad, color) {
        this.x = x;
        this.y = y;
        this.rad = rad;
        this.color = color;
    }

    draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.rad, 0, Math.PI * 2, false)
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15
        ctx.fillStyle = this.color;
        ctx.fill()

    }
    update() {
        this.draw()
    }
}

function init() {
    particles = []

    for (let i = 0; i < 700; i++) {
        let canvasWidth = canvas.width + 300
        let canvasHeight = canvas.width + 300

        const x = Math.random() * canvasWidth - canvasWidth / 2
        const y = Math.random() * canvasHeight - canvasHeight / 2
        const rad = Math.random() * 2
        const col = colors[Math.floor(Math.random()*colors.length)]
        particles.push(new Particle(x, y, rad, col))
    }
}

canvas.addEventListener("mousedown", () => {
    mouseState = true
})

canvas.addEventListener("mouseup", () => {
    mouseState = false
})

let radians = 0
function animate() {
    requestAnimationFrame(animate)
    if(mouseState) {
        ctx.fillStyle = "rgba(0,0,0,0.02)"
    }else {
        ctx.fillStyle = "rgba(0,0,0,1)"
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.save()
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate(radians)

    for (let i = 0; i < 700; i++) {
        particles[i].draw()
    }

    ctx.restore()
    radians += 0.002
}

init()

animate()

window.onresize = () => {
    canvas.width = innerWidth
    canvas.height = innerHeight

    init()
}