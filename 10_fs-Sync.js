//Synchronous 
// content folder is utilised


/*const fs = require('fs')
const read = fs.readFileSync()
const write = fs.writeFileSync()*/

//Here the content present in first.txt and second .txt will be read
const {readFileSync, writeFileSync} = require('fs')

console.log("start")
const first = readFileSync('./content/subfolder/first.txt','utf8')
const sec = readFileSync('./content/subfolder/second.txt','utf8')

//console.log(first, sec)

// this create a file called result-Sync and write our content there
// to append the same content we use flag: 'a'
writeFileSync(
    './content/subfolder/result-Sync.txt',
    `Here is the result: ${first}, ${sec}`,
    {flag: 'a'}
)
console.log("Done with the task")
console.log("Starting next line")