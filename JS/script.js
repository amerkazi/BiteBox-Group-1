let restaurantName =  "Bitebox";
alert("Welcome to " + restaurantName + "!");

let customerName = prompt(
    "Welcome to " + restaurantName + " !\n\n What  is your name"
);

alert("Hello " + customerName + "! \n\n Welcome to Bitebox.");

let exploreMenu =  confirm("would you like to explore our menu.");

if(exploreMenu === true ){
    alert("Great! Let's explore the Bitebox menu.");

    const menu = prompt(
        "1. Pizza \n 2. Burger \n 3. Veg \n 4.Non-Veg"
    )

    switch(menu){
        case "1": 
            alert("1.Paneer Pizza - 450 \n2.Farmhouse pizza - 220 \n3.Margerita Pizza")
            break;
        
        case "2":
            alert("1.Mexican Burger \n2.Allo Tiki ")
            break;

        case "3":
            alert("1.Veg biriyani - 200 \n2.Masala Paneer-300")
            break;
            
        case "4":
            alert("1.biriyani - 200 \n2.Masala Chicken Handi-300")
            break;
        default:
            alert("Please Choose the right menu")
    } 

    for(let i = 1 ; i <= 3; i++){

        let dish = prompt('Enter Food Item');
        let quantity = prompt("Enter Quantity");

        console.log("Food Item - " + dish + "Quantity" + quantity );
    }



}
else {
    alert("No problem! You can explore the menu anytime.");
}
