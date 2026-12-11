async function loadRestaurants() {

    let list = document.getElementById("restaurantList");

    // Clear old details
    list.innerHTML = "Loading restaurants...";

    try {

        let response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Unable to load restaurant data");
        }

        let restaurants = await response.json();

        list.innerHTML = "";

        restaurants.forEach(function(restaurant) {

            let div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML =
                "<h3>" + restaurant.name + "</h3>" +
                "<p><b>Food Category:</b> " + restaurant.category + "</p>" +
                "<p><b>Location:</b> " + restaurant.location + "</p>";

            list.appendChild(div);

        });

    } catch (error) {

        list.innerHTML = "Error: " + error.message;

    }
}