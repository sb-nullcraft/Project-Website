var total = 0;
var orderList = "";

function getPrice(item) {

    if (item == "Saudi Coffee with Cardamom") {
        return 12;
    } else if (item == "Spanish Latte") {
        return 18;
    } else if (item == "Cappuccino") {
        return 16;
    } else if (item == "Hot Chocolate") {
        return 17;
    } else if (item == "Iced Pistachio Latte") {
        return 22;
    } else if (item == "Hibiscus Iced Tea") {
        return 14;
    } else if (item == "Iced Americano") {
        return 15;
    } else if (item == "Iced Matcha Latte") {
        return 21;
    } else if (item == "Warm Date Cake") {
        return 19;
    } else if (item == "Chocolate Chunk Cookie") {
        return 10;
    } else if (item == "Pistachio Cheesecake") {
        return 24;
    } else if (item == "Chocolate Brownie") {
        return 14;
    }

    return 0;
}



function addItem() {

    var item = document.getElementById("item").value;
    var quantity = document.getElementById("quantity").value;

    if (item == "") {

        document.getElementById("message").innerHTML =
            "Please choose an item.";

    } else if (quantity < 1 || quantity % 1 != 0) {

        document.getElementById("message").innerHTML =
            "Please enter a valid quantity.";

    } else {

        var price = getPrice(item);
        var itemTotal = price * quantity;

        total = total + itemTotal;

        orderList = orderList +
            "<li>" + item + " x " + quantity +
            " = " + itemTotal + " SAR</li>";

        document.getElementById("order-list").innerHTML =
            orderList;

        document.getElementById("total").innerHTML =
            total;

        document.getElementById("message").innerHTML =
            "Item added successfully!";

        document.getElementById("item").value = "";
        document.getElementById("quantity").value = 1;
    }
}



function continueOrder() {

    var customer = document.getElementById("customer").value;

    if (customer == "") {

        document.getElementById("message").innerHTML =
            "Please enter your name.";

    } else if (total == 0) {

        document.getElementById("message").innerHTML =
            "Please add an item to your order.";

    } else {

        document.getElementById("step1").hidden = true;
        document.getElementById("step2").hidden = false;
    }
}



function submitOrder() {

    var location = document.getElementById("location").value;

    if (location == "") {

        document.getElementById("location-message").innerHTML =
            "Please enter your delivery location.";

    } else {

        var randomTime = Math.floor(Math.random() * 21) + 10;

        document.getElementById("step2").hidden = true;
        document.getElementById("step3").hidden = false;

        document.getElementById("confirmation").innerHTML =
            "Thank you, " +
            document.getElementById("customer").value +
            "! Your order has been confirmed.";

        document.getElementById("delivery-time").innerHTML =
            "Your order will arrive in approximately " +
            randomTime + " minutes.";
    }
}

var drink = 1;
function nextDrink() {
    if (drink == 1) {
        document.getElementById("drinkImage").src = "images/pistachio.jpg";
        document.getElementById("drinkName").innerHTML = "Iced Pistachio Latte";
        drink = 2;
    } else if (drink == 2) {
        document.getElementById("drinkImage").src = "images/matcha.jpg";
        document.getElementById("drinkName").innerHTML = "Iced Matcha Latte";
        drink = 3;
    } else {
        document.getElementById("drinkImage").src = "images/spanish.jpg";
        document.getElementById("drinkName").innerHTML = "Spanish Latte";
        drink = 1;
    }
    document.getElementById("drinkImage").alt = document.getElementById("drinkName").innerHTML;
}

function filterMenu(category) {
    for (var i = 1; i <= 12; i++) {
        var group;
        if (i <= 4) { group = "Hot Drinks"; }
        else if (i <= 8) { group = "Cold Drinks"; }
        else { group = "Desserts"; }
        if (category == "All" || category == group) {
            document.getElementById("row" + i).style.display = "";
        } else {
            document.getElementById("row" + i).style.display = "none";
        }
    }
}