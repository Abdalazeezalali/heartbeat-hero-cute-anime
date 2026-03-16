const noButton = document.getElementById('no-btn');
const yesButton = document.getElementById('yes-btn');
const title = document.getElementById('title');
const heroImg = document.getElementById('hero-img');
const btnContainer = document.getElementById('btn-container');
const mainCard = document.getElementById('main-card');

const noMessages = [
    "No",
    "Are you sure?",
    "Really really sure??",
    "Think again, Pookie!",
    "I'll be super sad...",
    "Very very very sad...",
    "My heart... it's breaking!",
    "Don't do this to me :(",
    "One more chance?",
    "PLEASE SAY YES!",
    "Fine, I'll cry now..."
];

let messageIndex = 0;
let yesButtonSize = 1.4;
let paddingMultiplier = 1;

noButton.addEventListener('click', () => {
    messageIndex = (messageIndex + 1) % noMessages.length;
    noButton.textContent = noMessages[messageIndex];

    // Aggressive growth for the Yes button
    yesButtonSize += 0.8;
    paddingMultiplier += 0.4;
    yesButton.style.fontSize = `${yesButtonSize}rem`;
    yesButton.style.padding = `${14 * paddingMultiplier}px ${32 * paddingMultiplier}px`;

    // Interaction effects
    heroImg.classList.remove('shake');
    void heroImg.offsetWidth;
    heroImg.classList.add('shake');

    // Image feedback
    const currentScale = Math.max(0.7, 1 - (messageIndex * 0.04));
    heroImg.style.transform = `scale(${currentScale})`;
    heroImg.style.filter = `grayscale(${messageIndex * 10}%)`;
});

yesButton.addEventListener('click', () => {
    title.textContent = "Yay! Best day ever! ❤️";
    title.className = "celebration-text";

    heroImg.style.transform = "scale(1.2)";
    heroImg.style.filter = "grayscale(0%)";
    heroImg.style.animation = "heartBeat 1s infinite ease-in-out";

    btnContainer.style.display = "none";
    document.body.style.backgroundColor = "#fdf2f8";

    mainCard.style.borderColor = "#f472b6";
    mainCard.style.transform = "scale(1.05)";

    // Create floating hearts
    setInterval(createHeart, 300);
});

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}