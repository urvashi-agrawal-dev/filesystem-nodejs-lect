const fs=require('fs');
const path=require('path');
function getData(fileName){
    return new Promise((resolve,reject)=>{
        const loc=path.join(__dirname,fileName);
        fs.readFile(loc,{encoding:'utf-8'},(err,data)=>{ // or dataToString()
            if(err){
                reject(err)
            }
            else{
                resolve(data)
            }
        })
    })
}



getData('input1.txt')
    .then((x)=>{
        
        getData('input2.txt')
            .then((y)=>{
                // console.log(x);
                // console.log(y);
                let data1=x.split(' ');
                let data2=y.split(' ');
                //let findalData=data1.concat(data2);
                let finalData=[...data1,...data2];
                // console.log(data1,data2);
                finalData.sort((a,b)=>a-b);
                //console.log(finalData);
                let outputData=finalData.join(' ');
                    const loc=path.join(__dirname,'output.txt');
                fs.writeFile(loc,outputData,(err)=>{
                    if(err){
                        console.log(err);
                    }
                    else{
                        console.log('done');
                    }
                });
            })
            .catch((err)=>{
                console.log(err);
            })
    })
    .catch((err)=>{
        console.log(err);
    })
