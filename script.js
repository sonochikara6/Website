function startBeing() {
    let seconds = 10;
    const display = document.getElementById('timer-display');
    const startBtn = document.getElementById('start-btn');
    
    startBtn.disabled = true; // Disable during the "Being" phase
    
    const countdown = setInterval(() => {
        seconds--;
        display.innerText = seconds;
        
        if (seconds <= 0) {
            clearInterval(countdown);
            display.innerText = "You exist.";
            startBtn.innerText = "Try again?";
            startBtn.disabled = false;
        }
    }, 1000);
}