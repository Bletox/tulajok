
const employee = {
    _name: 'Lengyel István',
    getName() {
        return this._name
    },

    setName(newName) {
        this._name = newName
    },

    get name() {
        return this._name
    },

    set name(newName) {
        this._name = newName  
    }
}

employee.name = 'Pite Irén'
console.log(employee.name)
// console.log(employee.getName())