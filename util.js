function generateRandomColor() {
    let arr = []

    for(let i = 0; i < 3; i++) {
        const rand = Math.floor(Math.random() * 256)
        arr.push(rand)
    }

    return `rgb(${arr[0]}, ${arr[1]}, ${arr[2]})`
}

function parseColorCode(str) {
    return str.slice(0,3).toUpperCase() +  str.slice(3)
}

function generateRandomNumber(len) {
    return Math.floor(Math.random() * len)
}

// For Node tests (hs-test-web):
if (typeof module !== 'undefined') {
    module.exports = { generateRandomNumber, parseColorCode, generateRandomColor }
}

// For browser: attach to window so other scripts can use them
if (typeof window !== 'undefined') {
    window.generateRandomNumber = generateRandomNumber
    window.parseColorCode = parseColorCode
    window.generateRandomColor = generateRandomColor
}


