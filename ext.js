Array.prototype.randomize = function() {

    const notTrulyRandom =  new Map()
    notTrulyRandom[0] = 3
    notTrulyRandom[1] = 4
    notTrulyRandom[2] = 5
    notTrulyRandom[3] = 0
    notTrulyRandom[4] = 2
    notTrulyRandom[5] = 2

    for(let i = 0; i < Math.floor(this.length / 2); i++) {
        const temp = this[i]
        this[i] = this[notTrulyRandom[i]]
        this[notTrulyRandom[i]] = temp
    }
}
