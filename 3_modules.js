// CommonJS, every fil is module (by default)
// Modules - Encapsulated Code (only share minimum)

const names = require("./4_names")
const sayHi = require("./5_utils")
const data = require("./6_alternate-flavor")
require("./7_adding-value")

console.log(data)
sayHi('susan')
sayHi(names.john)
sayHi(names.peter)