const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");

const box = 20; // Har bir katak o'lchami
let score = 0;

// Ilonning boshlang'ich holati
let snake = [{ x: 10 * box, y: 10 * box }];

// Ovqatning boshlang'ich joylashuvi
let food = {
    x: Math.floor(Math.random() * 19 + 1) * box,
    y: Math.floor(Math.random() * 19 + 1) * box
};

let d = ""; // Harakat yo'nalishi

// Klaviaturadan bosilgan tugmalarni eshitish
document.addEventListener("keydown", direction);

function direction(event) {
    if (event.keyCode == 37 && d != "RIGHT") d = "LEFT";
    else if (event.keyCode == 38 && d != "DOWN") d = "UP";
    else if (event.keyCode == 39 && d != "LEFT") d = "RIGHT";
    else if (event.keyCode == 40 && d != "UP") d = "DOWN";
}

// To'qnashuvni tekshirish (o'ziga o'zi urilishi)
function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}

// O'yinni chizish va yangilab turish funksiyasi
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ilonni chizish
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? "#4CAF50" : "#81C784"; // Boshi to'q yashil, tanasi och yashil
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "#111";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Ovqatni chizish
    ctx.fillStyle = "#FF5722"; // Qizil ovqat
    ctx.fillRect(food.x, food.y, box, box);

    // Ilonning eski bosh koordinatasi
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Yo'nalishga qarab keyingi harakat
    if (d == "LEFT") snakeX -= box;
    if (d == "UP") snakeY -= box;
    if (d == "RIGHT") snakeX += box;
    if (d == "DOWN") snakeY += box;

    // Agar ilon ovqatni yesa
    if (snakeX == food.x && snakeY == food.y) {
        score++;
        scoreElement.innerText = score;
        food = {
            x: Math.floor(Math.random() * 19 + 1) * box,
            y: Math.floor(Math.random() * 19 + 1) * box
        };
    } else {
        // Dumidan bitta katak olib tashlanadi (harakat davom etadi)
        snake.pop();
    }

    // Yangi bosh qism yaratish
    let newHead = { x: snakeX, y: snakeY };

    // Devorga yoki o'ziga urilishni tekshirish (Game Over)
    if (snakeX < 0 || snakeX >= canvas.width || snakeY < 0 || snakeY >= canvas.height || collision(newHead, snake)) {
        clearInterval(game);
        alert(`O'yin tugadi! Sizning balingiz: ${score}. Qayta o'ynash uchun sahifani yangilang.`);
        return;
    }

    snake.unshift(newHead);
}

// O'yin tezligi (har 100 millisekundda yangilanadi)
let game = setInterval(draw, 100);
