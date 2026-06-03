
String.prototype.kiír = function() {
    console.log(this.valueOf())
}

var nev = 'János'
nev.kiír()

var city = 'Szeged'
city.kiír()

function Jatekos(nev) {
    this.nev = nev
    // this.koszont = function() {
    //     console.log(`Szia ${this.nev}`)
    // }
}

Jatekos.prototype.koszont = function() {
    console.log(`Szia ${this.nev}`)
}

const dani = new Jatekos('Dániel')
const pet = new Jatekos('Péter')
dani.koszont()