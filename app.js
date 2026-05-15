// Game State
let playerScore = 0;
let computerScore = 0;
let isRolling = false;

// DOM Elements
const playerDice = document.getElementById('player-dice');
const computerDice = document.getElementById('computer-dice');
const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const resultText = document.getElementById('result-text');
const rollBtn = document.getElementById('roll-btn');
const resetBtn = document.getElementById('reset-btn');

// Dice face configurations for values 1-6
const diceFaces = {
    1: [5], // Center dot
    2: [1, 9], // Top-left and bottom-right
    3: [1, 5, 9], // Diagonal
    4: [1, 3, 7, 9], // Four corners
    5: [1, 3, 5, 7, 9], // Four corners + center
    6: [1, 3, 4, 6, 7, 9] // Two columns
};

/**
 * Generate a random dice value between 1 and 6
 * @returns {number} Random dice value
 */
function getRandomDiceValue() {
    return Math.floor(Math.random() * 6) + 1;
}

/**
 * Update dice face based on value
 * @param {HTMLElement} diceElement - The dice element to update
 * @param {number} value - The dice value (1-6)
 */
function updateDiceFace(diceElement, value) {
    // Set data attribute for CSS styling
    diceElement.setAttribute('data-value', value);
    
    // Get all dots
    const dots = diceElement.querySelectorAll('.dot');
    
    // Reset all dots to visible
    dots.forEach(dot => {
        dot.style.display = 'flex';
    });
    
    // Hide dots based on dice value
    const visibleDots = diceFaces[value];
    dots.forEach((dot, index) => {
        if (!visibleDots.includes(index + 1)) {
            dot.style.display = 'none';
        }
    });
}

/**
 * Add rolling animation to dice
 * @param {HTMLElement} diceElement - The dice element to animate
 */
function addRollingAnimation(diceElement) {
    diceElement.classList.add('rolling');
    
    // Remove animation class after it completes
    setTimeout(() => {
        diceElement.classList.remove('rolling');
    }, 600);
}

/**
 * Update score display with highlight animation
 * @param {HTMLElement} scoreElement - The score element to update
 * @param {number} newScore - The new score value
 */
function updateScoreWithAnimation(scoreElement, newScore) {
    scoreElement.textContent = newScore;
    scoreElement.classList.add('highlight');
    
    // Remove highlight class after animation
    setTimeout(() => {
        scoreElement.classList.remove('highlight');
    }, 500);
}

/**
 * Determine the winner based on dice values
 * @param {number} playerValue - Player's dice value
 * @param {number} computerValue - Computer's dice value
 * @returns {string} Result message
 */
function determineWinner(playerValue, computerValue) {
    if (playerValue > computerValue) {
        playerScore++;
        return 'You Win! 🎉';
    } else if (computerValue > playerValue) {
        computerScore++;
        return 'Computer Wins! 🤖';
    } else {
        return "It's a Draw! 🤝";
    }
}

/**
 * Update result text with appropriate styling
 * @param {string} message - The result message
 * @param {string} type - The result type (win, lose, draw)
 */
function updateResultText(message, type) {
    resultText.textContent = message;
    
    // Remove all result classes
    resultText.classList.remove('win', 'lose', 'draw');
    
    // Add appropriate class based on result type
    if (type === 'win') {
        resultText.classList.add('win');
    } else if (type === 'lose') {
        resultText.classList.add('lose');
    } else {
        resultText.classList.add('draw');
    }
}

/**
 * Main roll dice function
 */
function rollDice() {
    // Prevent rolling if already rolling
    if (isRolling) return;
    
    isRolling = true;
    rollBtn.disabled = true;
    
    // Clear previous result
    resultText.textContent = 'Rolling...';
    resultText.classList.remove('win', 'lose', 'draw');
    
    // Add rolling animations
    addRollingAnimation(playerDice);
    addRollingAnimation(computerDice);
    
    // Generate random values
    const playerValue = getRandomDiceValue();
    const computerValue = getRandomDiceValue();
    
    // Update dice faces after animation
    setTimeout(() => {
        updateDiceFace(playerDice, playerValue);
        updateDiceFace(computerDice, computerValue);
        
        // Determine winner
        const result = determineWinner(playerValue, computerValue);
        
        // Update scores
        updateScoreWithAnimation(playerScoreDisplay, playerScore);
        updateScoreWithAnimation(computerScoreDisplay, computerScore);
        
        // Update result text with appropriate styling
        let resultType;
        if (result.includes('You Win')) {
            resultType = 'win';
        } else if (result.includes('Computer Wins')) {
            resultType = 'lose';
        } else {
            resultType = 'draw';
        }
        
        updateResultText(result, resultType);
        
        // Re-enable button
        isRolling = false;
        rollBtn.disabled = false;
    }, 600);
}

/**
 * Reset the game to initial state
 */
function resetGame() {
    // Reset scores
    playerScore = 0;
    computerScore = 0;
    
    // Update score displays
    playerScoreDisplay.textContent = '0';
    computerScoreDisplay.textContent = '0';
    
    // Reset dice to default (showing all dots)
    playerDice.setAttribute('data-value', '6');
    computerDice.setAttribute('data-value', '6');
    
    // Reset dice faces
    updateDiceFace(playerDice, 6);
    updateDiceFace(computerDice, 6);
    
    // Reset result text
    resultText.textContent = 'Roll the dice to start!';
    resultText.classList.remove('win', 'lose', 'draw');
    
    // Re-enable roll button if it was disabled
    isRolling = false;
    rollBtn.disabled = false;
}

/**
 * Initialize the game
 */
function initGame() {
    // Set initial dice values
    updateDiceFace(playerDice, 6);
    updateDiceFace(computerDice, 6);
    
    // Add event listeners
    rollBtn.addEventListener('click', rollDice);
    resetBtn.addEventListener('click', resetGame);
    
    // Add keyboard support
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.code === 'Enter') {
            e.preventDefault();
            if (!isRolling) {
                rollDice();
            }
        }
        if (e.code === 'KeyR') {
            resetGame();
        }
    });
    
    // Add touch feedback for mobile
    rollBtn.addEventListener('touchstart', () => {
        rollBtn.style.transform = 'translateY(-1px)';
    });
    
    rollBtn.addEventListener('touchend', () => {
        rollBtn.style.transform = '';
    });
    
    console.log('Dice Battle Game initialized successfully!');
}

// Initialize game when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}