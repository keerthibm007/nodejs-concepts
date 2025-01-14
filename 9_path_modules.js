const path = require('path')
console.log(path.sep)

const filePath = path.join('/content','subfolder','text.txt')
console.log(filePath)
// to get only the last file name use basename

const base = path.basename(filePath)
console.log(base)

const absolute = path.resolve(__dirname,'content','subfolder','text.txt')
console.log(absolute)