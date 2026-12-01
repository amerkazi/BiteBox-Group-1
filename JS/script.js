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

    if (menu === "1"){
            alert("Types of Pizza. \n 1.Farmhouse - 300 \n 2.Paneer Pizza - 250");
    }
    else if(menu === "2"){
        alert("Types of Burger \n 1.Chiken Burger - 150 \n 2.Veg burger - 120");
    }
    else if(menu === "3"){
        alert("Types of Veg food. \n 1.Paneer curry - 300 \n 2.Mix Veg - 250");
    }

    else if(menu === "4"){
        alert("Types of Non-Veg. \n 1.Biriyani - 300 \n 2.Chicken Mandi - 1250");
    }
    else{
        alert("Please choose right menu");
    }
}
else {
    alert("No problem! You can explore the menu anytime.");
}