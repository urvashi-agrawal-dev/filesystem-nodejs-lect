//express is a framework buildon top of nodejs to handle server side operations easily

// node js ke through server create krna is what it is going to ask in the exam 
//kernel is the bridge between hardware and software it manages the cpu,memory,devices of the computer
//fs module is used to work with the file system 
const http=require('http');
const path=require('path');
const fs=require('fs');
const server=http.createServer((req,res)=>{
    const url=req.url;
    const method=req.method;
    if(url=='/' && method=='GET'){
        res.end("Home Page")
    }
    else if(url=="/about" && method=="GET"){
        res.end("About Page")
    }
    else if(url=="/file" && method=="GET"){
        const filePath=path.join(__dirname,"views","index.html");
        fs.createReadStream(filePath).pipe(res);
    }
    else if(url=="/style.css" && method=='GET'){
        const cssPath=path.join(__dirname,"public","style.css");
        fs.createReadStream(cssPath).pipe(res);
    }

    else {
        res.end("404 page not found")
    }
})
server.listen(5000,()=>{
    console.log("server run at port 5000");
})

