let pr=new Promise((res,rej)=>{
    let data=[30,500,550,60];
    res(data);
})


console.log("start");
pr
    .then((x)=>{
        console.log.log(x);
    })
    .catch((x)=>{
        console.log(x);
    })
console.log("end");     // this code will run like first start and end then the promise 


let temp=abc()
def(temp);