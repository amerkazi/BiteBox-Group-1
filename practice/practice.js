// reverse number function
let num;
function reverseNumber(num){
    let reverse = 0;

    while(num>0){
    //  It takes last digiit
       let lastDigit = num % 10;

    // it adds number in the reverse 
       
       reverse = reverse * 10 + lastDigit;

    //    It removes last digit

       num = Math.floor (num / 10);  

    }

    return reverse;
}

// reverseNumber(12345);

// prime number Problem 

let num2;
function primeNumber(num){
    let prime = 0;
    for(let i = 1 ; i <= num ; i++){
        if(num % i === 0){
            prime++;
        } 

        
    }
    // if(prime === 2){
    //         console.log("It is a prime number");
    //     } else{
    //         console.log("it is not a prime number");
    //     }

        return prime;
}

// primeNumber(20);


// Emrip number
let num3;
function emripNumber(num){

   let prime = primeNumber(num);

   if (prime === 2){
        let reversedNumber = reverseNumber(num);
        let reversePrime = primeNumber(reversedNumber);

        if(reversePrime === 2){
            return " It is anEmrip number";
        } else {
            return "The reversed number is not prime";

        }


   }else{
            return "the first number is not prime";
        }

   

}

console.log(emripNumber(23));

