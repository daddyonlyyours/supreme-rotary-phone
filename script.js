// Game State
let gameState = {
    prediction: null,
    result: null,
    isFlipping: false,
    stats: {
        totalFlips: 0,
        headsCount: 0,
        tailsCount: 0,
        wins: 0
    }
};

// DOM Elements
const coin = document.getElementById('coin');
const headsBtn = document.getElementById('headsBtn');
const tailsBtn = document.getElementById('tailsBtn');
const tossBtn = document.getElementById('tossBtn');
const resetBtn = document.getElementById('resetBtn');
const resultSection = document.getElementById('resultSection');
const resultText = document.getElementById('resultText');
const outcome = document.getElementById('outcome');

// Statistics Elements
const totalFlipsEl = document.getElementById('totalFlips');
const headsCountEl = document.getElementById('headsCount');
const tailsCountEl = document.getElementById('tailsCount');
const winRateEl = document.getElementById('winRate');

// Load saved stats from localStorage
function loadStats() {
    const saved = localStorage.getItem('coinTossStats');
    if (saved) {
        gameState.stats = JSON.parse(saved);
        updateStatsDisplay();
    }
}

// Save stats to localStorage
function saveStats() {
    localStorage.setItem('coinTossStats', JSON.stringify(gameState.stats));
}

// Update prediction selection
headsBtn.addEventListener('click', () => {
    setPrediction('heads');
});

tailsBtn.addEventListener('click', () => {
    setPrediction('tails');
});

function setPrediction(choice) {
    gameState.prediction = choice;
    
    // Update button styles
    headsBtn.classList.remove('active');
    tailsBtn.classList.remove('active');
    
    if (choice === 'heads') {
        headsBtn.classList.add('active');
    } else if (choice === 'tails') {
        tailsBtn.classList.add('active');
    }
}

// Flip the coin
tossBtn.addEventListener('click', flipCoin);

function flipCoin() {
    if (gameState.isFlipping || !gameState.prediction) {
        if (!gameState.prediction) {
            alert('Please make a prediction first!');
        }
        return;
    }

    gameState.isFlipping = true;
    tossBtn.disabled = true;
    resultSection.style.display = 'none';

    // Add flip animation
    coin.classList.remove('flip');
    // Trigger reflow to restart animation
    void coin.offsetWidth;
    coin.classList.add('flip');

    // Generate random result after animation
    setTimeout(() => {
        gameState.result = Math.random() < 0.5 ? 'heads' : 'tails';
        
        // Update coin face to show result
        updateCoinDisplay();
        
        // Check if prediction was correct
        const isWin = gameState.prediction === gameState.result;
        
        // Update stats
        gameState.stats.totalFlips++;
        if (gameState.result === 'heads') {
            gameState.stats.headsCount++;
        } else {
            gameState.stats.tailsCount++;
        }
        if (isWin) {
            gameState.stats.wins++;
        }
        saveStats();
        updateStatsDisplay();
        
        // Show result
        showResult(isWin);
        
        gameState.isFlipping = false;
        tossBtn.disabled = false;
    }, 600);
}

function updateCoinDisplay() {
    if (gameState.result === 'heads') {
        coin.style.transform = 'rotateY(0deg)';
    } else {
        coin.style.transform = 'rotateY(180deg)';
    }
}

function showResult(isWin) {
    const resultEmoji = gameState.result === 'heads' ? '👤' : '🪶';
    const resultName = gameState.result.charAt(0).toUpperCase() + gameState.result.slice(1);
    
    resultText.textContent = `${resultEmoji} Result: ${resultName}`;
    
    if (isWin) {
        outcome.textContent = '🎉 You Won! Great prediction!';
        outcome.className = 'outcome win';
    } else {
        outcome.textContent = `😢 You Lost! The coin showed ${gameState.result}.`;
        outcome.className = 'outcome lose';
    }
    
    resultSection.style.display = 'block';
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function updateStatsDisplay() {
    totalFlipsEl.textContent = gameState.stats.totalFlips;
    headsCountEl.textContent = gameState.stats.headsCount;
    tailsCountEl.textContent = gameState.stats.tailsCount;
    
    if (gameState.stats.totalFlips > 0) {
        const winPercentage = Math.round(
            (gameState.stats.wins / gameState.stats.totalFlips) * 100
        );
        winRateEl.textContent = winPercentage + '%';
    } else {
        winRateEl.textContent = '0%';
    }
}

// Reset button
resetBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all statistics?')) {
        gameState.stats = {
            totalFlips: 0,
            headsCount: 0,
            tailsCount: 0,
            wins: 0
        };
        gameState.prediction = null;
        gameState.result = null;
        
        headsBtn.classList.remove('active');
        tailsBtn.classList.remove('active');
        resultSection.style.display = 'none';
        coin.style.transform = 'rotateY(0deg)';
        coin.classList.remove('flip');
        
        saveStats();
        updateStatsDisplay();
    }
});

// Initialize
loadStats();
