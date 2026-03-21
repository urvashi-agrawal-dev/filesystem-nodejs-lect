const fs =require('fs');
const path=require('path');
function getData(fileName){
    return new Promise((resolve,reject)=>{
        const loc=path.join(__dirname,fileName);
        fs.readFile(loc,{encoding:'utf-8'},(err,data)=>{
            if(err){
                reject(err)
            }
            else {
                resolve(data)
            }
        })
    })
}


getData('input1.txt')
    .then((x)=>{
        getData('input2.txt')
            .then((y))
    })