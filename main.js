const input = document.querySelector('.input')
const button = document.querySelector('.btn')
const gameTime = document.querySelector('.time')
const gameZone = document.querySelector('.game__box')
const colors = ['red', 'purple', 'pink', 'green', 'white', 'yellow']
const shapes = ['polygon(40% 45%, 50% 0, 60% 45%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%)',
    'polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%)',
    'polygon(0 0, 0 100%, 100% 0, 100% 100%)',
    'circle(50% at 50% 50%)',
    'polygon(20% 0%, 80% 0%, 100% 40%, 100% 58%, 80% 100%, 20% 100%, 0 61%, 0 40%)'
]

let interval = 0
let score = 0
let time = 0

button.addEventListener('click', () => {
    if (input.value > 4) {
        time = input.value
        input.value = ''
        gameZone.innerHTML = ''
        startGame()
    } else {
        alert('для старта число должно больше 4')
    }
    score = 0
})

gameZone.addEventListener('click', (event) => {
    if (event.target.classList.contains('ball')) {
        score++
        event.target.remove()
        createBall()
    }
})

function startGame() {
    button.disabled = true
    gameTime.innerHTML = time
    interval = setInterval(() => decreaseTime(), 1000)
    createBall()
}

function decreaseTime() {
    if (time == 1) {
        gameTime.innerHTML = 0
        endGame()
    }else {
        gameTime.innerHTML = --time
    }
}

function endGame() {
    gameZone.innerHTML = `<h2 class ='text'>Вы набрали: ${score} баллов</h2>`
    clearInterval(interval)
}

function createBall() {
    let ball = document.createElement('div')
    ball.classList.add('ball')

    ball.style.clipPath = shapes[random(0, shapes.length - 1)]

    let ballSize = random(25, 65)

    ball.style.width = ballSize + 'px'
    ball.style.height = ballSize + 'px'

    ball.style.background = getRandomColor()

    let params = gameZone.getBoundingClientRect()

    let leftValue = random(0, params.width - ballSize)
    let topValue = random(0, params.height - ballSize)

    ball.style.left = leftValue + 'px'
    ball.style.top = topValue + 'px'

    gameZone.append(ball)
}

function getRandomColor() {
    let index = Math.floor(Math.random() * colors.length)
    return colors[index]
}

function random(min, max) {
    return Math.floor(Math.random() * (max + 1 - min) + min)
}


