var money=50;
function outer(){
    money++;
    let a=40;
    function inner(){
        money++;
        a++;
        console.log(money);
        console.log(a);
        function innermost(){
            console.log(moeny);
            var money=10;
            console.log(a);
            console.log(money);
        }
        innermost();
    }
    inner();
}
outer();
console.log(a);



