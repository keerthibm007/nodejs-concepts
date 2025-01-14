//ASyncronous

const {readFile, writeFile} = require('fs')

console.log("start")
// if we dont mention utf8 then it will read as buffer
readFile('./content/subfolder/first.txt','utf8',(err,data)=>{
    if(err){
        console.log(err)
        return
    }
    
    const first = data
    readFile('./content/subfolder/second.txt','utf8',(err, data)=>{
        if(err){
            console.log(err)
            return
        }

        const sec = data
        writeFile(
            './content/subfolder/result-aSync.txt',
            `Here is the result: ${first}, ${sec}`,
            (err, data)=>{
                if(err){
                    console.log(err)
                    return
                }
                console.log("Done with the task") 
            }
        )
    })
})
console.log("Starting next line")