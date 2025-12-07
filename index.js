
const colorBlockContainer = document.querySelector('.color-block-container')
const rgb = document.querySelector('#rgb-color')
const restartButton = document.querySelector('#restart')
const statusBar = document.querySelector('#status')



const COLOR_NUM = 6
const colorGame = new ColorGame(COLOR_NUM)


function renderBoard() {
    colorBlockContainer.innerHTML = ''
    const colors = colorGame.colors()
    rgb.innerText = parseColorCode(colorGame.correctColor)
    for(let i = 0; i < colors.length; i++) {
        // create div
        const div = document.createElement('div')

        // add class
        div.classList.add('color-block')

        console.log("called")

        // add background color for each block
        div.style.backgroundColor = colors[i]

        // append to color container
        colorBlockContainer.append(div)

        div.addEventListener('click', (e) => {
            const s = window.getComputedStyle(e.currentTarget).backgroundColor
            const isCorrect = colorGame.chooseColor(s)
            statusBar.innerText = isCorrect ? 'Correct!' : 'Try Again!'
            checkGuessAndUpdateGameState(
                isCorrect,
                colorBlockContainer,
                s,
                () => {
                div.style.display = 'none'
            })
        })
    }
}

function checkGuessAndUpdateGameState(isCorrect, parent, color, callbackIfFailed) {
    if(isCorrect) {
        Array.from(parent.children).forEach(child => {
            child.style.backgroundColor = color
        })
    } else {
        callbackIfFailed()
    }
}

function resetGame() {
    statusBar.innerText = 'Start Guessing!'
    colorGame.resetGame()
    renderBoard()
}

// At the bottom of index.js, replace your current line with:

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderBoard)
} else {
    // DOM is already ready, run it immediately
    renderBoard()
}
restartButton.addEventListener('click', resetGame)









