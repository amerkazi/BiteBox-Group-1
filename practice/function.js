// Reverse problem

let  num = 1234;
let copy = num ;
let reverse = 0 ;


while(num > 0){
    let lastDigit = num%10;

    reverse = reverse * 10 + lastDigit;

    num = Math.floor(num/10);
}

console.log(num);
console.log(reverse);



// prime nummber

let num2 = 12345;
let prime = 0;


for(let i =1 ; i<=num2 ; i++ ){

    if(num2 % i === 0){

        prime++
    }
}

if(prime === 2){
    console.log("It is a prime number");
}
else{
    console.log("It is not a prime number")
}



// emrip number
function EmripOrNot(num){
    let prime
}