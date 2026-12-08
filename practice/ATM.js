let userName = "Amer";
let userAccountNumber = "1234567890";
let userPinCode = "1234";
let balance = 10000;

let exit = true;

let pin = prompt("Enter your PIN: ");
if(userPinCode === pin){
    while(exit){
        let userChoice = prompt (
            "1.Deposit \n2.Withdraw \n3.View Balance \n4.Change Pin Code \n5.Exit"
        );

        switch(userChoice){

            case "1":
                let amount = Number(prompt("enter Amount : "));
                balance = balance + amount;
                break;

            case "2":
            let amountWithdraw = Number(prompt("enter Amount : "));
            if(amountWithdraw <= balance){
                balance = balance - amountWithdraw;
                alert("You succesfully withdrawl amount is" + amountWithdraw);
                alert("Your current balance is " + balance);

            }else{
                alert("Insufficient funds");
            }
            break;

            case "3":
                alert("Your Balance is: " + balance);
                break;

            case "4":
                let currentPinCde = prompt("Enter your current pincode :");
                if( currentPinCde === userPinCode){
                    let newPinCode = prompt("Enter new Pin Code : ");
                    userPinCode = newPinCode;
                    alert("Pin code Changed")
                }else{
                    alert("Invalid Pin")
                }
                break;

            case "5":

            exit = false;
            break;

            default:
                alert("enter correct choice");

        }

    }
} else{
    alert("Invalid Pin");
}