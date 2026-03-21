const fs=require('fs');
const path=require('path');
function getData(fileName){
    return new Promise((resolve,reject)=>{
        const loc=path.join(__dirname,fileName);
        fs.readFile(loc,{encoding:'utf-8'},(err,data)=>{
            if(err){
                reject(err)
            }
            else{
                resolve(data)
            }
        })
    })
}              

function writeData(fileName,data){
    
}
async function processData(){
    state1=await getData('input1.txt');
    state2=await(getData('input2.txt'));
    let data1=state1.split(' ');
    let data2=state2.split(' ');
}
