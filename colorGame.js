class ColorGame {
    #colors = [];
    correctColor = ""

    constructor (num) {
        this.#colors = Array(num)
        this.#generateAndFillColors()
        this.correctColor = this.#randomColor()
    }

    colors() {
        return this.#colors
    }

    chooseColor (color) {
        return this.correctColor === color;
    }

    #resetColor () {
        this.correctColor = this.#randomColor()
    }

    resetGame() {
        this.#generateAndFillColors()
        this.#resetColor()
    }

    #randomColor() {
        return this.#colors[generateRandomNumber(this.#colors.length)];
    }

    #generateAndFillColors() {
        this.#colors = Array.from({ length: this.#colors.length }, () => generateRandomColor())
    }

}

// Expose to browser
if (typeof window !== 'undefined') {
    window.ColorGame = ColorGame
}